// Mise à l'échelle de toute la carte (salles, couloirs, portes, caméras, couvertures, conduits, noyaux…).
// Partagé par tools/scale-map.js (Node) et le bouton « Changer l'échelle » de l'éditeur (navigateur).
// Seuls les nombres sont remplacés : commentaires et mise en forme sont conservés.
// Les hauteurs (h des objets, 3e valeur de « dim ») ne changent pas.
(function(root){
'use strict';
function scaleMapFiles(files, k, L){
  const out = {}, counts = {};
  const SCALED = new Set(['x', 'y', 'w', 'h', 'z', 'd', 'X', 'Y', 'ep', 'pl', 'size']);
  const MIN_CORR = 10;      // un couloir reste assez large pour deux personnages
  const MIN_ROAD = 24;      // une route laisse deux véhicules se croiser
  // Nombres entiers : on arrondit les bords (x et x + w), pas la largeur, pour que deux choses
  // qui se touchaient se touchent encore après l'arrondi.
  const num = v => Math.round(v * k);
  const sc = s => s.replace(/-?\d+(\.\d+)?/g, m => String(num(+m)));
  const PAIRS = [['x', 'w'], ['y', 'h'], ['z', 'd'], ['X', 'W']];

  function walk(src, node, key, parent, edits, inElement) {
    if (node.type === 'array') {
      for (const it of node.items) walk(src, it, key, key, edits, inElement);
      return;
    }
    if (node.type !== 'object') return;
    const isEl = parent === 'elements' || inElement;
    const val = {}, at = {};
    for (const p of node.props) {
      const raw = src.slice(p.value.start, p.value.end);
      if (p.value.type === 'scalar' && /^-?[\d.]/.test(raw)) { val[p.key] = +raw; at[p.key] = p.value; }
    }
    const out = {};
    for (const key of Object.keys(val)) if (SCALED.has(key) && !(isEl && key === 'h')) out[key] = num(val[key]);
    for (const [a, b] of PAIRS) if (a in val && b in out && !(isEl && b === 'h'))
      out[b] = Math.max(1, num(val[a] + val[b]) - num(val[a]));
    // couloir : largeur paire, pour que ses bords tombent sur des studs entiers de part et d'autre de l'axe
    if (key === 'corridors' && 'w' in val) out.w = Math.max(val.kind === undefined && /kind:'road'/.test(src.slice(node.start, node.end)) ? MIN_ROAD : MIN_CORR, 2 * Math.round(val.w * k / 2));
    // bandeau néon : il suit la taille de la salle ; les autres lampes gardent la leur
    if (key === 'lumieres' && 'long' in val && /type:\s*['"]neon['"]/.test(src.slice(node.start, node.end))) out.long = Math.max(1, num(val.long));
    for (const key of Object.keys(out)) edits.push({ start: at[key].start, end: at[key].end, text: String(out[key]) });
    for (const p of node.props) {
      const v = p.value, raw = src.slice(v.start, v.end);
      if (p.key === 'contour' && v.type === 'array') {   // points locaux : arrondis en absolu, comme les murs
        const ox = val.x || 0, oy = val.y || 0;
        for (const pt of v.items) if (pt.type === 'array' && pt.items.length >= 2) {
          const [a, b] = pt.items;
          edits.push({ start: a.start, end: a.end, text: String(num(ox + +src.slice(a.start, a.end)) - num(ox)) });
          edits.push({ start: b.start, end: b.end, text: String(num(oy + +src.slice(b.start, b.end)) - num(oy)) });
        }
      } else if (v.type === 'object' || v.type === 'array') walk(src, v, p.key, key, edits, isEl);
      else if (v.type === 'string') {
        const q = raw[0], body = raw.slice(1, -1);
        let s2 = null;
        if (p.key === 'd' && /^[MHVL]/.test(body)) s2 = sc(body);
        else if (p.key === 'dim' && 'w' in out && 'h' in out) s2 = body.replace(/^[\d.]+\s*×\s*[\d.]+/, `${out.w} × ${out.h}`);
        else if (p.key === 'subtitle') s2 = body.replace(/^(\d+)\s*×\s*(\d+)(?= studs)/, (_, a, b) => `${num(+a)} × ${num(+b)}`);
        if (s2 !== null && s2 !== body) edits.push({ start: v.start, end: v.end, text: q + s2 + q });
      }
    }
  }

  for (const f of ['principal.js', 'mtf.js', 'common.js']) {
    const src = files[f]; if (typeof src !== 'string') continue;
    const edits = [];
    for (const m of src.matchAll(/(^|\n)\s*const\s+([A-Z_]+)\s*=\s*/g)) {
      const name = m[2];
      if (!/FLOOR/.test(name) && name !== 'CORES_DATA') continue;
      const root = L.parseLiteral(src, m.index + m[0].length);
      walk(src, root, name, null, edits, false);
      // noyaux sans « size » (données d'avant) : on l'ajoute, 56 studs à l'échelle
      if (name === 'CORES_DATA') for (const c of root.items) if (c.type === 'object' && !L.prop(c, 'size')) {
        const y = c.props.find(p => p.key === 'y');
        if (y) edits.push({ start: y.value.end, end: y.value.end, text: `, size:${num(56)}` });
      }
    }
    // échelle de la carte : mise à jour, ou ajoutée avant les noyaux si le fichier n'en a pas encore
    const ms = /const MAP_SCALE = ([\d.]+);/.exec(src);
    if (ms) edits.push({ start: ms.index, end: ms.index + ms[0].length, text: `const MAP_SCALE = ${+(ms[1] * k).toFixed(4)};` });
    else if (f === 'common.js') {
      const at = /(^|\n)(\/\/[^\n]*\n)*const CORES_DATA/.exec(src);
      const pos = at ? at.index + at[1].length : src.length;
      edits.push({ start: pos, end: pos, text: `// Échelle de la carte (1 = d'origine) : textes, badges, tolérances suivent ; tools/scale-map.js la met à jour\nconst MAP_SCALE = ${k};\n\n` });
    }
    out[f] = L.applyEdits(src, edits); counts[f] = edits.length;
  }

  return {files: out, counts};
}
if(typeof module !== 'undefined' && module.exports) module.exports = {scaleMapFiles};
else root.FoxScale = {scaleMapFiles};
})(typeof window !== 'undefined' ? window : globalThis);
