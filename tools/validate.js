#!/usr/bin/env node
// Vérifie la cohérence des données du plan (data/*.js).
// Usage : node tools/validate.js   → code de sortie 1 si une erreur est trouvée.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const files = ['common.js', 'principal.js', 'mtf.js', 'purposes.js'];
const ctx = {};
vm.createContext(ctx);
const src = files.map(f => fs.readFileSync(path.join(root, 'data', f), 'utf8')).join('\n')
  + '\n;({PALETTE, DOOR_TYPES, CORES_DATA, SCENARIOS, FLOORS, MTF_FLOOR, ROOM_PURPOSES})';
const D = vm.runInContext(src, ctx);

const errors = [];
const warnings = [];
const err = m => errors.push(m);

const floors = [...D.FLOORS, D.MTF_FLOOR];
const allIds = new Map();

for (const fl of floors) {
  const L = `Niv. ${fl.level}`;
  const rooms = fl.rooms || [];
  for (const r of rooms) {
    if (allIds.has(r.id)) err(`${L} : ID « ${r.id} » déjà utilisé (${allIds.get(r.id)})`);
    allIds.set(r.id, L);
    if (!D.PALETTE[r.cat]) err(`${L} : ${r.id} a une catégorie inconnue « ${r.cat} »`);
    if (r.x < 0 || r.y < 0 || r.x + r.w > fl.w || r.y + r.h > fl.h)
      err(`${L} : ${r.id} sort des limites de l'étage (${fl.w}×${fl.h})`);
  }
  for (let i = 0; i < rooms.length; i++) for (let j = i + 1; j < rooms.length; j++) {
    const a = rooms[i], b = rooms[j];
    if (a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h)
      err(`${L} : ${a.id} chevauche ${b.id}`);
  }
  (fl.doors || []).forEach((d, i) => {
    const name = d.name || `porte #${i}`;
    if (!D.DOOR_TYPES[d.type]) err(`${L} : « ${name} » a un type de porte inconnu « ${d.type} »`);
    if (d.x < 0 || d.y < 0 || d.x > fl.w || d.y > fl.h) err(`${L} : « ${name} » est hors de l'étage`);
  });
}

for (const id of Object.keys(D.ROOM_PURPOSES))
  if (!allIds.has(id)) warnings.push(`ROOM_PURPOSES : « ${id} » ne correspond à aucune salle`);

for (const [key, sc] of Object.entries(D.SCENARIOS)) {
  if (!sc) continue;
  for (const lvl of Object.keys(sc.paths || {}))
    if (!floors.some(f => String(f.level) === lvl)) err(`Scénario ${key} : niveau « ${lvl} » inexistant`);
}

// Comptes affichés dans les pages HTML (texte de repli avant le JS)
const counts = { principal: D.FLOORS.reduce((n, f) => n + f.rooms.length, 0), mtf: D.MTF_FLOOR.rooms.length };
for (const page of ['plan-site-scp-foxtrot.html', 'complexe-mtf.html', 'cotes-studio.html']) {
  const html = fs.readFileSync(path.join(root, page), 'utf8');
  for (const m of html.matchAll(/data-count="(\w+)">[^<]*?(\d+) zones/g))
    if (Number(m[2]) !== counts[m[1]]) err(`${page} : « ${m[2]} zones » pour ${m[1]}, attendu ${counts[m[1]]}`);
}

const total = floors.reduce((n, f) => n + f.rooms.length, 0);
const described = [...allIds.keys()].filter(id => D.ROOM_PURPOSES[id]).length;
console.log(`Salles : ${total} (principal ${counts.principal}, MTF ${counts.mtf}) · descriptions dédiées : ${described}/${total}`);
warnings.forEach(w => console.log('⚠ ' + w));
errors.forEach(e => console.log('✖ ' + e));
console.log(errors.length ? `${errors.length} erreur(s).` : '✔ Aucune erreur.');
process.exit(errors.length ? 1 : 0);
