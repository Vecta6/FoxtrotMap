// Le brouillon commun survit aux redémarrages et au relais entre deux serveurs pendant un redéploiement.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const H = { 'x-portail-user-id': 'u1', 'x-portail-user-name': 'Léa', 'x-portail-roles': 'membre,builder' };
const wait = ms => new Promise(r => setTimeout(r, ms));

function serveur(db, port) {
  const U = `http://127.0.0.1:${port}`;
  const p = spawn(process.execPath, ['server/server.mjs'], { cwd: ROOT, env: { ...process.env, DEV: '1', PORT: port, DB_FILE: db }, stdio: 'ignore' });
  const s = {
    U, p,
    async up() { for (let i = 0; i < 200; i++) { try { if ((await fetch(U + '/healthz')).ok) return s; } catch {} await wait(50); } throw new Error('pas démarré'); },
    stop: (sig = 'SIGTERM') => new Promise(r => { if (p.exitCode !== null || p.signalCode !== null) return r(); p.once('exit', r); p.kill(sig); }),
    // Ouvre un onglet d'édition et garde tout ce qu'il reçoit.
    async onglet(cid) {
      const r = await fetch(`${U}/api/collab/stream?cid=${cid}`, { headers: H }), rd = r.body.getReader(), dec = new TextDecoder();
      const o = { recu: '', fin: () => rd.cancel().catch(() => {}) };
      (async () => { try { for (;;) { const x = await rd.read(); if (x.done) return; o.recu += dec.decode(x.value, { stream: true }); } } catch {} })();
      while (!o.recu.includes('event: state')) await wait(20);
      return o;
    },
    push: (cid, n, ops) => fetch(`${U}/api/collab/push`, { method: 'POST', headers: H, body: JSON.stringify({ cid, proto: 2, batches: [{ n, ops }] }) }),
    brouillon: async () => (await (await fetch(`${U}/api/me`, { headers: H })).json()).draft,
    version: async () => (await (await fetch(`${U}/api/me`, { headers: H })).json()).version,
  };
  return s;
}
const etats = o => [...o.recu.matchAll(/event: state\ndata: (.*)\n/g)].map(m => JSON.parse(m[1]));

test('brouillon : arrêt brutal juste après une modification, puis relais entre deux serveurs', async t => {
  const dir = mkdtempSync(join(tmpdir(), 'carte-')), db = join(dir, 'm.db');
  const tous = [];
  t.after(async () => { for (const s of tous) await s.stop('SIGKILL'); rmSync(dir, { recursive: true, force: true }); });

  // 1. Arrêt brutal 100 ms après la modification : rien n'est perdu.
  let a = serveur(db, 4391); tous.push(a); await a.up();
  const v = await a.version(), salle = n => `v${v}:-2:rooms:${n}`;
  let o = await a.onglet('ongleta1');
  assert.equal((await a.push('ongleta1', 1, [{ uid: salle(0), set: { name: 'Un' } }])).status, 200);
  await wait(100); o.fin(); await a.stop('SIGKILL');
  a = serveur(db, 4391); tous.push(a); await a.up();
  assert.equal(await a.brouillon(), 1);

  // 2. Redéploiement : le nouveau serveur démarre pendant que l'ancien reçoit encore des modifications.
  const b = serveur(db, 4392); tous.push(b); await b.up();
  const ob = await b.onglet('ongletb1');
  o = await a.onglet('ongleta2');
  assert.equal((await a.push('ongleta2', 1, [{ uid: salle(1), set: { name: 'Deux' } }])).status, 200);
  await a.stop();                                                    // l'ancien s'arrête
  assert.equal(await b.brouillon(), 2);                              // le nouveau a repris les deux modifications
  await wait(300); const dernier = etats(ob).at(-1);
  assert.deepEqual(dernier.draft.map(d => d.set.name).sort(), ['Deux', 'Un']);   // l'onglet ouvert a été mis à jour
  // et la suite continue sur le nouveau serveur
  assert.equal((await b.push('ongletb1', 1, [{ uid: salle(2), set: { name: 'Trois' } }])).status, 200);
  assert.equal(await b.brouillon(), 3);
  ob.fin(); await b.stop();
  const c = serveur(db, 4393); tous.push(c); await c.up();
  assert.equal(await c.brouillon(), 3);
});
