// Édition à plusieurs : un brouillon commun à tous les éditeurs, gardé en base jusqu'à l'enregistrement.
// - descente : flux SSE (text/event-stream), un par onglet ; montée : POST /api/collab/push ;
// - chaque élément de la carte a un identifiant stable (uid) ; un changement ne porte que sur les
//   propriétés modifiées, et le dernier arrivé au serveur l'emporte, propriété par propriété.
//
// Opération : { uid, set?: {clé: valeur}, del?: [clés], o?: [clés revenues à la valeur enregistrée],
//               add?: {lvl, arr} (l'élément (ré)apparaît, set est alors complet), rm?: true }
const ARRS = new Set(['rooms', 'doors', 'corridors', 'vents', 'cameras', 'covers', 'cloisons', 'ouvertures', 'fenetres', 'lumieres', 'elements', 'gabarits']);
const PROTO = 2;   // même valeur que editor/collab.js : un onglet avec l'ancien code doit recharger la page
const COLORS = ['#f472b6', '#facc15', '#4ade80', '#fb923c', '#c084fc', '#22d3ee', '#f87171', '#a3e635'];
const BAD_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const TAIL_MS = 120e3, GONE_MS = 150e3;

const bad = (message, status = 400) => Object.assign(new Error(message), { status });

export function createCollab({ db, getCurrent }) {
  db.exec('CREATE TABLE IF NOT EXISTS draft (id INTEGER PRIMARY KEY CHECK (id = 1), json TEXT NOT NULL)');
  const writeStmt = db.prepare('INSERT INTO draft (id, json) VALUES (1, ?) ON CONFLICT(id) DO UPDATE SET json = excluded.json');
  const readStmt = db.prepare('SELECT json FROM draft WHERE id = 1');

  let seq = 0, uids = null, known = new Set(), entries = new Map();
  let tail = [], tailFrom = 0;          // dernières opérations : celles arrivées pendant un enregistrement sont rejouées
  const clients = new Map();            // cid → {cid, user, color, res, lastN, seen, p}

  // Le brouillon tel qu'on l'a lu ou écrit en dernier : s'il change en base, un autre serveur l'a modifié.
  let written = null;
  function readDraft(row) {
    written = row?.json ?? null;
    const d = row && JSON.parse(row.json);
    if (d && d.version === getCurrent().id) { seq = tailFrom = d.seq; setUids(d.uids); entries = new Map(d.entries); tail = []; return true; }
    if (d) console.log(`Brouillon de la v${d.version} ignoré (version actuelle : v${getCurrent().id}).`);
    setUids(null); entries = new Map(); tail = []; seq = tailFrom = 0;
    return false;
  }
  readDraft(readStmt.get());

  // Écrit tout de suite : un arrêt brutal ne perd rien de ce que le serveur a accepté.
  function persist() {
    written = JSON.stringify({ version: getCurrent().id, seq, uids, entries: [...entries] });
    writeStmt.run(written);
  }

  // Redéploiement : pendant quelques secondes, l'ancien serveur et le nouveau tournent ensemble sur la même base.
  // Avant chaque requête, on reprend le brouillon s'il a été modifié ailleurs, et on prévient les éditeurs.
  function sync() {
    const row = readStmt.get();
    if ((row?.json ?? null) === written) return false;
    readDraft(row);
    for (const c of online()) sendState(c, 'join');
    return true;
  }

  // uids : { niveau: { rooms: [[uid], …], corridors: [[uid, uid], …] } }, dans l'ordre du fichier enregistré.
  function setUids(u) {
    uids = u ?? null;
    known = new Set(uids ? Object.values(uids).flatMap(f => Object.values(f).flat(2)) : []);
  }
  const inSource = uid => { const u = uid.split('/')[0]; return known.has(u) || (!uids && u.startsWith(`v${getCurrent().id}:`)); };

  function checkOp(op) {
    if (!op || typeof op.uid !== 'string' || !op.uid || op.uid.length > 120) throw bad('opération invalide');
    if (op.rm) return { uid: op.uid, rm: true };
    const out = { uid: op.uid, set: {}, del: [], o: [] };
    for (const [k, v] of Object.entries(op.set ?? {})) { if (BAD_KEYS.has(k)) throw bad('clé interdite'); out.set[k] = v; }
    for (const k of op.del ?? []) if (typeof k === 'string' && !BAD_KEYS.has(k)) out.del.push(k);
    for (const k of op.o ?? []) if (typeof k === 'string') out.o.push(k);
    if (op.add) {
      if (!ARRS.has(op.add.arr) || typeof op.add.lvl !== 'string') throw bad('liste inconnue');
      out.add = { lvl: op.add.lvl, arr: op.add.arr };
    }
    return out;
  }

  // hints : tenir compte de « o » (valable seulement par rapport à la version sur laquelle l'opération a été faite).
  function merge(map, op, by, hints) {
    const src = inSource(op.uid);
    let e = map.get(op.uid);
    if (op.rm) { if (src) map.set(op.uid, { rm: true, by }); else map.delete(op.uid); return; }
    if (op.add) e = { set: {}, del: [], ...(src ? {} : { add: op.add }) };
    else if (e?.rm || (!e && !src)) return;            // supprimé entre-temps
    e ??= { set: {}, del: [] };
    for (const [k, v] of Object.entries(op.set)) { e.set[k] = v; e.del = e.del.filter(x => x !== k); }
    for (const k of op.del) { delete e.set[k]; if (!e.del.includes(k)) e.del.push(k); }
    if (hints && src) for (const k of op.o) { delete e.set[k]; e.del = e.del.filter(x => x !== k); }
    e.by = by;
    if (src && !Object.keys(e.set).length && !e.del.length) map.delete(op.uid); else map.set(op.uid, e);
  }

  // ---------- Flux ----------
  const write = (c, event, data) => {
    if (!c.res) return;
    if (c.res.writableLength > 8 << 20) return c.res.destroy();   // navigateur figé : il se reconnectera
    c.res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
  };
  const online = () => [...clients.values()].filter(c => c.res);
  const cast = (event, data, except) => { for (const c of online()) if (c !== except) write(c, event, data); };
  const sendPeers = () => {
    const list = online().map(c => ({ c: c.cid, id: c.user.id, name: c.user.name, color: c.color, p: c.p }));
    cast('peers', list);
  };
  function sendState(c, why, by) {
    const cur = getCurrent();
    write(c, 'state', {
      why, by, version: cur.id, files: { 'principal.js': cur.files['principal.js'], 'mtf.js': cur.files['mtf.js'] },
      uids, seq, lastN: c.lastN, draft: [...entries].map(([uid, e]) => ({ uid, ...e })),
    });
  }

  function stream(req, res, user, cid) {
    if (!/^[a-z0-9]{8,40}$/.test(cid || '')) throw bad('onglet inconnu');
    let c = clients.get(cid);
    if (c && c.user.id !== user.id) throw bad('onglet inconnu', 403);
    if (!c) {
      const used = new Set(online().map(x => x.color));
      c = { cid, color: COLORS.find(k => !used.has(k)) || COLORS[clients.size % COLORS.length], lastN: 0, p: null };
      clients.set(cid, c);
    }
    const old = c.res;
    Object.assign(c, { user, res, seen: Date.now() });
    old?.destroy();
    // « identity » et « no-transform » : pas de compression ni de mise en tampon par les relais (Traefik, portail).
    res.writeHead(200, {
      'Content-Type': 'text/event-stream; charset=utf-8', 'Cache-Control': 'no-cache, no-transform',
      'Content-Encoding': 'identity', 'X-Accel-Buffering': 'no', 'X-Content-Type-Options': 'nosniff',
    });
    res.write('retry: 2000\n\n');
    sendState(c, 'join');
    res.on('close', () => { if (c.res === res) { c.res = null; c.p = null; c.seen = Date.now(); sendPeers(); } });
    res.on('error', () => {});
    sendPeers();
  }

  function push(user, body) {
    if (body.proto !== PROTO) throw bad('nouvelle version de l’éditeur');
    const c = clients.get(body.cid);
    if (!c || !c.res || c.user.id !== user.id) throw bad('reconnexion nécessaire', 409);
    c.seen = Date.now();
    for (const b of Array.isArray(body.batches) ? body.batches : []) {
      if (!Number.isInteger(b.n) || b.n <= c.lastN) continue;       // déjà reçu (réponse perdue en route)
      if (!Array.isArray(b.ops)) throw bad('opération invalide');
      const ops = b.ops.map(checkOp);
      c.lastN = b.n; seq++;
      for (const op of ops) merge(entries, op, user.name, true);
      tail.push({ at: c.seen, seq, ops, by: user.name });
      cast('ops', { seq, c: c.cid, n: b.n, ops });
      persist();
    }
    while (tail.length && tail[0].at < c.seen - TAIL_MS) tailFrom = tail.shift().seq;
    if (body.p !== undefined) {
      const p = body.p;
      c.p = p && { l: String(p.l ?? '').slice(0, 12), x: +p.x || 0, y: +p.y || 0, on: !!p.on, s: typeof p.s === 'string' ? p.s.slice(0, 120) : null };
      cast('p', { c: c.cid, p: c.p }, c);
    }
    return { seq };
  }

  // La version actuelle vient de changer. upTo : dernière opération comprise dans cette version.
  function rebased(why, by, newUids = null, upTo = seq) {
    setUids(newUids);
    entries = new Map();
    const late = tail.filter(t => t.seq > upTo);
    for (const t of late) for (const op of t.ops) merge(entries, op, t.by, false);
    tail = late; tailFrom = upTo;
    persist();
    for (const c of online()) sendState(c, why, by);
  }

  setInterval(() => {
    sync();                                                        // même sans activité ici
    const now = Date.now();
    for (const c of clients.values()) {
      if (c.res && c.seen < now - GONE_MS) c.res.destroy();         // relais resté ouvert sans navigateur derrière
      else if (c.res) c.res.write(': ok\n\n');
      else if (c.seen < now - GONE_MS) clients.delete(c.cid);
    }
  }, 15e3).unref();

  return {
    stream, push, rebased, sync, discard: by => rebased('discarded', by, uids), count: () => entries.size, covers: s => Number.isInteger(s) && s >= tailFrom && s <= seq,
    close() { for (const c of online()) c.res.end(); },
  };
}
