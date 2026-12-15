#!/usr/bin/env node
// Vérifie la cohérence des données du plan (data/*.js).
// Usage : node tools/validate.js   → code de sortie 1 si une erreur est trouvée.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
// FOXTROT_DATA_DIR : valider une carte candidate (service MapManager) sans toucher à data/.
const dataDir = process.env.FOXTROT_DATA_DIR || path.join(root, 'data');
const files = ['common.js', 'principal.js', 'mtf.js', 'purposes.js'];
const ctx = {};
vm.createContext(ctx);
const src = files.map(f => fs.readFileSync(path.join(dataDir, f), 'utf8')).join('\n')
  + "\n;({PALETTE, DOOR_TYPES, roomDoorType, CORES_DATA, SCENARIOS, FLOORS, MTF_FLOOR, ROOM_PURPOSES, MAP_SCALE: typeof MAP_SCALE !== 'undefined' ? MAP_SCALE : 1})";
const D = vm.runInContext(src, ctx);
const U = globalThis.MAP_SCALE = D.MAP_SCALE;   // échelle de la carte : les tolérances la suivent (room-doors.js, access-graph.js)

const errors = [];
const warnings = [];
// at : où est le problème, pour le montrer sur la carte : {lvl, rooms:[id], doors:[index], segs:[[x1,y1,x2,y2]]}
const err = (m, at) => errors.push({ m, at });
const warn = (m, at) => warnings.push({ m, at });

const floors = [...D.FLOORS, D.MTF_FLOOR];
const allIds = new Map();

for (const fl of floors) {
  const L = `Niv. ${fl.level}`;
  const rooms = fl.rooms || [];
  for (const r of rooms) {
    if (allIds.has(r.id)) err(`${L} : ID « ${r.id} » déjà utilisé (${allIds.get(r.id)})`, { lvl: fl.level, rooms: [r.id] });
    allIds.set(r.id, L);
    if (!D.PALETTE[r.cat]) err(`${L} : ${r.id} a une catégorie inconnue « ${r.cat} »`, { lvl: fl.level, rooms: [r.id] });
    if (r.x < 0 || r.y < 0 || r.x + r.w > fl.w || r.y + r.h > fl.h)
      err(`${L} : ${r.id} sort des limites de l'étage (${fl.w}×${fl.h})`, { lvl: fl.level, rooms: [r.id] });
  }
  for (let i = 0; i < rooms.length; i++) for (let j = i + 1; j < rooms.length; j++) {
    const a = rooms[i], b = rooms[j];
    if (a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h)
      err(`${L} : ${a.id} chevauche ${b.id}`, { lvl: fl.level, rooms: [a.id, b.id] });
  }
  (fl.doors || []).forEach((d, i) => {
    const name = d.name || `porte #${i}`;
    if (!D.DOOR_TYPES[d.type]) err(`${L} : « ${name} » a un type de porte inconnu « ${d.type} »`, { lvl: fl.level, doors: [i] });
    if (d.x < 0 || d.y < 0 || d.x > fl.w || d.y > fl.h) err(`${L} : « ${name} » est hors de l'étage`, { lvl: fl.level, doors: [i] });
  });
}

// ── Couloirs ─────────────────────────────────────────────────────────────
// Les chemins SVG (M/L/H/V) sont découpés en segments d'épaisseur w.
function corridorSegments(fl) {
  const segs = [];
  for (const c of fl.corridors || []) {
    const tok = c.d.match(/[A-Za-z]|-?[\d.]+/g) || [];
    let x = 0, y = 0, i = 0;
    while (i < tok.length) {
      const cmd = tok[i++];
      const push = (nx, ny) => { segs.push({ x1: x, y1: y, x2: nx, y2: ny, w: c.w || 0, d: c.d }); x = nx; y = ny; };
      if (cmd === 'M') { x = +tok[i++]; y = +tok[i++]; }
      else if (cmd === 'L') push(+tok[i++], +tok[i++]);
      else if (cmd === 'H') push(+tok[i++], y);
      else if (cmd === 'V') push(x, +tok[i++]);
      else { err(`Niv. ${fl.level} : commande « ${cmd} » non gérée dans le couloir « ${c.d} »`, { lvl: fl.level }); break; }
    }
  }
  return segs;
}
const rectGap = (a, b) => Math.max(a.x - (b.x + b.w), b.x - (a.x + a.w), a.y - (b.y + b.h), b.y - (a.y + a.h), 0);
const segBox = (s, pad) => ({ x: Math.min(s.x1, s.x2) - pad, y: Math.min(s.y1, s.y2) - pad,
  w: Math.abs(s.x2 - s.x1) + 2 * pad, h: Math.abs(s.y2 - s.y1) + 2 * pad });
const distToSeg = (p, s) => {
  const dx = s.x2 - s.x1, dy = s.y2 - s.y1, L = dx * dx + dy * dy;
  const t = L ? Math.max(0, Math.min(1, ((p.x - s.x1) * dx + (p.y - s.y1) * dy) / L)) : 0;
  return Math.hypot(p.x - s.x1 - t * dx, p.y - s.y1 - t * dy);
};
const DOOR_TOL = 6 * U;    // une porte peut déborder de 6 px du bord du couloir
const ROOM_TOL = 8 * U;    // une salle doit être à moins de 8 px d'un couloir (ou avoir une porte à < 20 px)
const CROSS_INSET = 4 * U; // l'axe d'un couloir ne doit pas entrer à plus de 4 px dans une salle
const STUB_IN = 8 * U;     // … sauf un bout de couloir qui s'arrête à la porte : jusqu'à 8 px (STUB_GAP de access-graph.js)
// Le segment vient buter dans un mur de la salle : un bout dehors, l'autre à moins de STUB_IN px derrière le mur.
const isStub = (s, r) => [[s.x1, s.y1, s.x2, s.y2], [s.x2, s.y2, s.x1, s.y1]].some(([ex, ey, ox, oy]) =>
  s.x1 === s.x2 ? (oy <= r.y && ey - r.y <= STUB_IN) || (oy >= r.y + r.h && r.y + r.h - ey <= STUB_IN)
    : s.y1 === s.y2 && ((ox <= r.x && ex - r.x <= STUB_IN) || (ox >= r.x + r.w && r.x + r.w - ex <= STUB_IN)));

// Salles découpées (L, U…) : le vrai contour, pas le rectangle de l'emprise
const { roomWalls } = require(path.join(root, 'room-doors.js'));
const shaped = r => Array.isArray(r.contour) && r.contour.length > 4;
const inPoly = (r, x, y) => { const p = r.contour.map(([a, b]) => [r.x + a, r.y + b]); let k = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [xi, yi] = p[i], [xj, yj] = p[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) k = !k; } return k; };
const wallDist = (r, x, y) => Math.min(...roomWalls(r).map(w => distToSeg({ x, y }, w)));
// profondeur d'un point dans la salle (0 dehors)
const depth = (r, x, y) => inPoly(r, x, y) ? wallDist(r, x, y) : 0;
const samples = s => { const n = Math.max(1, Math.ceil(Math.hypot(s.x2 - s.x1, s.y2 - s.y1) / 2)); return Array.from({ length: n + 1 }, (_, i) => [s.x1 + (s.x2 - s.x1) * i / n, s.y1 + (s.y2 - s.y1) * i / n]); };

for (const fl of floors) {
  const L = `Niv. ${fl.level}`;
  const segs = corridorSegments(fl);
  (fl.doors || []).forEach((d, i) => {
    const m = Math.min(...segs.map(s => distToSeg(d, s) - s.w / 2));
    if (m > DOOR_TOL) err(`${L} : « ${d.name || 'porte #' + i} » n'est sur aucun couloir (à ${Math.round(m)} px)`, { lvl: fl.level, doors: [i] });
  });
  for (const r of fl.rooms) {
    if (r.cat !== 'hook') {   // les emplacements d'extension (hook) sont volontairement hors réseau
      const gap = Math.min(...segs.map(s => rectGap(r, segBox(s, s.w / 2))));
      const door = (fl.doors || []).some(d => rectGap(r, { x: d.x, y: d.y, w: 0, h: 0 }) <= 20 * U);
      if (gap > ROOM_TOL && !door) err(`${L} : ${r.id} n'est reliée à aucun couloir ni porte (à ${Math.round(gap)} px)`, { lvl: fl.level, rooms: [r.id] });
    }
    if (r.passage) continue;   // checkpoints, portails, sas : le couloir les traverse volontairement
    // poste de garde dont la porte est dans ses murs : le couloir le traverse, la porte le ferme
    if ((fl.doors || []).some(d => d.x >= r.x - 6 * U && d.x <= r.x + r.w + 6 * U && d.y >= r.y - 6 * U && d.y <= r.y + r.h + 6 * U)) continue;
    const inner = { x: r.x + CROSS_INSET, y: r.y + CROSS_INSET, w: r.w - 2 * CROSS_INSET, h: r.h - 2 * CROSS_INSET };
    const crossing = segs.find(s => {
      if (shaped(r)) return samples(s).some(([x, y]) => depth(r, x, y) > STUB_IN);   // vrai contour : seule une amorce peut mordre sur le mur
      if (isStub(s, r)) return false;
      const b = segBox(s, 0);
      return Math.min(b.x + b.w, inner.x + inner.w) >= Math.max(b.x, inner.x)
          && Math.min(b.y + b.h, inner.y + inner.h) >= Math.max(b.y, inner.y);
    });
    if (crossing) warn(`${L} : un couloir entre trop loin dans ${r.id} (segment ${crossing.x1},${crossing.y1} → ${crossing.x2},${crossing.y2}). Raccourcis-le jusqu'au mur, ou coche « Traversée par le couloir » dans la salle si c'est voulu.`,
      { lvl: fl.level, rooms: [r.id], segs: [[crossing.x1, crossing.y1, crossing.x2, crossing.y2]] });
  }
}

// ── Caméras : chaque checkpoint est filmé (caméra à moins de 130 px, tournée vers lui à ±20°) ──
for (const fl of floors) for (const d of fl.doors || []) {
  if (d.vehicule) continue;
  const seen = (fl.cameras || []).some(k => {
    if (Math.hypot(d.x - k.x, d.y - k.y) > 130 * U) return false;
    const diff = ((Math.atan2(d.y - k.y, d.x - k.x) * 180 / Math.PI - k.deg) % 360 + 540) % 360 - 180;
    return Math.abs(diff) <= 20;
  });
  if (!seen) warn(`Niv. ${fl.level} : aucune caméra ne filme le checkpoint « ${d.name || d.badge} »`, { lvl: fl.level, doors: [fl.doors.indexOf(d)] });
}

// ── Portes des salles (calculées par room-doors.js, comme sur le site) ───
const { computeRoomDoors, DOOR_MODELS, roomDoorModel, checkpointModel, roomLinks } = require(path.join(root, 'room-doors.js'));
for (const fl of floors) for (const l of roomLinks(fl)) if (l.err) err(`Niv. ${fl.level} : porte de liaison de ${l.a.id} : ${l.err}`, { lvl: fl.level, rooms: [l.a.id] });
for (const fl of floors) {
  const doors = computeRoomDoors(fl);
  for (const r of fl.rooms) {
    if (r.porte && !['nord', 'sud', 'est', 'ouest'].includes(r.porte))
      err(`Niv. ${fl.level} : ${r.id} a porte:'${r.porte}' (attendu nord, sud, est ou ouest)`, { lvl: fl.level, rooms: [r.id] });
    const linked = fl.rooms.some(q => (q.liens || []).some(l => l.vers === r.id)) || (r.liens || []).length > 0;
    if (!r.passage && r.cat !== 'hook' && !doors[r.id].length && !linked)
      err(`Niv. ${fl.level} : impossible de placer la porte de ${r.id}${r.porte ? ` côté ${r.porte}` : ''} (aucun couloir ne longe ni n'arrive sur ses murs)`, { lvl: fl.level, rooms: [r.id] });
    // modèle de porte plus large que le mur qui le reçoit
    for (const d of doors[r.id] || []) {
      const M = DOOR_MODELS[require(path.join(root, 'room-doors.js')).doorModelAt(r, d, D.roomDoorType)];
      const len = d.side === 'nord' || d.side === 'sud' ? r.w : r.h;
      if (M && M.w > len - 2) warn(`Niv. ${fl.level} : ${r.id} : le modèle « ${M.label} » (${M.w} studs de large) ne tient pas dans son mur ${d.side} (${len} studs)`, { lvl: fl.level, rooms: [r.id] });
    }
  }
  // sas : son modèle de porte doit tenir dans les murs que traverse le couloir
  const { passageOpenings } = require(path.join(root, 'room-doors.js'));
  for (const r of fl.rooms) if (r.sas) {
    const ops = passageOpenings(r, corridorSegments(fl));
    if (ops.length < 2) warn(`Niv. ${fl.level} : le sas ${r.id} n'est pas traversé de part en part par un couloir (${ops.length} ouverture)`, { lvl: fl.level, rooms: [r.id] });
    if (!(fl.ouvertures || []).some(o => o.salle === r.id)) warn(`Niv. ${fl.level} : le sas ${r.id} n'a aucune porte intérieure : ouvre l'éditeur de salle et applique le gabarit « Sas »`, { lvl: fl.level, rooms: [r.id] });
  }
  // checkpoint : le modèle doit tenir dans la largeur du couloir (encadrement compris, 2 studs de marge par côté pour les murs)
  const segs = corridorSegments(fl);
  (fl.doors || []).forEach((d, i) => {
    const M = DOOR_MODELS[checkpointModel(d)]; if (!M) return;
    if (fl.rooms.some(r => r.sas && d.x >= r.x && d.x <= r.x + r.w && d.y >= r.y && d.y <= r.y + r.h)) return;   // dans un sas : ce sont ses portes qui comptent
    const s = segs.map(s => ({ s, m: distToSeg(d, s) })).sort((a, b) => a.m - b.m)[0]?.s;
    if (s && M.w > s.w + 4) warn(`Niv. ${fl.level} : « ${d.name || d.badge} » : le modèle « ${M.label} » (${M.w} studs) est plus large que son couloir (${s.w} studs) : élargis le couloir ou choisis un autre modèle`, { lvl: fl.level, doors: [i] });
  });
}

// ── Accès : checkpoints non contournables, zones sensibles à entrée unique ─
// Voir tools/access-graph.js. Une salle peut déclarer entrees:N pour autoriser N entrées publiques.
const { analyzeSite, isSensitive } = require(path.join(__dirname, 'access-graph.js'));
// Complexe principal (4 niveaux reliés par les noyaux) et complexe MTF (sans noyaux) analysés séparément
// Points d'entrée : les deux routes du site (Gate A à l'Ouest, Gate B à l'Est) et la route du FOB
const sites = [
  ...analyzeSite(D.FLOORS, D.CORES_DATA, [{ floor: D.FLOORS[0], x: 15 * U, y: 580 * U }, { floor: D.FLOORS[0], x: 1940 * U, y: 580 * U }]),
  ...analyzeSite([D.MTF_FLOOR], [], [{ floor: D.MTF_FLOOR, x: 20 * U, y: 460 * U }]),
];
const roomLevel = clr => { const m = String(clr || '').match(/L(\d)/g); return m ? Math.max(...m.map(x => +x[1])) : null; };
floors.forEach((fl, fi) => {
  const A = sites[fi];
  for (const k of A.checkpoints) if (k.bypass) {
    const msg = `Niv. ${fl.level} : le checkpoint « ${k.d.name || k.d.badge} » (${k.d.clr}) est contournable ${k.bypass.text}`;
    const at = { lvl: fl.level, doors: [k.i] };
    if (k.bypass.need === 0) err(msg, at);   // trou de sécurité : aucun badge nécessaire
    else warn(msg + ' — niveau de badge incohérent avec le chemin de contournement', at);
  }
  // Tout l'étage doit rester joignable (checkpoints franchis, salles et noyaux traversés)
  const parent = Array.from({ length: A.zones }, (_, i) => i);
  const find = z => (parent[z] === z ? z : (parent[z] = find(parent[z])));
  const join = (a, b) => { if (a >= 0 && b >= 0) parent[find(a)] = find(b); };
  for (const k of A.checkpoints) join(k.a, k.b);
  for (const t of A.through) for (const z of t.zones) join(t.zones[0], z);
  const groups = new Map();
  for (const r of A.rooms) for (const e of r.entrances) if (e.zone >= 0) {
    const g = find(e.zone);
    if (!groups.has(g)) groups.set(g, new Set());
    groups.get(g).add(r.room.id);
  }
  if (groups.size > 1) {
    const list = [...groups.values()].sort((a, b) => b.size - a.size).slice(1);
    err(`Niv. ${fl.level} : ${list.length} groupe(s) de salles coupé(s) du reste de l'étage — ` +
      list.map(g => `[${[...g].join(', ')}]`).join(' / '), { lvl: fl.level, rooms: list.flatMap(g => [...g]) });
  }
  // Un noyau ne débouche jamais directement sur un couloir qui dessert des chambres de confinement
  for (const t of A.through) if (t.room.core) {
    const cells = A.rooms.filter(r => ['light', 'medium', 'heavy'].includes(r.room.cat)
      && r.entrances.some(e => t.zones.includes(e.zone))).map(r => r.room.id);
    if (cells.length) err(`Niv. ${fl.level} : le ${t.room.id} débouche sans checkpoint sur le couloir des chambres ${cells.join(', ')}`, { lvl: fl.level, rooms: cells });
  }
  // Une salle doit être accessible avec son propre niveau : pas de porte L3 devant une salle L1
  for (const r of A.rooms) {
    const lvl = roomLevel(r.room.clr);
    if (lvl === null || r.room.cat === 'hook' || r.need === Infinity) continue;
    if (r.need > lvl) err(`Niv. ${fl.level} : ${r.room.id} (${r.room.clr}) n'est accessible qu'avec un badge L${r.need}` +
      (r.needDoor ? ` (porte « ${r.needDoor.name || r.needDoor.badge} », ${r.needDoor.clr})` : ''), { lvl: fl.level, rooms: [r.room.id] });
  }
  for (const r of A.rooms) {
    if (!isSensitive(r.room)) continue;
    const max = r.room.entrees || 1;
    if (r.publicEntrances.length > max)
      err(`Niv. ${fl.level} : zone sensible ${r.room.id} (${r.room.clr}) avec ${r.publicEntrances.length} entrées publiques (max ${max}) — ` +
        r.publicEntrances.map(e => `${e.side} (${e.x}, ${e.y})`).join(', '), { lvl: fl.level, rooms: [r.room.id] });
  }
});

// ── Secteurs ─────────────────────────────────────────────────────────────
// Les salles d'un même secteur doivent former un seul bloc : deux salles sont voisines
// si au plus un couloir les sépare (écart ≤ SECTOR_GAP px, soit la largeur du couloir le plus large + ses murs). Sans champ secteur
// (tours, portails, parkings, extensions…), une salle n'est pas concernée.
const SECTOR_GAP = 60 * U;
for (const fl of floors) {
  const bySector = new Map();
  for (const r of fl.rooms) if (r.secteur) {
    if (!bySector.has(r.secteur)) bySector.set(r.secteur, []);
    bySector.get(r.secteur).push(r);
  }
  for (const [sec, rooms] of bySector) {
    const blocks = [], seen = new Set();
    for (const start of rooms) {
      if (seen.has(start)) continue;
      const block = [], queue = [start];
      seen.add(start);
      while (queue.length) {
        const a = queue.pop();
        block.push(a.id);
        for (const b of rooms) if (!seen.has(b) && rectGap(a, b) <= SECTOR_GAP) { seen.add(b); queue.push(b); }
      }
      blocks.push(block);
    }
    if (blocks.length > 1) {
      blocks.sort((a, b) => b.length - a.length);
      err(`Niv. ${fl.level} : le secteur ${sec} est coupé en ${blocks.length} blocs — ` +
        blocks.map(b => `[${b.join(', ')}]`).join(' / '), { lvl: fl.level, rooms: blocks.slice(1).flat() });
    }
  }
}

for (const id of Object.keys(D.ROOM_PURPOSES))
  if (!allIds.has(id)) warn(`ROOM_PURPOSES : « ${id} » ne correspond à aucune salle`);

for (const [key, sc] of Object.entries(D.SCENARIOS)) {
  if (!sc) continue;
  for (const lvl of Object.keys(sc.paths || {}))
    if (!floors.some(f => String(f.level) === lvl)) err(`Scénario ${key} : niveau « ${lvl} » inexistant`);
}

// Comptes affichés dans les pages HTML (texte de repli avant le JS)
const counts = { principal: D.FLOORS.reduce((n, f) => n + f.rooms.length, 0), mtf: D.MTF_FLOOR.rooms.length };
// (pas en mode service : les pages servies affichent le compte réel)
if (!process.env.FOXTROT_DATA_DIR) for (const page of ['plan-site-scp-foxtrot.html', 'complexe-mtf.html', 'cotes-studio.html']) {
  const html = fs.readFileSync(path.join(root, page), 'utf8');
  for (const m of html.matchAll(/data-count="(\w+)">[^<]*?(\d+) zones/g))
    if (Number(m[2]) !== counts[m[1]]) err(`${page} : « ${m[2]} zones » pour ${m[1]}, attendu ${counts[m[1]]}`);
}

const total = floors.reduce((n, f) => n + f.rooms.length, 0);
const described = [...allIds.keys()].filter(id => D.ROOM_PURPOSES[id]).length;
console.log(`Salles : ${total} (principal ${counts.principal}, MTF ${counts.mtf}) · descriptions dédiées : ${described}/${total}`);
warnings.forEach(w => console.log('⚠ ' + w.m));
errors.forEach(e => console.log('✖ ' + e.m));
// Même liste, avec les positions, pour l'éditeur (une ligne JSON lue par server/server.mjs)
if (process.env.FOXTROT_ISSUES)
  console.log('@issues ' + JSON.stringify([...errors.map(e => ({ kind: 'err', text: e.m, at: e.at })), ...warnings.map(w => ({ kind: 'warn', text: w.m, at: w.at }))]));
console.log(errors.length ? `${errors.length} erreur(s).` : '✔ Aucune erreur.');
process.exit(errors.length ? 1 : 0);
