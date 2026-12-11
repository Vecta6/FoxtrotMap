// Lecture et réécriture ciblée des fichiers data/*.js.
// Les données sont des littéraux JS (const X = [...] / {...}). On les analyse pour connaître
// la position exacte de chaque objet dans le texte, puis on ne remplace que les objets
// modifiés : les commentaires et la mise en forme du reste du fichier sont conservés.
(function(root){
  'use strict';

  function parseLiteral(src, start){
    let i = start;
    const fail = m => { throw new Error(`${m} (caractère ${i})`); };
    function ws(){
      for(;;){
        const c = src[i];
        if(c === ' ' || c === '\n' || c === '\t' || c === '\r') i++;
        else if(c === '/' && src[i+1] === '/'){ while(i < src.length && src[i] !== '\n') i++; }
        else if(c === '/' && src[i+1] === '*'){ const e = src.indexOf('*/', i + 2); if(e < 0) fail('commentaire non fermé'); i = e + 2; }
        else return;
      }
    }
    function str(){
      const q = src[i++];
      while(i < src.length && src[i] !== q){ if(src[i] === '\\') i++; i++; }
      if(src[i] !== q) fail('chaîne non fermée');
      i++;
    }
    function value(){
      ws();
      const s = i, c = src[i];
      if(c === '{'){
        i++; const props = [];
        for(;;){
          ws();
          if(src[i] === '}'){ i++; break; }
          let key;
          if(src[i] === "'" || src[i] === '"'){ const ks = i; str(); key = JSON.parse('"' + src.slice(ks + 1, i - 1).replace(/"/g, '\\"') + '"'); }
          else { const m = /^[A-Za-z_$][\w$]*|^\d+/.exec(src.slice(i, i + 64)); if(!m) fail('clé attendue'); key = m[0]; i += key.length; }
          ws(); if(src[i] !== ':') fail('« : » attendu'); i++;
          props.push({key, value: value()});
          ws(); if(src[i] === ','){ i++; continue; }
          ws(); if(src[i] === '}'){ i++; break; }
          fail('« , » ou « } » attendu');
        }
        return {type:'object', start:s, end:i, props};
      }
      if(c === '['){
        i++; const items = [];
        for(;;){
          ws();
          if(src[i] === ']'){ i++; break; }
          items.push(value());
          ws(); if(src[i] === ','){ i++; continue; }
          ws(); if(src[i] === ']'){ i++; break; }
          fail('« , » ou « ] » attendu');
        }
        return {type:'array', start:s, end:i, items};
      }
      if(c === "'" || c === '"'){ str(); return {type:'string', start:s, end:i}; }
      const m = /^-?(\d+\.?\d*|\.\d+)(e-?\d+)?|^(true|false|null|undefined)\b/.exec(src.slice(i, i + 40));
      if(m){ i += m[0].length; return {type:'scalar', start:s, end:i}; }
      fail('valeur non prise en charge');
    }
    const node = value();
    return node;
  }

  // Analyse « const NOM = <littéral> » dans un fichier.
  function locate(src, name){
    const m = new RegExp(`(^|\\n)\\s*const\\s+${name}\\s*=\\s*`).exec(src);
    if(!m) throw new Error(`${name} introuvable`);
    return parseLiteral(src, m.index + m[0].length);
  }

  const prop = (obj, key) => obj.props.find(p => p.key === key)?.value;

  // --- Écriture de valeurs JS au style des fichiers de données ---
  function quote(s){
    return "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n') + "'";
  }
  function keyText(k){ return /^[A-Za-z_$][\w$]*$/.test(k) ? k : quote(k); }
  function serialize(v){
    if(v === null) return 'null';
    if(Array.isArray(v)) return '[' + v.map(serialize).join(', ') + ']';
    if(typeof v === 'object'){
      return '{' + Object.entries(v).filter(([, x]) => x !== undefined).map(([k, x]) => `${keyText(k)}:${serialize(x)}`).join(', ') + '}';
    }
    if(typeof v === 'string') return quote(v);
    if(typeof v === 'number'){ if(!Number.isFinite(v)) throw new Error('nombre invalide'); return String(Math.round(v * 100) / 100); }
    return String(v);
  }

  // Applique des remplacements {start, end, text} (sans chevauchement) au texte.
  function applyEdits(src, edits){
    const sorted = [...edits].sort((a, b) => b.start - a.start);
    for(let k = 1; k < sorted.length; k++)
      if(sorted[k].end > sorted[k-1].start) throw new Error('modifications qui se chevauchent');
    let out = src;
    for(const e of sorted) out = out.slice(0, e.start) + e.text + out.slice(e.end);
    return out;
  }

  // Suppression d'un élément de tableau avec sa virgule et sa ligne.
  function removalEdit(src, arrNode, idx){
    const it = arrNode.items[idx];
    let start = it.start, end = it.end;
    const after = /^\s*,/.exec(src.slice(end));
    if(after) end += after[0].length;
    else if(idx > 0){ const prev = arrNode.items[idx - 1]; start = prev.end; }
    // emporter l'indentation et le saut de ligne s'ils deviennent vides
    const ls = src.lastIndexOf('\n', start - 1) + 1;
    const le = src.indexOf('\n', end);
    if(le >= 0 && /^[ \t]*$/.test(src.slice(ls, start)) && /^[ \t]*$/.test(src.slice(end, le))){ start = ls; end = le + 1; }
    return {start, end, text: ''};
  }

  // Insertion d'un élément après l'élément idx (ou en fin de tableau), même indentation.
  function insertionEdit(src, arrNode, idx, text){
    if(!arrNode.items.length) return {start: arrNode.start + 1, end: arrNode.start + 1, text: text};
    const ref = arrNode.items[Math.min(idx, arrNode.items.length - 1)];
    const ls = src.lastIndexOf('\n', ref.start - 1) + 1;
    const indent = /^[ \t]*/.exec(src.slice(ls))[0];
    let at = ref.end;
    const comma = /^\s*,/.exec(src.slice(at));
    if(comma){
      at += comma[0].length;
      const le = src.indexOf('\n', at);
      const restOfLine = le < 0 ? '' : src.slice(at, le);
      if(/^\s*(\/\/.*)?$/.test(restOfLine)) at = le;  // après un éventuel commentaire de fin de ligne
      return {start: at, end: at, text: `\n${indent}${text},`};
    }
    return {start: at, end: at, text: `,\n${indent}${text}`};
  }

  const api = {parseLiteral, locate, prop, serialize, quote, applyEdits, removalEdit, insertionEdit};
  if(typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.FoxLiteral = api;
})(typeof window !== 'undefined' ? window : globalThis);
