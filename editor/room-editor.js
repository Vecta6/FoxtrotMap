// Éditeur de salle : la salle s'ouvre en plein écran, vue de dessus, à l'échelle (1 unité = 1 stud).
// On y dessine les cloisons intérieures et on pose des portes dans les murs.
//
// Les données vont dans la salle elle-même : r.amenag = {murs: [...], portes: [...]}, coordonnées
// depuis le coin nord-ouest de la salle (x vers l'est, z vers le sud). Les modifications passent par
// l'éditeur de carte (FoxEditor.api) : même annulation, même brouillon partagé, même enregistrement.
//
//   mur   : {id, x1, z1, x2, z2, ep, h?, mat?, coul?}         (toujours horizontal ou vertical)
//   porte : {id, mur: id d'une cloison | 'N' | 'S' | 'E' | 'O', pos, l, h, type, acces?}
//           pos = distance du début du mur au centre de la porte (début : extrémité 1, ou coin ouest / nord)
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

  const S = {open: false, floor: null, room: null, tool: 'select', sel: null, grid: 1, view: null, drag: null, hover: null, root: null};
  const api = () => Ed.api;
  function say(text, kind = ''){
    api().status(text, kind);
    const m = S.root?.querySelector('.re-msg'); if(!m) return;
    m.textContent = text; m.dataset.kind = kind; clearTimeout(say.t);
    if(text) say.t = setTimeout(() => { m.textContent = ''; }, 5000);
  }

  // ---------------------------------------------------------------- Géométrie
  const am = () => S.room.amenag || {murs: [], portes: []};
  const height = () => briefHeight(S.room, S.floor.level);
  // Un mur : début, fin, longueur, sens (horizontal ou non)
  function wallOf(ref){
    const r = S.room;
    const outer = {N: [0, 0, r.w, 0], S: [0, r.h, r.w, r.h], O: [0, 0, 0, r.h], E: [r.w, 0, r.w, r.h]}[ref];
    let c, ep, m = null;
    if(outer){ c = outer; ep = OUTER_EP; }
    else { m = am().murs.find(w => w.id === ref); if(!m) return null; c = [m.x1, m.z1, m.x2, m.z2]; ep = m.ep || 1; }
    const [x1, z1, x2, z2] = c, len = Math.hypot(x2 - x1, z2 - z1);
    return {ref, m, x1, z1, x2, z2, len, ep, horiz: z1 === z2, ux: len ? (x2 - x1) / len : 1, uz: len ? (z2 - z1) / len : 0};
  }
  const allWalls = () => [...['N', 'S', 'O', 'E'].map(wallOf), ...am().murs.map(m => wallOf(m.id))].filter(Boolean);
  const at = (w, pos) => ({x: w.x1 + w.ux * pos, z: w.z1 + w.uz * pos});
  function project(w, p){
    const t = (p.x - w.x1) * w.ux + (p.z - w.z1) * w.uz, c = Math.max(0, Math.min(w.len, t));
    const q = at(w, c);
    return {pos: c, dist: Math.hypot(p.x - q.x, p.z - q.z)};
  }
  function nearestWall(p, max){
    let best = null;
    for(const w of allWalls()){ const pr = project(w, p); if(pr.dist <= max && (!best || pr.dist < best.dist)) best = {w, ...pr}; }
    return best;
  }
  // Portes posées automatiquement par la carte (là où un couloir touche la salle) : affichées, pas modifiables ici.
  function autoDoors(){
    const r = S.room, t = typeof roomDoorType === 'function' ? roomDoorType(r) : 'STD';
    return (roomDoorsOf(S.floor)[r.id] || []).map(d => {
      const ref = SIDE[d.side];
      return {ref, pos: ref === 'N' || ref === 'S' ? d.x - r.x : d.y - r.y, l: DOOR_W[t] || 6, type: t};
    });
  }
  const snapV = v => Math.round(v / S.grid) * S.grid;
  const clampIn = p => ({x: Math.max(0, Math.min(S.room.w, p.x)), z: Math.max(0, Math.min(S.room.h, p.z))});
  const newId = (list, p) => { let n = list.length + 1; while(list.some(o => o.id === p + n)) n++; return p + n; };

  // Une porte ne déborde pas de son mur et ne chevauche pas une autre porte du même mur.
  function doorFits(w, pos, l, skip){
    if(pos - l / 2 < 0.5 || pos + l / 2 > w.len - 0.5) return 'La porte dépasse du mur.';
    const others = [...am().portes.filter(d => d !== skip && d.mur === w.ref), ...autoDoors().filter(d => d.ref === w.ref)];
    if(others.some(d => Math.abs(d.pos - pos) < (d.l + l) / 2 + 0.5)) return 'Une autre porte est déjà là.';
    return '';
  }

  // ---------------------------------------------------------------- Modifications (une étape d'annulation par geste)
  function begin(){
    api().remember(S.room);
    if(!S.room.amenag) S.room.amenag = {murs: [], portes: []};
    return S.room.amenag;
  }
  function done(){
    const a = S.room.amenag;
    if(a && !a.murs.length && !a.portes.length) delete S.room.amenag;
    api().touch(S.room); render(); api().rerender();
  }
  function removeSel(){
    if(!S.sel) return;
    const a = begin();
    if(S.sel.kind === 'mur'){
      a.murs = a.murs.filter(m => m.id !== S.sel.id);
      a.portes = a.portes.filter(d => d.mur !== S.sel.id);   // ses portes partent avec lui
    } else a.portes = a.portes.filter(d => d.id !== S.sel.id);
    S.sel = null; done();
  }

  // ---------------------------------------------------------------- Ouverture / fermeture
  function open(floor, room){
    if(!Ed.on) return;
    Object.assign(S, {open: true, floor, room, sel: null, tool: 'select', drag: null, hover: null});
    if(!S.root){ S.root = document.createElement('div'); S.root.className = 're-root'; document.body.append(S.root); mount(); }
    S.root.hidden = false; document.body.classList.add('re-open');
    fit(); render();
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
        <div class="re-stage"><svg class="re-svg" xmlns="${NS}"></svg><div class="re-hint"></div></div>
        <aside class="re-panel"></aside>
      </div>`;
    const svg = S.root.querySelector('.re-svg');
    S.root.addEventListener('click', e => {
      const b = e.target.closest('[data-re]'), t = e.target.closest('[data-re-tool]');
      if(t){ setTool(t.dataset.reTool); return; }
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
    svg.addEventListener('pointerleave', () => { S.hover = null; if(!S.drag) render(); });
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
    return {x: S.view.x, y: S.view.y, w: S.view.w, h: vh, unit: S.view.w / (box.width || 800)};
  }
  function point(e){
    const svg = S.root.querySelector('.re-svg'), box = svg.getBoundingClientRect(), v = viewBox(svg);
    return {x: v.x + (e.clientX - box.left) * v.unit, z: v.y + (e.clientY - box.top) * v.unit};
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
    if(e.button === 1 || e.button === 2 || (e.button === 0 && S.tool === 'select' && !e.target.closest('[data-re-mur],[data-re-porte],[data-re-end]'))){
      S.drag = {type: 'pan', sx: e.clientX, sy: e.clientY, view: {...S.view}, moved: false};
      e.currentTarget.setPointerCapture(e.pointerId); return;
    }
    if(e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = point(e);
    if(S.tool === 'mur'){
      const s = clampIn({x: snapV(p.x), z: snapV(p.z)});
      S.drag = {type: 'newwall', s, e: s}; render(); return;
    }
    if(S.tool === 'porte'){ placeDoor(p); return; }
    const end = e.target.closest('[data-re-end]'), mur = e.target.closest('[data-re-mur]'), porte = e.target.closest('[data-re-porte]');
    if(end){ const [id, n] = end.dataset.reEnd.split(':'); S.drag = {type: 'end', id, n: +n, p, moved: false}; return; }
    if(porte){ S.sel = {kind: 'porte', id: porte.dataset.rePorte}; S.drag = {type: 'door', id: S.sel.id, p, moved: false}; render(); return; }
    if(mur){
      S.sel = {kind: 'mur', id: mur.dataset.reMur};
      const m = am().murs.find(w => w.id === S.sel.id);
      S.drag = {type: 'wall', id: S.sel.id, p, orig: {...m}, moved: false}; render();
    }
  }
  function onMove(e){
    const p = point(e), d = S.drag;
    if(!d){
      if(S.tool === 'porte'){ S.hover = doorPreview(p); render(); }
      return;
    }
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
    if(!d.moved){ if(Math.hypot(p.x - d.p.x, p.z - d.p.z) < 0.5) return; d.moved = true; begin(); }
    const a = S.room.amenag;
    if(d.type === 'wall'){
      const m = a.murs.find(w => w.id === d.id), o = d.orig, r = S.room; if(!m) return;
      let dx = snapV(p.x - d.p.x), dz = snapV(p.z - d.p.z);
      dx = Math.max(-Math.min(o.x1, o.x2), Math.min(r.w - Math.max(o.x1, o.x2), dx));
      dz = Math.max(-Math.min(o.z1, o.z2), Math.min(r.h - Math.max(o.z1, o.z2), dz));
      Object.assign(m, {x1: o.x1 + dx, x2: o.x2 + dx, z1: o.z1 + dz, z2: o.z2 + dz});
    }
    if(d.type === 'end'){
      const m = a.murs.find(w => w.id === d.id); if(!m) return;
      const q = clampIn({x: snapV(p.x), z: snapV(p.z)}), horiz = m.z1 === m.z2;
      if(horiz) m['x' + d.n] = q.x; else m['z' + d.n] = q.z;
      for(const dr of a.portes.filter(x => x.mur === m.id)){ const w = wallOf(m.id); dr.pos = Math.max(dr.l / 2 + 0.5, Math.min(w.len - dr.l / 2 - 0.5, dr.pos)); }
    }
    if(d.type === 'door'){
      const dr = a.portes.find(x => x.id === d.id), w = dr && wallOf(dr.mur); if(!w) return;
      const pos = snapV(project(w, p).pos);
      if(!doorFits(w, pos, dr.l, dr)) dr.pos = pos;
    }
    api().touch(S.room); render();
  }
  function onUp(e){
    const d = S.drag; S.drag = null;
    if(!d) return;
    if(d.type === 'pan'){ if(!d.moved && S.sel){ S.sel = null; } render(); return; }
    if(d.type === 'newwall'){
      const len = Math.hypot(d.e.x - d.s.x, d.e.z - d.s.z);
      if(len < 2){ render(); say('Cloison trop courte : clique-glisse sur au moins 2 studs.', 'warn'); return; }
      const a = begin(), id = newId(a.murs, 'm');
      const [s, t] = (d.s.x + d.s.z <= d.e.x + d.e.z) ? [d.s, d.e] : [d.e, d.s];   // début à l'ouest ou au nord
      a.murs.push({id, x1: round(s.x), z1: round(s.z), x2: round(t.x), z2: round(t.z), ep: 1});
      S.sel = {kind: 'mur', id};
      done(); say(`Cloison ${id} : ${round(len)} studs.`, 'ok'); return;
    }
    if(d.moved){
      if(d.type === 'end'){ const m = am().murs.find(w => w.id === d.id); if(m && m.x1 === m.x2 && m.z1 === m.z2) S.sel = null, S.room.amenag.murs = am().murs.filter(w => w !== m); }
      done();
    }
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
    const a = begin(), id = newId(a.portes, 'p');
    a.portes.push({id, mur: h.w.ref, pos: round(h.pos), l: h.l, h: 9, type: 'STD'});
    S.sel = {kind: 'porte', id}; S.tool = 'select'; S.hover = null;
    done(); say(`Porte ${id} posée.`, 'ok');
  }

  // ---------------------------------------------------------------- Réglages
  function onField(e){
    const inp = e.target.closest('[data-re-f]'); if(!inp || !S.sel) return;
    const k = inp.dataset.reF;
    let v = inp.type === 'number' ? (inp.value === '' ? undefined : Number(inp.value)) : inp.value;
    const a = begin();
    const o = S.sel.kind === 'mur' ? a.murs.find(m => m.id === S.sel.id) : a.portes.find(d => d.id === S.sel.id);
    if(!o){ Ed.history.pop(); return; }
    if(S.sel.kind === 'porte' && (k === 'l' || k === 'pos')){
      const w = wallOf(o.mur), err = v === undefined || v <= 0 ? 'Valeur invalide.' : doorFits(w, k === 'pos' ? v : o.pos, k === 'l' ? v : o.l, o);
      if(err){ Ed.history.pop(); say(err, 'warn'); render(); return; }
    }
    if(S.sel.kind === 'mur' && k === 'len'){
      if(!(v >= 1)){ Ed.history.pop(); render(); return; }
      if(o.z1 === o.z2) o.x2 = Math.min(S.room.w, o.x1 + v); else o.z2 = Math.min(S.room.h, o.z1 + v);
    } else if(['x1', 'z1', 'x2', 'z2'].includes(k)){
      if(v === undefined){ Ed.history.pop(); render(); return; }
      o[k] = Math.max(0, Math.min(k[0] === 'x' ? S.room.w : S.room.h, v));
      // reste droite : l'autre bout suit sur l'axe fixe
      if(k === 'x1' && o.x1 !== o.x2 && o.z1 !== o.z2) o.z2 = o.z1;
      if(k === 'z1' && o.z1 !== o.z2 && o.x1 !== o.x2) o.x2 = o.x1;
    } else if(v === undefined || v === '') delete o[k];
    else o[k] = k === 'ep' || k === 'h' || k === 'l' || k === 'pos' ? Math.max(0.2, v) : v;
    done();
  }
  function field(label, k, v, type = 'number', opts){
    if(opts) return `<label>${label}<select data-re-f="${k}">${opts.map(([x, t]) => `<option value="${esc(x)}" ${String(x) === String(v ?? '') ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;
    return `<label>${label}<input type="${type}" ${type === 'number' ? 'step="0.5"' : ''} data-re-f="${k}" value="${esc(v ?? '')}"></label>`;
  }
  function panel(){
    const r = S.room, a = am(), H = height();
    if(S.sel?.kind === 'mur'){
      const m = a.murs.find(w => w.id === S.sel.id); if(!m) return '';
      const w = wallOf(m.id), doors = a.portes.filter(d => d.mur === m.id).length;
      return `<h3>Cloison ${esc(m.id)}</h3><p class="ed-hint">${w.horiz ? 'Est-ouest' : 'Nord-sud'} · ${round(w.len)} studs${doors ? ` · ${doors} porte(s)` : ''}</p>
        <div class="ed-grid2">${field('Longueur', 'len', round(w.len))}${field('Épaisseur', 'ep', m.ep ?? 1)}
        ${field(`Hauteur (vide : ${H})`, 'h', m.h)}${field('Matériau', 'mat', m.mat || 'Concrete', null, MATS.map(x => [x, x]))}
        <label>Couleur<input type="color" data-re-f="coul" value="${esc(m.coul || '#a39d91')}"></label><span></span>
        ${field('Début X', 'x1', m.x1)}${field('Début Z', 'z1', m.z1)}${field('Fin X', 'x2', m.x2)}${field('Fin Z', 'z2', m.z2)}</div>
        <div class="ed-actions"><button class="ed-btn ed-danger" data-re="del" title="Suppr">Supprimer la cloison${doors ? ' et ses portes' : ''}</button></div>`;
    }
    if(S.sel?.kind === 'porte'){
      const d = a.portes.find(x => x.id === S.sel.id); if(!d) return '';
      return `<h3>Porte ${esc(d.id)}</h3><p class="ed-hint">Dans ${d.mur.length === 1 ? SIDE_NAME[d.mur] : 'la cloison ' + esc(d.mur)}</p>
        <div class="ed-grid2">${field('Largeur', 'l', d.l)}${field('Hauteur', 'h', d.h)}
        ${field('Type', 'type', d.type, null, Object.entries(TYPES))}${field('Accès (badge)', 'acces', d.acces, 'text')}
        ${field('Position sur le mur', 'pos', d.pos)}</div>
        <p class="ed-hint">Position : distance entre le début du mur (${d.mur.length === 1 ? (d.mur === 'N' || d.mur === 'S' ? 'coin ouest' : 'coin nord') : 'extrémité « début »'}) et le milieu de la porte.</p>
        <div class="ed-actions"><button class="ed-btn ed-danger" data-re="del" title="Suppr">Supprimer la porte</button></div>`;
    }
    const auto = autoDoors();
    return `<h3>${esc(r.code || r.id)}</h3><p class="ed-hint">${esc(r.name.replace(/\n/g, ' '))}</p>
      <ul class="re-facts"><li>Emprise : <b>${r.w} × ${r.h}</b> studs</li><li>Hauteur : <b>${H}</b> studs</li>
      <li>Cloisons : <b>${a.murs.length}</b></li><li>Portes ajoutées : <b>${a.portes.length}</b></li>
      <li>Portes de la carte : <b>${auto.length}</b> <span class="ed-hint">(en gris, posées là où un couloir arrive ; elles se déplacent depuis la carte)</span></li></ul>
      <p class="ed-hint">Ce que tu dessines ici est ajouté à la fiche de construction de la salle, avec les coordonnées exactes.</p>`;
  }

  // ---------------------------------------------------------------- Dessin
  function render(){
    if(!S.open) return;
    if(!api().isHere(S.room)){ close(); api().status('La salle a été supprimée.', 'warn'); return; }
    const r = S.room, a = am(), svg = S.root.querySelector('.re-svg'), v = viewBox(svg), u = v.unit;
    svg.setAttribute('viewBox', `${v.x} ${v.y} ${v.w} ${v.h}`);
    const g = S.grid, big = g * (g < 1 ? 10 : 5);
    let h = `<defs><pattern id="re-g" width="${g}" height="${g}" patternUnits="userSpaceOnUse"><path d="M ${g} 0 H 0 V ${g}" fill="none" stroke="rgba(255,255,255,.06)" stroke-width="${u}"/></pattern>
      <pattern id="re-G" width="${big}" height="${big}" patternUnits="userSpaceOnUse"><rect width="${big}" height="${big}" fill="url(#re-g)"/><path d="M ${big} 0 H 0 V ${big}" fill="none" stroke="rgba(255,255,255,.13)" stroke-width="${u}"/></pattern></defs>`;
    h += `<rect class="re-floor" x="0" y="0" width="${r.w}" height="${r.h}"/><rect x="0" y="0" width="${r.w}" height="${r.h}" fill="url(#re-G)"/>`;
    // murs extérieurs, avec les ouvertures
    const gaps = ref => [...autoDoors().filter(d => d.ref === ref), ...a.portes.filter(d => d.mur === ref)];
    const wallPath = w => {
      const cuts = gaps(w.ref).map(d => [d.pos - d.l / 2, d.pos + d.l / 2]).sort((p, q) => p[0] - q[0]);
      let s = 0, out = '';
      for(const [c0, c1] of [...cuts, [w.len, w.len]]){
        if(c0 > s){ const A = at(w, s), B = at(w, c0); out += `M ${A.x} ${A.z} L ${B.x} ${B.z} `; }
        s = Math.max(s, c1);
      }
      return out;
    };
    for(const ref of ['N', 'S', 'O', 'E']){ const w = wallOf(ref); h += `<path class="re-outer" d="${wallPath(w)}" stroke-width="${w.ep}"/>`; }
    for(const m of a.murs){
      const w = wallOf(m.id), sel = S.sel?.kind === 'mur' && S.sel.id === m.id;
      h += `<line class="re-hit" data-re-mur="${m.id}" x1="${m.x1}" y1="${m.z1}" x2="${m.x2}" y2="${m.z2}" stroke-width="${Math.max(w.ep, 12 * u)}"/>`;
      h += `<path class="re-wall ${sel ? 'sel' : ''}" data-re-mur="${m.id}" d="${wallPath(w)}" stroke-width="${w.ep}" style="--c:${esc(m.coul || '#a39d91')}"/>`;
      const mid = at(w, w.len / 2), off = 9 * u + w.ep / 2;
      h += `<text class="re-dim" x="${mid.x + (w.horiz ? 0 : off)}" y="${mid.z + (w.horiz ? -off : 0)}" font-size="${11 * u}" ${w.horiz ? '' : `transform="rotate(-90 ${mid.x + off} ${mid.z})"`}>${round(w.len)}</text>`;
    }
    // portes : automatiques (grises) puis ajoutées
    const doorShape = (w, d, cls, attrs = '') => {
      const c = at(w, d.pos), t = w.ep + 1.2, len = d.l;
      const [rw, rh] = w.horiz ? [len, t] : [t, len];
      return `<rect class="${cls}" ${attrs} x="${c.x - rw / 2}" y="${c.z - rh / 2}" width="${rw}" height="${rh}" rx="${0.3}"/>`;
    };
    for(const d of autoDoors()) h += doorShape(wallOf(d.ref), d, 're-door auto') + `<title>Porte de la carte (couloir)</title>`;
    for(const d of a.portes){
      const w = wallOf(d.mur); if(!w) continue;
      const sel = S.sel?.kind === 'porte' && S.sel.id === d.id, c = at(w, d.pos);
      h += doorShape(w, d, `re-door ${sel ? 'sel' : ''}`, `data-re-porte="${d.id}"`);
      h += `<text class="re-label" x="${c.x}" y="${c.z + (w.horiz ? -(w.ep / 2 + 3 * u + 4 * u) : 0)}" dx="${w.horiz ? 0 : (w.ep / 2 + 8 * u)}" font-size="${10 * u}" text-anchor="${w.horiz ? 'middle' : 'start'}">${esc(d.id)} · ${d.l}</text>`;
    }
    // poignées de la cloison sélectionnée
    if(S.sel?.kind === 'mur'){
      const m = a.murs.find(w => w.id === S.sel.id);
      if(m) for(const n of [1, 2]) h += `<circle class="re-end" data-re-end="${m.id}:${n}" cx="${m['x' + n]}" cy="${m['z' + n]}" r="${6 * u}"/>`;
    }
    // aperçus
    const d = S.drag;
    if(d?.type === 'newwall'){
      h += `<line class="re-preview" x1="${d.s.x}" y1="${d.s.z}" x2="${d.e.x}" y2="${d.e.z}" stroke-width="1"/>`;
      const len = round(Math.hypot(d.e.x - d.s.x, d.e.z - d.s.z));
      h += `<text class="re-dim on" x="${(d.s.x + d.e.x) / 2}" y="${(d.s.z + d.e.z) / 2 - 8 * u}" font-size="${12 * u}">${len}</text>`;
    }
    if(S.tool === 'porte' && S.hover) h += doorShape(S.hover.w, S.hover, `re-door ghost ${S.hover.err ? 'bad' : ''}`);
    // cotes de la salle
    h += `<text class="re-dim big" x="${r.w / 2}" y="${-OUTER_EP - 8 * u}" font-size="${12 * u}">${r.w} studs</text>`;
    h += `<text class="re-dim big" x="${-OUTER_EP - 8 * u}" y="${r.h / 2}" font-size="${12 * u}" transform="rotate(-90 ${-OUTER_EP - 8 * u} ${r.h / 2})">${r.h} studs</text>`;
    h += `<text class="re-compass" x="${r.w / 2}" y="${r.h + OUTER_EP + 16 * u}" font-size="${10 * u}">↑ nord en haut</text>`;
    svg.innerHTML = h;
    svg.dataset.tool = S.tool;

    S.root.querySelector('.re-title').innerHTML = `<b>${esc(r.code || r.id)}</b> ${esc(r.name.replace(/\n/g, ' '))} <span>${S.floor.level === 'mtf' ? 'Complexe MTF' : 'Niveau ' + S.floor.level} · ${r.w} × ${r.h} × ${height()} studs</span>`;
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
    // appelé à chaque nouveau rendu de la carte (annulation, changement reçu d'un autre éditeur…)
    changed(){
      if(!S.open) return;
      if(S.sel && !(S.sel.kind === 'mur' ? am().murs : am().portes).some(o => o.id === S.sel.id)) S.sel = null;
      render();
    },
  };
})();
