// Exporte la fiche de construction de chaque salle dans docs/fiches-construction.md
// Usage : node tools/export-briefs.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const ctx = {}; vm.createContext(ctx);
for (const f of ['data/common.js', 'data/principal.js', 'data/mtf.js', 'data/purposes.js'])
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8').replace(/^(const|let) /gm, 'var '), ctx);
const { computeRoomDoors } = require(path.join(root, 'room-doors.js'));
const { buildRoomBrief, buildCoreBrief } = require(path.join(root, 'room-brief.js'));
const { parseCorridorSegments } = require(path.join(root, 'room-doors.js'));
const out = ['# Fiches de construction — Site Foxtrot', '',
  'Une fiche par salle : rôle, pièces intérieures, style et couleurs, dimensions et ouvertures.',
  'Les fiches à jour (avec les salles ajoutées dans l’éditeur) se téléchargent depuis la carte : bouton « Télécharger (.md) ».',
  'Générées par `node tools/export-briefs.js` depuis les données du plan (1 px = 1 stud).', ''];
for (const fl of [...ctx.FLOORS, ctx.MTF_FLOOR]) {
  const doors = computeRoomDoors(fl);
  out.push(`## ${fl.level === 'mtf' ? 'Complexe MTF' : 'Niveau ' + fl.level}`, '');
  for (const r of fl.rooms) {
    const purpose = r.role || (ctx.ROOM_PURPOSES || {})[r.id] || r.desc || (r.rp || [])[0] || '';
    out.push('```text', buildRoomBrief(fl, r, { purpose, doors: doors[r.id] || [], typeOf: ctx.roomDoorType, checkpoints: fl.doors || [] }), '```', '');
  }
}
out.push('## Noyaux verticaux', '');
for (const c of ctx.CORES_DATA) out.push('```text', buildCoreBrief(c, ctx.FLOORS, parseCorridorSegments), '```', '');
fs.writeFileSync(path.join(root, 'docs/fiches-construction.md'), out.join('\n'));
console.log('docs/fiches-construction.md :', out.filter(l => l === '```text').length, 'fiches');
