// Édition à plusieurs, côté navigateur (voir server/collab.mjs pour le protocole).
// Le reste de l'éditeur modifie les objets en mémoire sans rien savoir du réseau : ici, on compare
// régulièrement la mémoire à ce que le serveur connaît, on envoie les différences, et on applique
// celles des autres.
(function(root){
  'use strict';
  const ARRS = ['rooms', 'doors', 'corridors', 'vents', 'cameras', 'covers', 'cloisons', 'ouvertures', 'fenetres', 'lumieres', 'elements', 'gabarits'];
  // Change avec ARRS : un onglet resté ouvert avec l'ancien code est refusé (il effacerait ce qu'il ne connaît pas).
  const PROTO = 2;
  const clone = v => v === undefined ? undefined : JSON.parse(JSON.stringify(v));

  root.FoxCollab = function(x){
    const {Ed, L, FILES} = x;
    const cid = [...crypto.getRandomValues(new Uint8Array(10))].map(b => (b % 36).toString(36)).join('') + Date.now().toString(36);
    const uidOfObj = new WeakMap(), byUid = new Map();   // identité stable d'un élément, même après un enregistrement
    let counter = 0;
    let known = new Map();        // uid → copie de l'élément tel que le serveur le connaît (avec nos envois en cours)
    let outbox = [], lastN = 0, postedN = 0;             // paquets envoyés, pas encore revenus par le flux
    let seq = 0, es = null, online = false, busy = false, timer = 0, retry = 0;
    let presence = null, presenceDirty = false, peers = [], ready = null;

    const uidOf = o => { let u = uidOfObj.get(o); if(!u){ u = `n:${cid}:${++counter}`; uidOfObj.set(o, u); byUid.set(u, o); } return u; };
    const fileOf = floor => floor === MTF_FLOOR ? FILES.mtf : FILES.principal;
    const floorsOf = file => file === FILES.mtf ? [MTF_FLOOR] : FLOORS;
    function* everything(){ for(const floor of ALL_FLOORS) for(const arr of ARRS) for(const obj of floor[arr] || []) yield {floor, arr, obj}; }
    function overwrite(obj, src){
      for(const k of Object.keys(obj)) if(!(k in src)) delete obj[k];
      for(const k of Object.keys(src)) obj[k] = clone(src[k]);
    }

    // ---------------------------------------------------------------- Chargement complet
    // Arrivée, reconnexion, enregistrement par quelqu'un : la mémoire est reconstruite depuis le texte
    // enregistré + le brouillon, en gardant les mêmes objets (la sélection et Ctrl+Z restent valables).
    function load(s){
      const keep = x.selected()?.obj, before = new Map();
      const reset = s.why === 'restored' || s.why === 'discarded';
      if(known.size) collect();
      for(const {obj} of everything()) before.set(obj, clone(obj));
      outbox = reset ? [] : outbox.filter(b => b.n > s.lastN);
      postedN = s.lastN; lastN = Math.max(lastN, s.lastN);
      Ed.base = s.version; Ed.src = s.files; seq = s.seq;
      Ed.meta.clear(); Ed.touched.clear(); Ed.added.clear(); Ed.removed.clear();

      for(const file of [FILES.principal, FILES.mtf]){
        const src = s.files[file], floors = floorsOf(file);
        const node = L.locate(src, file === FILES.mtf ? 'MTF_FLOOR' : 'FLOORS');
        const value = Function(`"use strict"; return (${src.slice(node.start, node.end)});`)();   // même texte que data/*.js
        (file === FILES.mtf ? [value] : value).forEach((from, i) => {
          const floor = floors[i], lvl = String(from.level);
          if(!floor || String(floor.level) !== lvl) throw new Error('les étages ont changé, recharge la page');
          for(const k of Object.keys(from)) if(!ARRS.includes(k)) floor[k] = from[k];
          for(const arr of ARRS){
            if(!from[arr] && !floor[arr]) continue;
            const list = [];
            (from[arr] || []).forEach((item, idx) => {
              const u = s.uids?.[lvl]?.[arr]?.[idx] || [`v${s.version}:${lvl}:${arr}:${idx}`];
              // un couloir du fichier peut regrouper des morceaux séparés : un élément par morceau
              const parts = arr === 'corridors' ? x.splitPath(item.d, item.w) : [null], group = {pieces: []};
              parts.forEach((part, k) => {
                const uid = u[k] ?? `${u[0]}/${k}`, obj = byUid.get(uid) || {};
                byUid.set(uid, obj); uidOfObj.set(obj, uid);
                overwrite(obj, parts.length > 1 ? {...item, d: part} : item);
                group.pieces.push(obj); list.push(obj);
                Ed.meta.set(obj, {file, floor, floorIdx: i, arr, idx, orig: x.canon(obj), ...(arr === 'corridors' ? {group} : {})});
              });
            });
            floor[arr] ||= []; floor[arr].splice(0, floor[arr].length, ...list);
          }
        });
      }
      apply(s.draft, true);
      for(const b of outbox) apply(b.ops, true);         // nos changements pas encore arrivés au serveur
      known = new Map([...everything()].map(({obj}) => [uidOf(obj), clone(obj)]));

      if(reset){ Ed.history = []; Ed.redo = []; }
      else for(const [obj, was] of before) rebase(obj, was);
      x.keepSelection(keep);
    }

    // Ctrl+Z ne défait que nos propres gestes : ce que les autres ont changé entre dans nos « avant ».
    function rebase(obj, was){
      const keys = [...new Set([...Object.keys(was), ...Object.keys(obj)])].filter(k => JSON.stringify(was[k]) !== JSON.stringify(obj[k]));
      if(!keys.length) return;
      for(const h of [...Ed.history, ...Ed.redo]) if(h.obj === obj && h.type === 'edit')
        for(const k of keys){ if(k in obj) h.before[k] = clone(obj[k]); else delete h.before[k]; }
    }

    // ---------------------------------------------------------------- Nos changements
    function collect(){
      const ops = [], seen = new Set();
      for(const {floor, arr, obj} of everything()){
        const uid = uidOf(obj), was = known.get(uid); seen.add(uid);
        const m = Ed.meta.get(obj), orig = m?.orig && !m.added ? JSON.parse(m.orig) : null;
        const back = k => orig && JSON.stringify(orig[k]) === JSON.stringify(obj[k]);
        if(!was){
          ops.push({uid, add: {lvl: String(floor.level), arr}, set: clone(obj), o: Object.keys(obj).filter(back)});
          known.set(uid, clone(obj)); continue;
        }
        const op = {uid, set: {}, del: [], o: []};
        let n = 0;
        for(const k of new Set([...Object.keys(was), ...Object.keys(obj)])){
          if(JSON.stringify(was[k]) === JSON.stringify(obj[k])) continue;
          n++; if(obj[k] === undefined) op.del.push(k); else op.set[k] = clone(obj[k]);
          if(back(k)) op.o.push(k);
        }
        if(n){ ops.push(op); known.set(uid, clone(obj)); }
      }
      for(const uid of known.keys()) if(!seen.has(uid)){ ops.push({uid, rm: true}); known.delete(uid); }
      if(ops.length) outbox.push({n: ++lastN, ops});
      return ops.length;
    }
    // Propriétés que nous avons envoyées et qui ne sont pas revenues : notre valeur passera après, on la garde.
    function waiting(uid){
      const keys = new Set();
      for(const b of outbox) for(const op of b.ops) if(op.uid === uid){
        if(op.rm || op.add) keys.add('#');
        for(const k of [...Object.keys(op.set || {}), ...(op.del || [])]) keys.add(k);
      }
      return keys;
    }

    // ---------------------------------------------------------------- Changements reçus
    function apply(ops, quiet = false){
      const gone = [];
      for(const op of ops){
        let obj = byUid.get(op.uid);
        const here = obj && x.isHere(obj), mine = quiet ? new Set() : waiting(op.uid);
        if(op.rm){
          if(!here || mine.has('#')) continue;
          const m = Ed.meta.get(obj), list = m.floor[m.arr];
          list.splice(list.indexOf(obj), 1);
          if(m.added) Ed.added.delete(obj); else { Ed.removed.add(obj); Ed.touched.delete(obj); }
          if(Ed.drag?.obj === obj) Ed.drag = null;
          known.delete(op.uid); gone.push(obj); continue;
        }
        if(!here){
          if(!op.add || !ARRS.includes(op.add.arr)) continue;
          const floor = x.floorOf(op.add.lvl); if(!floor) continue;
          obj ||= {}; byUid.set(op.uid, obj); uidOfObj.set(obj, op.uid);
          overwrite(obj, op.set);
          (floor[op.add.arr] ||= []).push(obj);
          if(Ed.meta.has(obj) && !Ed.meta.get(obj).added){ Ed.removed.delete(obj); Ed.touched.add(obj); }
          else { Ed.meta.set(obj, {file: fileOf(floor), floor, arr: op.add.arr, added: true}); Ed.added.add(obj); }
          if(!quiet && op.add.arr === 'rooms') distinctId(op.uid, obj);
        } else {
          const was = clone(obj);
          for(const [k, v] of Object.entries(op.set || {})) if(!mine.has(k)) obj[k] = clone(v);
          for(const k of op.del || []) if(!mine.has(k)) delete obj[k];
          if(!Ed.added.has(obj)) Ed.touched.add(obj);
          if(!quiet) rebase(obj, was);
        }
        known.set(op.uid, clone(obj));
      }
      return gone;
    }
    // Deux personnes ont créé une salle du même nom au même moment : une seule (toujours la même) se renomme.
    function distinctId(uid, obj){
      for(const f of ALL_FLOORS) for(const r of f.rooms){
        if(r === obj || r.id !== obj.id || !Ed.added.has(r) || !uidOf(r).startsWith(`n:${cid}:`) || uidOf(r) < uid) continue;
        const old = r.id, sel = x.selected()?.obj === r;
        r.id = x.freeId('NOUV'); if(r.code === old) r.code = r.id;
        if(sel) x.keepSelection(r);
      }
    }

    // ---------------------------------------------------------------- Réseau
    function pumpSoon(delay = 45){ if(!timer && es) timer = setTimeout(pump, delay); }
    async function pump(){
      timer = 0;
      if(busy || !online) return;
      collect();
      const batches = outbox.filter(b => b.n > postedN);
      if(!batches.length && !presenceDirty) return;
      const body = {cid, batches, proto: PROTO};
      if(presenceDirty){ body.p = presence; presenceDirty = false; }
      busy = true;
      let wait = 45;
      try {
        const {status, data} = await x.post('api/collab/push', body, 15000);
        if(status === 200){ if(batches.length) postedN = Math.max(postedN, batches[batches.length - 1].n); retry = 0; }
        else if(status === 403 || status === 401){ setOnline(false); es?.close(); x.status('Tu n’as plus le droit de modifier la carte : recharge la page.', 'err'); }
        else if(status === 400) x.status(`Modification refusée par le serveur (${data.error}). Recharge la page.`, 'err');
        else throw new Error(`erreur ${status}`);
      } catch { wait = Math.min(5000, 500 * 2 ** retry++); presenceDirty = true; }
      busy = false;
      if(wait > 45 || presenceDirty || outbox.some(b => b.n > postedN)) pumpSoon(wait);
      else if(x.Ed.on) pumpSoon(0 + wait);               // un dernier passage : des changements ont pu arriver pendant l'envoi
    }
    function setOnline(v){
      if(online === v) return;
      online = v; document.body.classList.toggle('ed-offline', !v);
      if(!v && Ed.on){ x.status('Connexion perdue : tu peux continuer, tes modifications partiront au retour.', 'warn'); peers = []; x.onPeers([]); }
      else if(v && Ed.on) x.status('');
    }

    function join(){
      return new Promise((ok, ko) => {
        ready = {ok, ko};
        setTimeout(() => ko(new Error('le serveur ne répond pas')), 12000);
        es = new EventSource(`api/collab/stream?cid=${cid}`);
        es.addEventListener('state', e => {
          const s = JSON.parse(e.data);
          try { load(s); } catch(err){ console.error(err); ready?.ko(err); x.status(`${err.message}`, 'err'); return; }
          setOnline(true);
          x.onState(s); ready?.ok(s); ready = null;
          pumpSoon();
        });
        es.addEventListener('ops', e => {
          const m = JSON.parse(e.data);
          if(m.seq <= seq) return;
          if(m.c === cid){ outbox = outbox.filter(b => b.n > m.n); seq = m.seq; return; }
          collect();                                     // nos changements pas encore envoyés ne doivent pas être écrasés en silence
          const keep = x.selected()?.obj, gone = apply(m.ops); seq = m.seq;
          x.onRemote(m, keep, gone.includes(keep), keep && m.ops.some(op => op.uid === uidOf(keep)));
          pumpSoon();
        });
        es.addEventListener('peers', e => {
          const old = new Map(peers.map(p => [p.c, p]));
          peers = JSON.parse(e.data).filter(p => p.c !== cid).map(p => ({...p, at: old.get(p.c)?.at}));
          x.onPeers(peers);
        });
        es.addEventListener('p', e => {
          const m = JSON.parse(e.data), p = peers.find(q => q.c === m.c); if(!p) return;
          const old = p.p; p.p = m.p;
          if(old?.s !== m.p?.s || old?.l !== m.p?.l || old?.r !== m.p?.r) x.onPeers(peers);
        });
        es.onerror = () => {
          setOnline(false);
          if(es?.readyState === 2){ ready?.ko(new Error('accès refusé ou serveur indisponible')); if(Ed.on) setTimeout(() => { if(Ed.on && es?.readyState === 2) reconnect(); }, 5000); }
        };
      });
    }
    function reconnect(){ es?.close(); join().catch(() => {}); }
    function close(){ es?.close(); }
    function leave(){ clearTimeout(timer); timer = 0; es?.close(); es = null; online = false; peers = []; presence = null; document.body.classList.remove('ed-offline'); }
    setInterval(() => { if(es && online){ presenceDirty = true; pumpSoon(); } }, 30000);   // « toujours là »

    // Attend que le serveur ait tout reçu (avant d'enregistrer ou de quitter).
    async function flush(ms = 8000){
      const end = Date.now() + ms;
      collect(); pumpSoon(0);
      while(outbox.length){
        if(Date.now() > end) return false;
        await new Promise(z => setTimeout(z, 30));
      }
      return true;
    }

    // Ordre des identifiants dans le fichier que l'on vient de construire (même parcours que buildFiles).
    function layout(){
      const out = {};
      for(const file of [FILES.principal, FILES.mtf]) for(const floor of floorsOf(file)){
        const lvl = out[String(floor.level)] = {};
        const items = {};
        for(const arr of ARRS) items[arr] = [];
        for(const [obj, m] of Ed.meta) if(m.floor === floor && !m.added) (items[m.arr][m.idx] ||= []).push(obj);
        for(const arr of ARRS) lvl[arr] = items[arr].flatMap(objs => {
          const left = objs.filter(o => !Ed.removed.has(o)), cut = objs.length > 1 && (left.length < objs.length || left.some(x.isChanged));
          return !left.length ? [] : cut ? left.map(o => [uidOf(o)]) : [left.map(uidOf)];
        });
        for(const obj of Ed.added){ const m = Ed.meta.get(obj); if(m.floor === floor) lvl[m.arr].push([uidOf(obj)]); }
      }
      return out;
    }

    return {
      join, leave, close, flush, layout, changed: () => pumpSoon(),
      seq: () => seq, peers: () => peers, online: () => online,
      pending: () => outbox.length > 0,
      objOf: uid => { const o = byUid.get(uid); return o && x.isHere(o) ? o : null; },
      setPresence(p){ const s = JSON.stringify(p); if(s === JSON.stringify(presence)) return; presence = p; presenceDirty = true; pumpSoon(); },
      uidOf,
    };
  };
})(window);
