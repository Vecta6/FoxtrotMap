// MapManager : service de la carte du Site Foxtrot.
// - sert les pages de la carte ;
// - garde les données (data/*.js) dans une base SQLite, avec un historique de versions ;
// - accepte les enregistrements des builders après validation (tools/validate.js).
// Il n'est joignable qu'à travers le portail, qui transmet l'utilisateur connecté
// (en-têtes X-Portail-*) et prouve son identité avec X-Portail-Secret.
// Aucune dépendance npm : Node >= 22.5.
import http from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import { execFile } from 'node:child_process';
import { createReadStream, statSync, readFileSync, mkdirSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { join, resolve, extname, sep, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { timingSafeEqual, createHash } from 'node:crypto';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import { createCollab } from './collab.mjs';

const run = promisify(execFile);
const SITE = resolve(fileURLToPath(new URL('..', import.meta.url)));
const env = process.env;
const cfg = {
  port: Number(env.PORT || 4000),
  dbFile: env.DB_FILE || join(SITE, 'server', 'data', 'mapmanager.db'),
  secret: env.PORTAIL_SECRET || '',
  dev: env.DEV === '1',
  editRoles: (env.EDIT_ROLES || 'builder,admin').split(',').map(s => s.trim()),
};
if (!cfg.secret && !cfg.dev) throw new Error('PORTAIL_SECRET manquant (ou DEV=1 en local).');

const DATA_FILES = ['common.js', 'principal.js', 'mtf.js', 'purposes.js'];
const MAX_BODY = 5 * 1024 * 1024;

// ---------- Base ----------
mkdirSync(dirname(cfg.dbFile), { recursive: true });
const db = new DatabaseSync(cfg.dbFile);
db.exec(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS versions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    at INTEGER NOT NULL,
    user_id TEXT, user_name TEXT,
    message TEXT NOT NULL,
    files TEXT NOT NULL,          -- { "principal.js": "...", ... }
    restored_from INTEGER
  );`);

const latestStmt = db.prepare('SELECT * FROM versions ORDER BY id DESC LIMIT 1');
const insertStmt = db.prepare('INSERT INTO versions (at,user_id,user_name,message,files,restored_from) VALUES (?,?,?,?,?,?)');
let current = null; // cache de la dernière version

function loadCurrent() {
  const row = latestStmt.get();
  current = row ? { ...row, files: JSON.parse(row.files) } : null;
}
function addVersion(user, message, files, restoredFrom = null) {
  const r = insertStmt.run(Date.now(), user?.id ?? null, user?.name ?? null, message, JSON.stringify(files), restoredFrom);
  loadCurrent();
  return Number(r.lastInsertRowid);
}

loadCurrent();
if (!current) {
  const files = Object.fromEntries(DATA_FILES.map(f => [f, readFileSync(join(SITE, 'data', f), 'utf8')]));
  addVersion(null, 'Import initial depuis le dépôt', files);
  console.log('Base vide : carte importée depuis data/.');
}

const collab = createCollab({ db, getCurrent: () => current });

// Un autre serveur a pu écrire dans la même base (redéploiement) : nouvelle version, brouillon modifié.
const lastIdStmt = db.prepare('SELECT MAX(id) AS id FROM versions');
function catchUp() {
  if (lastIdStmt.get().id !== current.id) loadCurrent();
  collab.sync();
}

// ---------- Validation ----------
let queue = Promise.resolve();
function serialized(fn) { const p = queue.then(fn, fn); queue = p.catch(() => {}); return p; }

// Sépare la ligne « @issues [...] » (problèmes avec leur position) du texte de validate.js.
function readOutput(ok, text) {
  const m = /^@issues (.*)$/m.exec(text);
  let issues = null;
  try { if (m) issues = JSON.parse(m[1]); } catch { /* sortie tronquée : on garde le texte */ }
  return { ok, output: text.replace(/^@issues .*\n?/m, ''), issues };
}

// À plusieurs, chaque navigateur fait analyser le même brouillon : un seul calcul par contenu.
const checks = new Map();
function validate(files) {
  const h = createHash('sha1');
  for (const f of DATA_FILES) h.update(files[f]).update('\0');
  const key = h.digest('hex');
  if (!checks.has(key)) {
    checks.set(key, runValidate(files));
    if (checks.size > 40) checks.delete(checks.keys().next().value);
  }
  return checks.get(key);
}
async function runValidate(files) {
  const dir = mkdtempSync(join(tmpdir(), 'foxtrot-'));
  try {
    for (const f of DATA_FILES) writeFileSync(join(dir, f), files[f]);
    const { stdout } = await run(process.execPath, [join(SITE, 'tools', 'validate.js')],
      { env: { PATH: env.PATH, FOXTROT_DATA_DIR: dir, FOXTROT_ISSUES: '1' }, timeout: 120e3, maxBuffer: 8 << 20 });
    return readOutput(true, stdout);
  } catch (e) {
    return readOutput(false, `${e.stdout ?? ''}${e.stderr ?? ''}` || e.message);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

// ---------- Plan des membres ----------
// Ce que reçoit quelqu'un qui n'a pas le droit d'édition : tools/plan-membres.js, un calcul par version.
let plan = null;
function memberPlan() {
  if (plan?.id === current.id) return plan.p;
  const { id, files } = current;
  const p = (async () => {
    const dir = mkdtempSync(join(tmpdir(), 'foxtrot-'));
    try {
      for (const f of DATA_FILES) writeFileSync(join(dir, f), files[f]);
      const { stdout } = await run(process.execPath, [join(SITE, 'tools', 'plan-membres.js')],
        { env: { PATH: env.PATH, FOXTROT_DATA_DIR: dir }, timeout: 60e3, maxBuffer: 8 << 20 });
      return { version: id, ...JSON.parse(stdout) };
    } finally { rmSync(dir, { recursive: true, force: true }); }
  })();
  plan = { id, p };
  p.catch(() => { if (plan?.p === p) plan = null; });
  return p;
}

// ---------- Résumé des changements d'une version (par rapport à la précédente) ----------
const changeCache = new Map();
function changesOf(id) {
  if (changeCache.has(id)) return changeCache.get(id);
  const row = db.prepare('SELECT files FROM versions WHERE id = ?').get(id);
  const prev = db.prepare('SELECT files FROM versions WHERE id < ? ORDER BY id DESC LIMIT 1').get(id);
  let out = null;
  if (row && prev) {
    const a = JSON.parse(prev.files), b = JSON.parse(row.files);
    out = { added: 0, removed: 0, files: [], ids: [], corridors: 0 };
    const ids = new Set();
    for (const f of DATA_FILES) {
      if (a[f] === b[f]) continue;
      out.files.push(f);
      // différence ligne à ligne (multi-ensembles) : suffisant pour un résumé
      const count = new Map();
      for (const l of a[f].split('\n')) count.set(l, (count.get(l) || 0) + 1);
      const added = [];
      for (const l of b[f].split('\n')) { const n = count.get(l) || 0; if (n) count.set(l, n - 1); else added.push(l); }
      const removed = [...count].flatMap(([l, n]) => Array(n).fill(l));
      out.added += added.length; out.removed += removed.length;
      for (const l of [...added, ...removed]) {
        for (const m of l.matchAll(/(?:\bid|badge):'([^']+)'/g)) ids.add(m[1]);
        if (/^\s*\{d:'/.test(l)) out.corridors++;
      }
    }
    out.ids = [...ids].slice(0, 15);
    out.corridors = Math.ceil(out.corridors / 2) || (out.corridors ? 1 : 0);
  }
  changeCache.set(id, out);
  return out;
}

// ---------- HTTP ----------
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.md': 'text/markdown; charset=utf-8', '.ico': 'image/x-icon',
};
const HIDDEN = new Set(['server', 'tools', 'node_modules', 'Dockerfile']);

function send(res, status, body, type = 'text/plain; charset=utf-8', extra = {}) {
  res.writeHead(status, { 'Content-Type': type, 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-cache', ...extra });
  res.end(body);
}
const json = (res, status, obj) => send(res, status, JSON.stringify(obj), MIME['.json']);

function fromPortail(req) {
  if (cfg.dev && !req.headers['x-portail-user-id'])
    return { id: 'dev', name: 'Développeur', roles: ['admin'] };
  const got = Buffer.from(String(req.headers['x-portail-secret'] || ''));
  const want = Buffer.from(cfg.secret);
  if (!cfg.dev && (got.length !== want.length || !timingSafeEqual(got, want))) return null;
  const id = req.headers['x-portail-user-id'];
  if (!id) return null;
  return {
    id: String(id),
    name: decodeURIComponent(String(req.headers['x-portail-user-name'] || id)),
    roles: String(req.headers['x-portail-roles'] || '').split(',').filter(Boolean),
  };
}
const canEdit = u => u.roles.some(r => cfg.editRoles.includes(r));

function readJson(req) {
  return new Promise((ok, ko) => {
    let size = 0; const chunks = [];
    req.on('data', c => { size += c.length; if (size > MAX_BODY) { ko(Object.assign(new Error('requête trop grosse'), { status: 413 })); req.destroy(); } else chunks.push(c); });
    req.on('end', () => { try { ok(JSON.parse(Buffer.concat(chunks).toString('utf8'))); } catch { ko(Object.assign(new Error('JSON invalide'), { status: 400 })); } });
    req.on('error', ko);
  });
}

function serveStatic(res, urlPath) {
  const rel = decodeURIComponent(urlPath === '/' ? '/index.html' : urlPath);
  const file = resolve(SITE, '.' + rel);
  const parts = file.slice(SITE.length + 1).split(sep);
  if (!file.startsWith(SITE + sep) || parts.some(p => p.startsWith('.')) || HIDDEN.has(parts[0]) || !MIME[extname(file)])
    return send(res, 404, 'Introuvable');
  try {
    const st = statSync(file);
    if (!st.isFile()) return send(res, 404, 'Introuvable');
    res.writeHead(200, { 'Content-Type': MIME[extname(file)], 'Content-Length': st.size, 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-cache' });
    createReadStream(file).pipe(res);
  } catch { send(res, 404, 'Introuvable'); }
}

async function route(req, res) {
  const url = new URL(req.url, 'http://x');
  let path = url.pathname;
  if (path === '/healthz') return send(res, 200, 'ok');

  const user = fromPortail(req);
  if (!user) return send(res, 401, 'Accès uniquement via le portail');
  catchUp();

  // Vue des membres : la seule chose que le serveur donne à qui n'a pas le droit d'édition.
  const team = canEdit(user), get = req.method === 'GET' || req.method === 'HEAD';
  if (path === '/api/plan' && get) return json(res, 200, { agent: user.name, canEdit: team, ...await memberPlan() });
  if (!team) {
    if (!get) return json(res, 403, { error: "droit d'édition requis" });
    if (path === '/' || /^\/[\w-]+\.html$/.test(path)) return serveStatic(res, '/membre.html');
    if (path === '/membre.js' || path === '/membre.css') return serveStatic(res, path);
    return send(res, 404, 'Introuvable');
  }

  // Aperçu d'une ancienne version : /v/<id>/… sert les mêmes pages avec les données de cette version
  // (lecture seule).
  let preview = null;
  const pv = path.match(/^\/v\/(\d+)(\/.*)?$/);
  if (pv) {
    if (!pv[2]) return send(res, 302, '', 'text/plain', { Location: `${pv[1]}/` });
    const row = db.prepare('SELECT id, at, user_name, message, files FROM versions WHERE id = ?').get(Number(pv[1]));
    if (!row) return send(res, 404, 'Version inconnue');
    preview = { ...row, files: JSON.parse(row.files) };
    path = pv[2];
    if (req.method !== 'GET' && req.method !== 'HEAD') return json(res, 403, { error: 'aperçu en lecture seule' });
  }

  // Données de la carte : la dernière version de la base (ou celle de l'aperçu).
  const dm = path.match(/^\/data\/([a-z]+\.js)$/);
  if (dm && DATA_FILES.includes(dm[1])) {
    const v = preview ?? current;
    return send(res, 200, v.files[dm[1]], MIME['.js'], { 'X-Map-Version': String(v.id) });
  }

  if (path === '/api/me') return json(res, 200, {
    user, canEdit: !preview && canEdit(user), canRestore: user.roles.includes('admin'), version: current.id, draft: collab.count(),
    preview: preview && { id: preview.id, at: preview.at, user_name: preview.user_name, message: preview.message },
  });

  if (path === '/api/map') {
    if (req.method === 'GET') return json(res, 200, { version: current.id, files: current.files });
    if (req.method !== 'POST') return json(res, 405, { error: 'méthode non permise' });
    if (!canEdit(user)) return json(res, 403, { error: "droit d'édition requis" });
    const body = await readJson(req);
    return serialized(async () => {
      if (body.base !== current.id)
        return json(res, 409, { error: "la carte a été modifiée entre-temps : recharge avant d'enregistrer", version: current.id });
      if (!collab.covers(body.seq)) return json(res, 409, { error: 'brouillon trop ancien : réessaie' });
      const files = { ...current.files };
      for (const [f, content] of Object.entries(body.files ?? {})) {
        if (!DATA_FILES.includes(f) || typeof content !== 'string') return json(res, 400, { error: `fichier invalide : ${f}` });
        files[f] = content;
      }
      if (DATA_FILES.every(f => files[f] === current.files[f])) return json(res, 200, { version: current.id, unchanged: true });
      const v = await validate(files);
      if (!v.ok) return json(res, 422, { error: 'validation refusée', output: v.output.slice(-20000), issues: v.issues });
      const message = (String(body.message || '').trim() || 'Modification de la carte').slice(0, 200);
      const id = addVersion(user, message, files);
      collab.rebased('saved', user.name, body.uids, body.seq);
      console.log(`[v${id}] ${user.name} : ${message}`);
      return json(res, 200, { version: id, output: v.output, issues: v.issues });
    });
  }

  // Édition à plusieurs (server/collab.mjs).
  if (path.startsWith('/api/collab/')) {
    if (preview || !canEdit(user)) return json(res, 403, { error: "droit d'édition requis" });
    if (path === '/api/collab/stream' && req.method === 'GET') return collab.stream(req, res, user, url.searchParams.get('cid'));
    if (path === '/api/collab/push' && req.method === 'POST') return json(res, 200, collab.push(user, await readJson(req)));
    if (path === '/api/collab/discard' && req.method === 'POST') return serialized(async () => {
      console.log(`Brouillon abandonné par ${user.name} (${collab.count()} élément(s)).`);
      collab.discard(user.name);
      return json(res, 200, { ok: true });
    });
    return json(res, 404, { error: 'inconnu' });
  }

  // Vérification sans enregistrer (bouton « Vérifier » de l'éditeur).
  if (path === '/api/validate' && req.method === 'POST') {
    if (!canEdit(user)) return json(res, 403, { error: "droit d'édition requis" });
    const body = await readJson(req);
    const files = { ...current.files };
    for (const [f, content] of Object.entries(body.files ?? {})) {
      if (!DATA_FILES.includes(f) || typeof content !== 'string') return json(res, 400, { error: `fichier invalide : ${f}` });
      files[f] = content;
    }
    const v = await validate(files);
    return json(res, 200, { ok: v.ok, output: v.output.slice(-20000), issues: v.issues });
  }

  if (path === '/api/versions' && req.method === 'GET') {
    const rows = db.prepare('SELECT id, at, user_name, message, restored_from FROM versions ORDER BY id DESC LIMIT 100').all();
    return json(res, 200, rows.map(r => ({ ...r, changes: changesOf(r.id) })));
  }
  const vm = path.match(/^\/api\/versions\/(\d+)(\/restore)?$/);
  if (vm) {
    const row = db.prepare('SELECT * FROM versions WHERE id = ?').get(Number(vm[1]));
    if (!row) return json(res, 404, { error: 'version inconnue' });
    if (!vm[2] && req.method === 'GET') return json(res, 200, { ...row, files: JSON.parse(row.files) });
    if (vm[2] && req.method === 'POST') {
      if (!user.roles.includes('admin')) return json(res, 403, { error: 'admin requis' });
      return serialized(async () => {
        if (collab.count()) return json(res, 409, { error: 'Un brouillon est en cours : enregistrez-le ou abandonnez-le avant de restaurer une version.' });
        const id = addVersion(user, `Retour à la version ${row.id}`, JSON.parse(row.files), row.id);
        collab.rebased('restored', user.name);
        console.log(`[v${id}] ${user.name} : retour à v${row.id}`);
        return json(res, 200, { version: id });
      });
    }
    return json(res, 405, { error: 'méthode non permise' });
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'Méthode non permise');
  return serveStatic(res, path);
}

const server = http.createServer((req, res) => {
  route(req, res).catch(e => {
    if (e.status) return json(res, e.status, { error: e.message });
    console.error(e);
    if (!res.headersSent) send(res, 500, 'Erreur interne');
  });
}).listen(cfg.port, () => console.log(`MapManager sur le port ${cfg.port}, version v${current.id}${cfg.dev ? ' — DEV' : ''}`));

// Redéploiement : le brouillon est déjà en base (écrit à chaque modification), les navigateurs se reconnectent tout seuls.
for (const sig of ['SIGTERM', 'SIGINT']) process.on(sig, () => {
  collab.close(); server.close(); setTimeout(() => process.exit(0), 300);
});
