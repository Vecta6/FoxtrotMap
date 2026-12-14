// Éditeur de salle : la salle s'ouvre en plein écran, vue de dessus, à l'échelle (1 unité = 1 stud).
// On y dessine les cloisons intérieures et on pose des portes dans les murs.
//
// Comme sur la carte, chaque élément est un objet à part, rangé à l'étage avec le code de sa salle :
//   floor.cloisons   : {salle, id, x1, z1, x2, z2, ep, h?, mat?, coul?}   (toujours horizontale ou verticale)
//   floor.ouvertures : {salle, id, mur: id d'une cloison | 'N' | 'S' | 'E' | 'O', pos, l, h, type, acces?}
// Coordonnées depuis le coin nord-ouest de la salle (x vers l'est, z vers le sud). pos = distance entre
// le début du mur (extrémité 1, ou coin ouest / nord) et le milieu de la porte.
// Tout passe par l'éditeur de carte (FoxEditor.api) : même annulation, même brouillon partagé élément par
// élément, même enregistrement, et les autres éditeurs sont visibles ici aussi.
(function(){
  'use strict';
  const Ed = window.FoxEditor;
  if(!Ed) return;
  const NS = 'http://www.w3.org/2000/svg';
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const round = v => Math.round(v * 100) / 100;
  const OUTER_EP = 2;
  const MATS = ['Concrete', 'Brick', 'Metal', 'DiamondPlate', 'SmoothPlastic', 'Wood', 'Glass'];
  const TYPES = {STD: 'Porte simple', BADGE: 'Porte à badge', SECURE: 'Porte sécurisée', MED: 'Porte médicale', CONT: 'Porte de confinement', CELL: 'Porte de cellule', TECH: 'Porte technique'};
  const SIDE = {nord: 'N', sud: 'S', est: 'E', ouest: 'O'};
  const SIDE_NAME = {N: 'mur nord', S: 'mur sud', E: 'mur est', O: 'mur ouest'};

  const S = {open: false, floor: null, room: null, tool: 'select', sel: null, grid: 1, view: null, drag: null, hover: null, root: null,
    pointer: {x: 0, z: 0, on: false}};
  const api = () => Ed.api;
  function say(text, kind = ''){
    api().status(text, kind);
    const m = S.root?.querySelector('.re-msg'); if(!m) return;
    m.textContent = text; m.dataset.kind = kind; clearTimeout(say.t);
    if(text) say.t = setTimeout(() => { m.textContent = ''; }, 5000);
  }

  // ---------------------------------------------------------------- Données de la salle
  const murs = () => (S.floor.cloisons || []).filter(m => m.salle === S.room.id);
  const portes = () => (S.floor.ouvertures || []).filter(d => d.salle === S.room.id);
  const height = () => briefHeight(S.room, S.floor.level);
  const kindOf = o => (S.floor.cloisons || []).includes(o) ? 'mur' : (S.floor.ouvertures || []).includes(o) ? 'porte' : null;
  const alive = o => o && api().isHere(o) && o.salle === S.room.id;

  // Un mur : début, fin, longueur, direction
  function wallOf(ref){
    const r = S.room;
    const outer = {N: [0, 0, r.w, 0], S: [0, r.h, r.w, r.h], O: [0, 0, 0, r.h], E: [r.w, 0, r.w, r.h]}[ref];
    let c, ep, m = null;
    if(outer){ c = outer; ep = OUTER_EP; }
    else { m = murs().find(w => w.id === ref); if(!m) return null; c = [m.x1, m.z1, m.x2, m.z2]; ep = m.ep || 1; }
    const [x1, z1, x2, z2] = c, len = Math.hypot(x2 - x1, z2 - z1);
    return {ref, m, x1, z1, x2, z2, len, ep, horiz: z1 === z2, ux: len ? (x2 - x1) / len : 1, uz: len ? (z2 - z1) / len : 0};
  }
  const allWalls = () => [...['N', 'S', 'O', 'E'].map(wallOf), ...murs().map(m => wallOf(m.id))].filter(Boolean);
  const at = (w, pos) => ({x: w.x1 + w.ux * pos, z: w.z1 + w.uz * pos});
  function project(w, p){
    const t = (p.x - w.x1) * w.ux + (p.z - w.z1) * w.uz, c = Math.max(0, Math.min(w.len, t)), q = at(w, c);
    return {pos: c, dist: Math.hypot(p.x - q.x, p.z - q.z)};
  }
  function nearestWall(p, max){
    let best = null;
    for(const w of allWalls()){ const pr = project(w, p); if(pr.dist <= max && (!best || pr.dist < best.dist)) best = {w, ...pr}; }
    return best;
  }
  // Portes posées par la carte (là où un couloir touche la salle) : affichées, réglées depuis la carte.
  function autoDoors(){
    const r = S.room, t = typeof roomDoorType === 'function' ? roomDoorType(r) : 'STD';
    return (roomDoorsOf(S.floor)[r.id] || []).map(d => {
      const ref = SIDE[d.side];
      return {ref, pos: ref === 'N' || ref === 'S' ? d.x - r.x : d.y - r.y, l: DOOR_W[t] || 6, type: t};
    });
  }
  const snapV = v => Math.round(v / S.grid) * S.grid;
  const clampIn = p => ({x: Math.max(0, Math.min(S.room.w, p.x)), z: Math.max(0, Math.min(S.room.h, p.z))});
  // identifiant court et unique dans la salle (deux personnes peuvent créer en même temps)
  function newId(prefix, list){
    let id;
    do id = prefix + Math.random().toString(36).slice(2, 5); while(list.some(o => o.id === id));
    return id;
  }
  function doorFits(w, pos, l, skip){
    if(pos - l / 2 < 0.5 || pos + l / 2 > w.len - 0.5) return 'La porte dépasse du mur.';
    const others = [...portes().filter(d => d !== skip && d.mur === w.ref), ...autoDoors().filter(d => d.ref === w.ref)];
    if(others.some(d => Math.abs(d.pos - pos) < (d.l + l) / 2 + 0.5)) return 'Une autre porte est déjà là.';
    return '';
  }

  // ---------------------------------------------------------------- Modifications
  // edit(obj) avant de toucher un élément (une étape d'annulation) ; changed(...) après.
  function edit(obj, chain = false){ api().remember(obj); if(chain) api().chainLast(); }
  function changed(...objs){ for(const o of objs) api().touch(o); render(); api().rerender(); }
  function removeSel(){
    const o = S.sel?.obj; if(!alive(o)) return;
    if(S.sel.kind === 'mur'){
      api().removeItem(S.floor, 'cloisons', o);
      for(const d of portes().filter(d => d.mur === o.id)) api().removeItem(S.floor, 'ouvertures', d, true);   // ses portes partent avec elle
    } else api().removeItem(S.floor, 'ouvertures', o);
    S.sel = null; changed();
    api().refresh();
  }

  // ---------------------------------------------------------------- Ouverture / fermeture
  function open(floor, room){
    if(!Ed.on) return;
    Object.assign(S, {open: true, floor, room, sel: null, tool: 'select', drag: null, hover: null});
    if(!S.root){ S.root = document.createElement('div'); S.root.className = 're-root'; document.body.append(S.root); mount(); }
    S.root.hidden = false; document.body.classList.add('re-open');
    fit(); render(); animate();
    if(location.hash !== '#salle=' + room.id) history.pushState({salle: room.id}, '', '#salle=' + room.id);
  }
  function close(fromHistory){
    if(!S.open) return;
    S.open = false; S.root.hidden = true; document.body.classList.remove('re-open');
    if(!fromHistory && location.hash.startsWith('#salle=')) history.back();
    api().refresh();
  }
  window.addEventListener('popstate', () => { if(S.open && !location.hash.startsWith('#salle=')) close(true); });

  // ---------------------------------------------------------------- Interface
  function mount(){
    S.root.innerHTML = `
      <div class="re-top">
        <button class="ed-btn" data-re="close" title="Échap">← Retour à la carte</button>
        <div class="re-title"></div>
        <span class="re-msg"></span><span class="re-grow"></span>
        <span class="re-peers" aria-label="Autres personnes dans cette salle"></span>
        <label class="re-grid">Grille <select data-re="grid"><option value="0.5">0,5</option><option value="1" selected>1</option><option value="2">2</option><option value="5">5</option></select> stud</label>
        <button class="ed-btn" data-re="fit" title="Recadrer (0)">Recadrer</button>
        <button class="ed-btn" data-re="undo" title="Annuler (Ctrl+Z)">↶</button>
        <button class="ed-btn" data-re="redo" title="Rétablir (Ctrl+Maj+Z)">↷</button>
        <button class="ed-btn ed-primary" data-re="save" title="Ctrl+S">Enregistrer…</button>
      </div>
      <div class="re-body">
        <div class="re-rail">
          <button data-re-tool="select" title="Sélection (V)"><svg viewBox="0 0 24 24"><path d="M6 3l12 10-6 .6 3.4 6.4-2.4 1.3-3.4-6.5L6 18.5z"/></svg><span>Sélection</span></button>
          <button data-re-tool="mur" title="Cloison (M)"><svg viewBox="0 0 24 24"><path d="M4 6h16M12 6v13" stroke-width="3"/></svg><span>Cloison</span></button>
          <button data-re-tool="porte" title="Porte (P)"><svg viewBox="0 0 24 24"><path d="M7 21V4h10v17M4 21h16M14 12v1.5"/></svg><span>Porte</span></button>
        </div>
        <div class="re-stage"><svg class="re-svg" xmlns="${NS}"></svg><div class="re-cursors"></div><div class="re-hint"></div></div>
        <aside class="re-panel"></aside>
      </div>`;
    const svg = S.root.querySelector('.re-svg');
    S.root.addEventListener('click', e => {
      const b = e.target.closest('[data-re]'), t = e.target.closest('[data-re-tool]'), peer = e.target.closest('[data-re-peer]');
      if(t){ setTool(t.dataset.reTool); return; }
      if(peer){ goToPeer(peer.dataset.rePeer); return; }
      if(!b) return;
      const k = b.dataset.re;
      if(k === 'close') close();
      if(k === 'fit'){ fit(); render(); }
      if(k === 'undo') api().undo();
      if(k === 'redo') api().redo();
      if(k === 'save'){ close(); api().save(); }
      if(k === 'del') removeSel();
    });
    S.root.querySelector('[data-re="grid"]').addEventListener('change', e => { S.grid = +e.target.value; render(); });
    S.root.addEventListener('change', onField);
    svg.addEventListener('pointerdown', onDown);
    svg.addEventListener('pointermove', onMove);
    svg.addEventListener('pointerup', onUp);
    svg.addEventListener('pointerleave', () => { S.pointer.on = false; S.hover = null; if(!S.drag) render(); });
    svg.addEventListener('wheel', onWheel, {passive: false});
    svg.addEventListener('contextmenu', e => e.preventDefault());
    new ResizeObserver(() => { if(S.open) render(); }).observe(svg);
  }

  function setTool(t){ S.tool = t; S.drag = null; S.hover = null; render(); }

  function hint(){
    const k = (key, what) => `<span><kbd>${key}</kbd> ${what}</span>`;
    if(S.tool === 'mur') return '<b>Clique-glisse pour tracer une cloison</b> (droite, alignée sur la grille)' + k('Échap', 'sélection');
    if(S.tool === 'porte') return '<b>Clique sur un mur pour y poser une porte</b>' + k('Échap', 'sélection');
    if(S.sel?.kind === 'mur') return '<b>Glisse la cloison pour la déplacer, ses bouts pour l’allonger</b>' + k('Suppr', 'supprimer') + k('Molette', 'zoom');
    if(S.sel?.kind === 'porte') return '<b>Glisse la porte le long de son mur</b>' + k('Suppr', 'supprimer');
    return '<b>Clique une cloison ou une porte pour la régler</b>' + k('M', 'cloison') + k('P', 'porte') + k('Molette', 'zoom') + k('Glisser le fond', 'se déplacer');
  }

  // ---------------------------------------------------------------- Vue
  function fit(){
    const r = S.room, svg = S.root.querySelector('.re-svg'), box = svg.getBoundingClientRect();
    const pad = Math.max(8, Math.max(r.w, r.h) * 0.08), w = r.w + 2 * pad, h = r.h + 2 * pad;
    const ratio = (box.width || 800) / (box.height || 600);
    const vw = Math.max(w, h * ratio), vh = vw / ratio;
    S.view = {x: r.w / 2 - vw / 2, y: r.h / 2 - vh / 2, w: vw};
  }
  function viewBox(svg){
    const box = svg.getBoundingClientRect(), vh = S.view.w * (box.height || 600) / (box.width || 800);
    return {x: S.view.x, y: S.view.y, w: S.view.w, h: vh, unit: S.view.w / (box.width || 800), box};
  }
  function point(e){
    const v = viewBox(S.root.querySelector('.re-svg'));
    return {x: v.x + (e.clientX - v.box.left) * v.unit, z: v.y + (e.clientY - v.box.top) * v.unit};
  }
  function onWheel(e){
    e.preventDefault();
    const p = point(e), f = Math.exp(e.deltaY * 0.0015);
    const w = Math.max(10, Math.min(Math.max(S.room.w, S.room.h) * 6, S.view.w * f)), k = w / S.view.w;
    S.view = {x: p.x - (p.x - S.view.x) * k, y: p.z - (p.z - S.view.y) * k, w};
    render();
  }

  // ---------------------------------------------------------------- Souris
  function onDown(e){
    const svg = e.currentTarget;
    if(e.button === 1 || e.button === 2 || (e.button === 0 && S.tool === 'select' && !e.target.closest('[data-re-mur],[data-re-porte],[data-re-end]'))){
      S.drag = {type: 'pan', sx: e.clientX, sy: e.clientY, view: {...S.view}, moved: false};
      svg.setPointerCapture(e.pointerId); return;
    }
    if(e.button !== 0) return;
    svg.setPointerCapture(e.pointerId);
    const p = point(e);
    if(S.tool === 'mur'){ const s = clampIn({x: snapV(p.x), z: snapV(p.z)}); S.drag = {type: 'newwall', s, e: s}; render(); return; }
    if(S.tool === 'porte'){ placeDoor(p); return; }
    const end = e.target.closest('[data-re-end]'), mur = e.target.closest('[data-re-mur]'), porte = e.target.closest('[data-re-porte]');
    if(end){ const [id, n] = end.dataset.reEnd.split(':'); const m = murs().find(w => w.id === id); if(m) S.drag = {type: 'end', obj: m, n: +n, p, moved: false}; return; }
    if(porte){ const d = portes().find(x => x.id === porte.dataset.rePorte); if(!d) return; S.sel = {kind: 'porte', obj: d}; S.drag = {type: 'door', obj: d, p, moved: false}; render(); return; }
    if(mur){
      const m = murs().find(w => w.id === mur.dataset.reMur); if(!m) return;
      S.sel = {kind: 'mur', obj: m}; S.drag = {type: 'wall', obj: m, p, orig: {...m}, moved: false}; render();
    }
  }
  function onMove(e){
    const p = point(e), d = S.drag;
    S.pointer = {x: p.x, z: p.z, on: true};
    if(!d){ if(S.tool === 'porte'){ S.hover = doorPreview(p); render(); } return; }
    if(d.type === 'pan'){
      const v = viewBox(S.root.querySelector('.re-svg'));
      if(Math.hypot(e.clientX - d.sx, e.clientY - d.sy) > 3) d.moved = true;
      S.view = {...d.view, x: d.view.x - (e.clientX - d.sx) * v.unit, y: d.view.y - (e.clientY - d.sy) * v.unit};
      render(); return;
    }
    if(d.type === 'newwall'){
      const q = clampIn({x: snapV(p.x), z: snapV(p.z)});
      d.e = Math.abs(q.x - d.s.x) >= Math.abs(q.z - d.s.z) ? {x: q.x, z: d.s.z} : {x: d.s.x, z: q.z};
      render(); return;
    }
    if(!alive(d.obj)){ S.drag = null; render(); return; }      // supprimé par quelqu'un d'autre
    if(!d.moved){
      if(Math.hypot(p.x - d.p.x, p.z - d.p.z) < 0.5) return;
      d.moved = true; edit(d.obj);
      // les portes d'une cloison qu'on raccourcit peuvent devoir glisser : elles sont mémorisées avec elle
      if(d.type === 'end'){ d.doors = portes().filter(x => x.mur === d.obj.id); for(const x of d.doors) edit(x, true); }
    }
    const o = d.obj, r = S.room;
    if(d.type === 'wall'){
      const g = d.orig;
      let dx = snapV(p.x - d.p.x), dz = snapV(p.z - d.p.z);
      dx = Math.max(-Math.min(g.x1, g.x2), Math.min(r.w - Math.max(g.x1, g.x2), dx));
      dz = Math.max(-Math.min(g.z1, g.z2), Math.min(r.h - Math.max(g.z1, g.z2), dz));
      Object.assign(o, {x1: g.x1 + dx, x2: g.x2 + dx, z1: g.z1 + dz, z2: g.z2 + dz});
      changed(o); return;
    }
    if(d.type === 'end'){
      const q = clampIn({x: snapV(p.x), z: snapV(p.z)});
      if(o.z1 === o.z2) o['x' + d.n] = q.x; else o['z' + d.n] = q.z;
      const w = wallOf(o.id);
      for(const x of d.doors) x.pos = Math.max(x.l / 2 + 0.5, Math.min(w.len - x.l / 2 - 0.5, x.pos));
      changed(o, ...d.doors); return;
    }
    if(d.type === 'door'){
      const w = wallOf(o.mur); if(!w) return;
      const pos = snapV(project(w, p).pos);
      if(!doorFits(w, pos, o.l, o)) o.pos = pos;
      changed(o);
    }
  }
  function onUp(){
    const d = S.drag; S.drag = null;
    if(!d) return;
    if(d.type === 'pan'){ if(!d.moved) S.sel = null; render(); return; }
    if(d.type === 'newwall'){
      const len = Math.hypot(d.e.x - d.s.x, d.e.z - d.s.z);
      if(len < 2){ render(); say('Cloison trop courte : clique-glisse sur au moins 2 studs.', 'warn'); return; }
      const [s, t] = (d.s.x + d.s.z <= d.e.x + d.e.z) ? [d.s, d.e] : [d.e, d.s];   // début à l'ouest ou au nord
      const m = {salle: S.room.id, id: newId('m', murs()), x1: round(s.x), z1: round(s.z), x2: round(t.x), z2: round(t.z), ep: 1};
      api().addItem(S.floor, 'cloisons', m);
      S.sel = {kind: 'mur', obj: m};
      changed(); api().refresh(); say(`Cloison ${m.id} : ${round(len)} studs.`, 'ok'); return;
    }
    if(d.moved && d.type === 'end' && d.obj.x1 === d.obj.x2 && d.obj.z1 === d.obj.z2){ S.sel = {kind: 'mur', obj: d.obj}; removeSel(); return; }
    if(d.moved) api().refresh();
  }

  function doorPreview(p){
    const near = nearestWall(p, Math.max(3, 14 * viewBox(S.root.querySelector('.re-svg')).unit));
    if(!near) return null;
    const l = 6, pos = Math.max(l / 2 + 0.5, Math.min(near.w.len - l / 2 - 0.5, snapV(near.pos)));
    return {w: near.w, pos, l, err: doorFits(near.w, pos, l)};
  }
  function placeDoor(p){
    const h = doorPreview(p);
    if(!h){ say('Clique sur un mur (le contour de la salle ou une cloison).', 'warn'); return; }
    if(h.err){ say(h.err, 'warn'); return; }
    const d = {salle: S.room.id, id: newId('p', portes()), mur: h.w.ref, pos: round(h.pos), l: h.l, h: 9, type: 'STD'};
    api().addItem(S.floor, 'ouvertures', d);
    S.sel = {kind: 'porte', obj: d}; S.tool = 'select'; S.hover = null;
    changed(); api().refresh(); say(`Porte ${d.id} posée.`, 'ok');
  }

  // ---------------------------------------------------------------- Réglages
  function onField(e){
    const inp = e.target.closest('[data-re-f]'), o = S.sel?.obj; if(!inp || !alive(o)) return;
    const k = inp.dataset.reF, door = S.sel.kind === 'porte';
    let v = inp.type === 'number' ? (inp.value === '' ? undefined : Number(inp.value)) : inp.value;
    const refuse = msg => { if(msg) say(msg, 'warn'); render(); };
    if(door && (k === 'l' || k === 'pos')){
      const err = v === undefined || v <= 0 ? 'Valeur invalide.' : doorFits(wallOf(o.mur), k === 'pos' ? v : o.pos, k === 'l' ? v : o.l, o);
      if(err) return refuse(err);
    }
    if(!door && k === 'len' && !(v >= 1)) return refuse('Longueur invalide.');
    if(['x1', 'z1', 'x2', 'z2'].includes(k) && v === undefined) return refuse();
    edit(o);
    if(!door && k === 'len'){ if(o.z1 === o.z2) o.x2 = Math.min(S.room.w, o.x1 + v); else o.z2 = Math.min(S.room.h, o.z1 + v); }
    else if(['x1', 'z1', 'x2', 'z2'].includes(k)){
      o[k] = Math.max(0, Math.min(k[0] === 'x' ? S.room.w : S.room.h, v));
      // reste droite : l'autre bout suit sur l'axe fixe
      if(o.x1 !== o.x2 && o.z1 !== o.z2){ if(k[0] === 'x') o[k === 'x1' ? 'z2' : 'z1'] = o[k === 'x1' ? 'z1' : 'z2']; else o[k === 'z1' ? 'x2' : 'x1'] = o[k === 'z1' ? 'x1' : 'x2']; }
    }
    else if(v === undefined || v === '') delete o[k];
    else o[k] = ['ep', 'h', 'l', 'pos'].includes(k) ? Math.max(0.2, v) : v;
    changed(o); api().refresh();
  }
  function field(label, k, v, type = 'number', opts){
    if(opts) return `<label>${label}<select data-re-f="${k}">${opts.map(([x, t]) => `<option value="${esc(x)}" ${String(x) === String(v ?? '') ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;
    return `<label>${label}<input type="${type}" ${type === 'number' ? 'step="0.5"' : ''} data-re-f="${k}" value="${esc(v ?? '')}"></label>`;
  }
  function panel(){
    const r = S.room, H = height(), o = S.sel?.obj;
    if(S.sel?.kind === 'mur'){
      const w = wallOf(o.id), n = portes().filter(d => d.mur === o.id).length;
      return `<h3>Cloison ${esc(o.id)}</h3><p class="ed-hint">${w.horiz ? 'Est-ouest' : 'Nord-sud'} · ${round(w.len)} studs${n ? ` · ${n} porte(s)` : ''}</p>
        <div class="ed-grid2">${field('Longueur', 'len', round(w.len))}${field('Épaisseur', 'ep', o.ep ?? 1)}
        ${field(`Hauteur (vide : ${H})`, 'h', o.h)}${field('Matériau', 'mat', o.mat || 'Concrete', null, MATS.map(x => [x, x]))}
        <label>Couleur<input type="color" data-re-f="coul" value="${esc(o.coul || '#a39d91')}"></label><span></span>
        ${field('Début X', 'x1', o.x1)}${field('Début Z', 'z1', o.z1)}${field('Fin X', 'x2', o.x2)}${field('Fin Z', 'z2', o.z2)}</div>
        <div class="ed-actions"><button class="ed-btn ed-danger" data-re="del" title="Suppr">Supprimer la cloison${n ? ' et ses portes' : ''}</button></div>`;
    }
    if(S.sel?.kind === 'porte'){
      return `<h3>Porte ${esc(o.id)}</h3><p class="ed-hint">Dans ${o.mur.length === 1 ? SIDE_NAME[o.mur] : 'la cloison ' + esc(o.mur)}</p>
        <div class="ed-grid2">${field('Largeur', 'l', o.l)}${field('Hauteur', 'h', o.h)}
        ${field('Type', 'type', o.type, null, Object.entries(TYPES))}${field('Accès (badge)', 'acces', o.acces, 'text')}
        ${field('Position sur le mur', 'pos', o.pos)}</div>
        <p class="ed-hint">Position : distance entre le début du mur (${o.mur.length === 1 ? (o.mur === 'N' || o.mur === 'S' ? 'coin ouest' : 'coin nord') : 'extrémité « début »'}) et le milieu de la porte.</p>
        <div class="ed-actions"><button class="ed-btn ed-danger" data-re="del" title="Suppr">Supprimer la porte</button></div>`;
    }
    return `<h3>${esc(r.code || r.id)}</h3><p class="ed-hint">${esc(r.name.replace(/\n/g, ' '))}</p>
      <ul class="re-facts"><li>Emprise : <b>${r.w} × ${r.h}</b> studs</li><li>Hauteur : <b>${H}</b> studs</li>
      <li>Cloisons : <b>${murs().length}</b></li><li>Portes ajoutées : <b>${portes().length}</b></li>
      <li>Portes de la carte : <b>${autoDoors().length}</b> <span class="ed-hint">(en gris, posées là où un couloir arrive ; elles se déplacent depuis la carte)</span></li></ul>
      <p class="ed-hint">Ce que tu dessines ici est ajouté à la fiche de construction de la salle, avec les coordonnées exactes.</p>`;
  }

  // ---------------------------------------------------------------- Les autres éditeurs
  // Ceux qui sont dans cette salle (éditeur de salle) ou dont le curseur la survole sur la carte.
  function peersHere(){
    const r = S.room, lvl = String(S.floor.level);
    return api().co().peers().filter(p => p.p && (p.p.r === r.id || (!p.p.r && p.p.l === lvl && p.p.on && p.p.x >= r.x && p.p.x <= r.x + r.w && p.p.y >= r.y && p.p.y <= r.y + r.h)));
  }
  function peerSel(){
    const out = new Map();
    for(const p of api().co().peers()){
      const o = p.p?.s && api().co().objOf(p.p.s);
      if(o && o.salle === S.room.id) out.set(o, p);
    }
    return out;
  }
  function goToPeer(c){
    const p = api().co().peers().find(q => q.c === c); if(!p?.p) return;
    const x = p.p.x - S.room.x, z = p.p.y - S.room.y;
    S.view = {...S.view, x: x - S.view.w / 2, y: z - viewBox(S.root.querySelector('.re-svg')).h / 2};
    render();
  }
  // Curseurs lissés, posés par-dessus le plan
  const cursors = new Map();
  function animate(){
    if(!S.open){ for(const el of cursors.values()) el.remove(); cursors.clear(); return; }
    requestAnimationFrame(animate);
    const layer = S.root.querySelector('.re-cursors'), v = viewBox(S.root.querySelector('.re-svg')), live = new Set();
    for(const p of peersHere()){
      if(!p.p.on) continue;
      const tx = p.p.x - S.room.x, tz = p.p.y - S.room.y;
      p.re ||= {x: tx, z: tz};
      p.re.x += (tx - p.re.x) * .35; p.re.z += (tz - p.re.z) * .35;
      const X = (p.re.x - v.x) / v.unit, Y = (p.re.z - v.y) / v.unit;
      if(X < 0 || Y < 0 || X > v.box.width || Y > v.box.height) continue;
      let el = cursors.get(p.c);
      if(!el){
        el = document.createElement('div'); el.className = 'ed-cursor re-cursor'; el.style.setProperty('--c', p.color);
        el.innerHTML = `<svg width="18" height="20" viewBox="0 0 18 20" aria-hidden="true"><path d="M1 1l15 8.5-6.6 1.4L6 17z"/></svg><span></span>`;
        el.lastChild.textContent = p.name; layer.append(el); cursors.set(p.c, el);
      }
      el.style.transform = `translate(${X}px,${Y}px)`; live.add(p.c);
    }
    for(const [c, el] of cursors) if(!live.has(c)){ el.remove(); cursors.delete(c); }
  }

  // ---------------------------------------------------------------- Dessin
  function render(){
    if(!S.open) return;
    if(!api().isHere(S.room)){ close(); api().status('La salle a été supprimée.', 'warn'); return; }
    if(S.sel && !alive(S.sel.obj)) S.sel = null;
    const r = S.room, svg = S.root.querySelector('.re-svg'), v = viewBox(svg), u = v.unit, others = peerSel();
    svg.setAttribute('viewBox', `${v.x} ${v.y} ${v.w} ${v.h}`);
    const g = S.grid, big = g * (g < 1 ? 10 : 5);
    let h = `<defs><pattern id="re-g" width="${g}" height="${g}" patternUnits="userSpaceOnUse"><path d="M ${g} 0 H 0 V ${g}" fill="none" stroke="rgba(255,255,255,.06)" stroke-width="${u}"/></pattern>
      <pattern id="re-G" width="${big}" height="${big}" patternUnits="userSpaceOnUse"><rect width="${big}" height="${big}" fill="url(#re-g)"/><path d="M ${big} 0 H 0 V ${big}" fill="none" stroke="rgba(255,255,255,.13)" stroke-width="${u}"/></pattern></defs>`;
    h += `<rect class="re-floor" x="0" y="0" width="${r.w}" height="${r.h}"/><rect x="0" y="0" width="${r.w}" height="${r.h}" fill="url(#re-G)"/>`;
    const gaps = ref => [...autoDoors().filter(d => d.ref === ref), ...portes().filter(d => d.mur === ref)];
    const wallPath = w => {
      const cuts = gaps(w.ref).map(d => [d.pos - d.l / 2, d.pos + d.l / 2]).sort((p, q) => p[0] - q[0]);
      let s = 0, out = '';
      for(const [c0, c1] of [...cuts, [w.len, w.len]]){
        if(c0 > s){ const A = at(w, s), B = at(w, c0); out += `M ${A.x} ${A.z} L ${B.x} ${B.z} `; }
        s = Math.max(s, c1);
      }
      return out;
    };
    const tag = (x, y, p) => `<g transform="translate(${x} ${y}) scale(${u})"><rect x="0" y="-17" width="${p.name.length * 6.6 + 12}" height="16" rx="3" fill="${p.color}"/><text class="re-tag" x="6" y="-5" font-size="11">${esc(p.name)}</text></g>`;
    for(const ref of ['N', 'S', 'O', 'E']){ const w = wallOf(ref); h += `<path class="re-outer" d="${wallPath(w)}" stroke-width="${w.ep}"/>`; }
    for(const m of murs()){
      const w = wallOf(m.id), sel = S.sel?.obj === m, peer = others.get(m);
      if(peer) h += `<line class="re-peer" x1="${m.x1}" y1="${m.z1}" x2="${m.x2}" y2="${m.z2}" stroke="${peer.color}" stroke-width="${w.ep + 3 * u * 2}"/>` + tag(m.x1, m.z1, peer);
      h += `<line class="re-hit" data-re-mur="${m.id}" x1="${m.x1}" y1="${m.z1}" x2="${m.x2}" y2="${m.z2}" stroke-width="${Math.max(w.ep, 12 * u)}"/>`;
      h += `<path class="re-wall ${sel ? 'sel' : ''}" d="${wallPath(w)}" stroke-width="${w.ep}" style="--c:${esc(m.coul || '#a39d91')}"/>`;
      const mid = at(w, w.len / 2), off = 9 * u + w.ep / 2;
      h += `<text class="re-dim" x="${mid.x + (w.horiz ? 0 : off)}" y="${mid.z + (w.horiz ? -off : 0)}" font-size="${11 * u}" ${w.horiz ? '' : `transform="rotate(-90 ${mid.x + off} ${mid.z})"`}>${round(w.len)}</text>`;
    }
    const doorShape = (w, d, cls, attrs = '') => {
      const c = at(w, d.pos), t = w.ep + 1.2, [rw, rh] = w.horiz ? [d.l, t] : [t, d.l];
      return `<rect class="${cls}" ${attrs} x="${c.x - rw / 2}" y="${c.z - rh / 2}" width="${rw}" height="${rh}" rx="0.3"/>`;
    };
    for(const d of autoDoors()) h += doorShape(wallOf(d.ref), d, 're-door auto');
    for(const d of portes()){
      const w = wallOf(d.mur); if(!w) continue;
      const c = at(w, d.pos), peer = others.get(d);
      if(peer){ const t = w.ep + 1.2 + 4 * u, [rw, rh] = w.horiz ? [d.l + 4 * u, t] : [t, d.l + 4 * u]; h += `<rect class="re-peer" x="${c.x - rw / 2}" y="${c.z - rh / 2}" width="${rw}" height="${rh}" fill="${peer.color}"/>` + tag(c.x + rw / 2, c.z - rh / 2, peer); }
      h += doorShape(w, d, `re-door ${S.sel?.obj === d ? 'sel' : ''}`, `data-re-porte="${d.id}"`);
      h += `<text class="re-label" x="${c.x}" y="${c.z + (w.horiz ? -(w.ep / 2 + 7 * u) : 0)}" dx="${w.horiz ? 0 : (w.ep / 2 + 8 * u)}" font-size="${10 * u}" text-anchor="${w.horiz ? 'middle' : 'start'}">${esc(d.id)} · ${d.l}</text>`;
    }
    if(S.sel?.kind === 'mur'){
      const m = S.sel.obj;
      for(const n of [1, 2]) h += `<circle class="re-end" data-re-end="${m.id}:${n}" cx="${m['x' + n]}" cy="${m['z' + n]}" r="${6 * u}"/>`;
    }
    const d = S.drag;
    if(d?.type === 'newwall'){
      h += `<line class="re-preview" x1="${d.s.x}" y1="${d.s.z}" x2="${d.e.x}" y2="${d.e.z}" stroke-width="1"/>`;
      h += `<text class="re-dim on" x="${(d.s.x + d.e.x) / 2}" y="${(d.s.z + d.e.z) / 2 - 8 * u}" font-size="${12 * u}">${round(Math.hypot(d.e.x - d.s.x, d.e.z - d.s.z))}</text>`;
    }
    if(S.tool === 'porte' && S.hover) h += doorShape(S.hover.w, S.hover, `re-door ghost ${S.hover.err ? 'bad' : ''}`);
    h += `<text class="re-dim big" x="${r.w / 2}" y="${-OUTER_EP - 8 * u}" font-size="${12 * u}">${r.w} studs</text>`;
    h += `<text class="re-dim big" x="${-OUTER_EP - 8 * u}" y="${r.h / 2}" font-size="${12 * u}" transform="rotate(-90 ${-OUTER_EP - 8 * u} ${r.h / 2})">${r.h} studs</text>`;
    h += `<text class="re-compass" x="${r.w / 2}" y="${r.h + OUTER_EP + 16 * u}" font-size="${10 * u}">↑ nord en haut</text>`;
    svg.innerHTML = h;
    svg.dataset.tool = S.tool;

    S.root.querySelector('.re-title').innerHTML = `<b>${esc(r.code || r.id)}</b> ${esc(r.name.replace(/\n/g, ' '))} <span>${S.floor.level === 'mtf' ? 'Complexe MTF' : 'Niveau ' + S.floor.level} · ${r.w} × ${r.h} × ${height()} studs</span>`;
    S.root.querySelector('.re-peers').innerHTML = peersHere().map(p => `<button data-re-peer="${esc(p.c)}" style="--c:${p.color}" title="${esc(p.name)}${p.p.r === r.id ? ' (dans cette salle)' : ' (sur la carte)'}">${esc(p.name.slice(0, 2).toUpperCase())}</button>`).join('');
    S.root.querySelectorAll('[data-re-tool]').forEach(b => b.classList.toggle('active', b.dataset.reTool === S.tool));
    S.root.querySelector('.re-hint').innerHTML = hint();
    const pnl = S.root.querySelector('.re-panel');
    if(!pnl.contains(document.activeElement) || !document.activeElement.matches('input,select')) pnl.innerHTML = panel();
  }

  // ---------------------------------------------------------------- Clavier (avant celui de la carte)
  window.addEventListener('keydown', e => {
    if(!S.open) return;
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName);
    const ctrl = e.ctrlKey || e.metaKey, key = e.key.toLowerCase();
    e.stopImmediatePropagation();
    if(ctrl && key === 's'){ e.preventDefault(); document.activeElement?.blur?.(); close(); api().save(); return; }
    if(typing) return;
    if(ctrl && (key === 'z' || key === 'y')){ e.preventDefault(); if(key === 'y' || e.shiftKey) api().redo(); else api().undo(); return; }
    if(e.key === 'Escape'){ if(S.drag){ S.drag = null; render(); } else if(S.tool !== 'select') setTool('select'); else if(S.sel){ S.sel = null; render(); } else close(); return; }
    if(e.key === 'Delete' || e.key === 'Backspace'){ e.preventDefault(); removeSel(); return; }
    if(!ctrl && key === 'v') setTool('select');
    if(!ctrl && key === 'm') setTool('mur');
    if(!ctrl && key === 'p') setTool('porte');
    if(!ctrl && key === '0'){ fit(); render(); }
  }, true);

  window.FoxRoomEditor = {
    open,
    isOpen: () => S.open,
    // ce que les autres voient de nous : notre curseur en coordonnées de la carte et l'élément sélectionné
    presence(){
      if(!S.open) return null;
      return {l: String(S.floor.level), r: S.room.id, x: Math.round(S.room.x + S.pointer.x), y: Math.round(S.room.y + S.pointer.z), on: S.pointer.on, obj: S.sel?.obj || null};
    },
    // appelé à chaque nouveau rendu de la carte (annulation, changement reçu d'un autre éditeur…)
    changed(){ if(S.open && !S.drag) render(); },
  };
})();
