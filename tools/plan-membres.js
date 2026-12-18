#!/usr/bin/env node
// Fabrique le plan envoyé aux membres (JSON sur la sortie) à partir des données de la carte.
// Liste blanche : seul ce qui est recopié ici part chez eux. Jamais les conduits, caméras, couvertures,
// scénarios, notes, cotes ni identifiants internes ; une zone classifiée ne garde que son emplacement.
// Usage : FOXTROT_DATA_DIR=... node tools/plan-membres.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const dir = process.env.FOXTROT_DATA_DIR || path.join(root, 'data');
const {TEXTES_MEMBRES, NOYAUX_MEMBRES, ETAGES_MEMBRES, visibiliteMembres} = require('../editor/textes-membres.js');
const {ROOM_DOOR, computeRoomDoors} = require('../room-doors.js');
const D = vm.runInNewContext(['common.js', 'principal.js', 'mtf.js'].map(f => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n')
  + "\n;({DOOR_TYPES, CORES_DATA, FLOORS, MTF_FLOOR, MAP_SCALE: typeof MAP_SCALE !== 'undefined' ? MAP_SCALE : 1})");
globalThis.MAP_SCALE = D.MAP_SCALE;   // tolérances des portes à l'échelle de la carte

// « M-02 · Sculpture Réactive\n(type SCP-173) » → « Sculpture Réactive » : ni code répété, ni parenthèses, ni mots de travail
function nom(name, code){
  let s = String(name || '');
  if(code && s.startsWith(code)) s = s.slice(code.length).replace(/^[\s·:–-]+/, '');
  return s.replace(/\([^)]*\)/g, '').replace(/\[[^\]]*\]/g, '').replace(/\s*&?\s*\bSpawn( Principal)?\b/gi, '').replace(/Portcam/gi, 'Caméras')
    .split('\n').map(l => l.replace(/\s+/g, ' ').trim()).filter(Boolean).join('\n').replace(/[\s/&·:]+$/, '') || 'Zone sans désignation';
}
// ||secret|| → ██████ : le mot ne quitte pas le serveur
const censure = t => t.replace(/\|\|([\s\S]+?)\|\|/g, (_, x) => x.replace(/\S/g, '█'));
const pick = (o, keys) => Object.fromEntries(keys.filter(k => o[k] !== undefined).map(k => [k, o[k]]));

const etages = [...D.FLOORS, D.MTF_FLOOR].map(f => {
  const portes = computeRoomDoors(f), [titre, sous, texte] = ETAGES_MEMBRES[f.level] || [`Niveau ${f.level}`, '', ''];
  const salles = f.rooms.filter(r => visibiliteMembres(r) !== 'non');
  const ox = f.coreOffset?.x || 0, oy = f.coreOffset?.y || 0;
  return {
    id: String(f.level), titre, sous, texte, w: f.w, h: f.h,
    enceinte: f.perimeter && pick(f.perimeter, ['x', 'y', 'w', 'h']), cour: f.yard && pick(f.yard, ['x', 'y', 'w', 'h']),
    couloirs: f.corridors.map(c => ({d: c.d, w: c.w, ...(c.kind === 'road' && {route: 1})})),
    salles: salles.map(r => {
      const pos = {...pick(r, ['x', 'y', 'w', 'h', 'angle']), portes: (portes[r.id] || []).map(d => [d.x, d.y, d.side === 'est' || d.side === 'ouest' ? 1 : 0, d.gap > 0 ? d.corr : null])};
      if(visibiliteMembres(r) === 'classe') return {...pos, classe: 1};
      return {...pos, code: r.code || r.id, nom: nom(r.name, r.code), cat: r.cat, acces: r.clr || '', texte: censure(String(r.public || TEXTES_MEMBRES[r.id] || ''))};
    }),
    portes: f.doors.filter(d => visibiliteMembres(d) !== 'non').map(d => {
      const t = D.DOOR_TYPES[d.type || 'KEYCARD'] || D.DOOR_TYPES.KEYCARD, pos = {x: d.x, y: d.y, v: d.v ? 1 : 0, cote: d.pos || 'top'};
      return visibiliteMembres(d) === 'classe' ? {...pos, classe: 1} : {...pos, code: d.badge, nom: nom(d.name), type: nom(t.label), acces: d.clr || ''};
    }),
    noyaux: f.hideCores ? [] : D.CORES_DATA.map(c => ({x: c.x + ox, y: c.y + oy, s: c.size || 56, code: c.code, nom: NOYAUX_MEMBRES[c.code]?.[0] || `Noyau ${c.code}`, texte: NOYAUX_MEMBRES[c.code]?.[1] || ''})),
  };
});
console.log(JSON.stringify({porte: ROOM_DOOR.WIDTH, etages}));
