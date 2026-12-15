#!/usr/bin/env node
// Met toute la carte à l'échelle. Usage : node tools/scale-map.js <facteur> [dossier]   (dossier par défaut : data/)
// Le calcul est dans editor/scale.js (le même que le bouton « Changer l'échelle » de l'éditeur).
'use strict';
const fs = require('fs'), path = require('path');
const L = require('../editor/literal.js');
const { scaleMapFiles } = require('../editor/scale.js');

const k = Number(process.argv[2]);
if (!(k > 0)) { console.error('Usage : node tools/scale-map.js <facteur> [dossier]'); process.exit(1); }
const dir = process.argv[3] || path.join(__dirname, '..', 'data');
const files = {};
for (const f of ['principal.js', 'mtf.js', 'common.js']) files[f] = fs.readFileSync(path.join(dir, f), 'utf8');
const r = scaleMapFiles(files, k, L);
for (const f of Object.keys(r.files)) { fs.writeFileSync(path.join(dir, f), r.files[f]); console.log(`${f} : ${r.counts[f]} valeurs mises à l'échelle`); }
