// Éditeur de carte (mode « Édition »), disponible quand la carte est servie par le MapManager
// et que l'utilisateur a le droit d'éditer (rôle builder ou admin dans le portail).
//
// Principe : on modifie directement les objets en mémoire (FLOORS, MTF_FLOOR) et on redessine.
// À l'enregistrement, seuls les objets touchés sont réécrits dans le texte de data/*.js
// (editor/literal.js), puis le MapManager valide et crée une nouvelle version.
(function(){
  'use strict';
  const area = document.getElementById('canvas-area');
  if(!area || typeof FoxLiteral === 'undefined') return;
  const L = FoxLiteral;

  const FILES = {principal: 'principal.js', mtf: 'mtf.js'};
  const Ed = {
    on: false, user: null, base: null, src: null,
    meta: new Map(),        // objet → {file, floor, arr, idx} (idx = position dans le texte chargé)
    touched: new Set(), added: new Set(), removed: new Set(),
    history: [], grid: 5, issues: null, errIds: new Set(),
    drag: null, blockClick: false,
    mode: 'rooms', drawing: null, hover: null,   // mode : 'rooms' (salles & portes) | 'corr' (couloirs)
  };
  window.FoxEditor = Ed;

  const $ = (sel, el = document) => el.querySelector(sel);
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const snap = v => Math.round(v / Ed.grid) * Ed.grid;
  const floorOf = lvl => ALL_FLOORS.find(f => String(f.level) === String(lvl));
  const fileOfFloor = f => f === MTF_FLOOR ? FILES.mtf : FILES.principal;
  const isChanged = o => JSON.stringify(o) !== Ed.meta.get(o)?.orig;
  const changedTouched = () => [...Ed.touched].filter(isChanged);
  const changes = () => changedTouched().length + Ed.added.size + Ed.removed.size;

  // ---------------------------------------------------------------- Démarrage
  fetch('api/me').then(r => r.ok ? r.json() : null).then(me => {
    if(!me) return;
    Ed.me = me; Ed.user = me.user;
    if(me.preview) return mountPreviewBanner(me);
    if(me.canEdit) mountToolbar();
  }).catch(() => {});

  async function loadSources(){
    const r = await fetch('api/map', {cache: 'no-store'});
    if(!r.ok) throw new Error('impossible de charger la carte');
    const {version, files} = await r.json();
    Ed.base = version; Ed.src = files;
    buildMeta();
  }

  // Associe chaque salle / porte en mémoire à sa position dans le texte source.
  function buildMeta(){
    Ed.meta.clear();
    const pairs = [
      [FILES.principal, L.locate(Ed.src[FILES.principal], 'FLOORS').items, FLOORS],
      [FILES.mtf, [L.locate(Ed.src[FILES.mtf], 'MTF_FLOOR')], [MTF_FLOOR]],
    ];
    for(const [file, nodes, floors] of pairs){
      if(nodes.length !== floors.length) throw new Error('carte modifiée depuis le chargement de la page');
      floors.forEach((fl, i) => {
        for(const arr of ['rooms', 'doors', 'corridors']){
          const node = L.prop(nodes[i], arr);
          const list = fl[arr] || [];
          if((node?.items.length || 0) !== list.length) throw new Error('carte modifiée depuis le chargement de la page');
          list.forEach((obj, idx) => Ed.meta.set(obj, {file, floor: fl, floorIdx: i, arr, idx, orig: JSON.stringify(obj)}));
        }
      });
    }
  }

  // ---------------------------------------------------------------- Barre d'outils
  function mountToolbar(){
    const bar = document.createElement('div');
    bar.className = 'ed-bar';
    bar.innerHTML = `
      <button class="ed-btn ed-primary" data-ed="toggle">✎ Éditer la carte</button>
      <button class="ed-btn" data-ed="history" title="Versions enregistrées de la carte">🕘 Historique</button>
      <span class="ed-only">
        <span class="ed-modes" role="group" aria-label="Que modifier">
          <button class="ed-btn active" data-ed="mode-rooms">Salles &amp; portes</button>
          <button class="ed-btn" data-ed="mode-corr">Couloirs</button>
        </span>
        <button class="ed-btn ed-corr-only" data-ed="new-corr" title="Cliquer les points du tracé, double-clic ou Entrée pour finir">+ Couloir</button>
        <button class="ed-btn" data-ed="undo" title="Annuler (Ctrl+Z)">↶</button>
        <label class="ed-grid" title="Aimantation">Grille
          <select data-ed="grid"><option>1</option><option selected>5</option><option>10</option><option>20</option></select>
        </label>
        <button class="ed-btn" data-ed="check">Vérifier</button>
        <button class="ed-btn ed-primary" data-ed="save" disabled>Enregistrer</button>
      </span>
      <span class="ed-status" aria-live="polite"></span>
      <form class="ed-save" hidden>
        <input name="msg" maxlength="200" placeholder="Décris ta modification (ex. : agrandit CDC-VIE)" required>
        <button class="ed-btn ed-primary" type="submit">Confirmer</button>
        <button class="ed-btn" type="button" data-ed="cancel-save">Annuler</button>
      </form>`;
    document.body.append(bar);
    Ed.bar = bar;

    bar.addEventListener('click', e => {
      const b = e.target.closest('[data-ed]'); if(!b) return;
      const act = b.dataset.ed;
      if(act === 'toggle') toggle();
      else if(act === 'undo') undo();
      else if(act === 'history') toggleHistory();
      else if(act === 'mode-rooms' || act === 'mode-corr') setMode(act === 'mode-corr' ? 'corr' : 'rooms');
      else if(act === 'new-corr') startDrawing();
      else if(act === 'check') check();
      else if(act === 'save'){ $('.ed-save', bar).hidden = false; $('.ed-save input', bar).focus(); }
      else if(act === 'cancel-save') $('.ed-save', bar).hidden = true;
    });
    $('[data-ed="grid"]', bar).addEventListener('change', e => { Ed.grid = +e.target.value; });
    $('.ed-save', bar).addEventListener('submit', e => { e.preventDefault(); save(e.target.msg.value); });
  }

  function status(text, kind = ''){
    const s = $('.ed-status', Ed.bar);
    s.textContent = text; s.dataset.kind = kind;
  }
  function refreshBar(){
    const n = changes();
    const save = $('[data-ed="save"]', Ed.bar);
    save.disabled = n === 0;
    save.textContent = n ? `Enregistrer (${n})` : 'Enregistrer';
    $('[data-ed="undo"]', Ed.bar).disabled = !Ed.history.length;
  }

  async function toggle(){
    if(Ed.on){
      if(changes() && !confirmLeave()) return;
      Ed.on = false;
      document.body.classList.remove('ed-on');
      $('[data-ed="toggle"]', Ed.bar).textContent = '✎ Éditer la carte';
      status('');
      if(changes()) location.reload();   // abandon des modifications : on repart des données serveur
      else rerender();
      return;
    }
    try { status('Chargement…'); await loadSources(); }
    catch(e){ status(`${e.message} — recharge la page.`, 'err'); return; }
    Ed.on = true;
    document.body.classList.add('ed-on');
    $('[data-ed="toggle"]', Ed.bar).textContent = 'Quitter l’édition';
    status(`Version ${Ed.base} · glisse une salle ou une porte pour la déplacer, coins pour redimensionner.`);
    refreshBar();
    rerender();
  }
  // Pas de boîte de dialogue du navigateur : on demande une seconde confirmation dans la barre.
  function confirmLeave(){
    if(Ed.leaveArmed){ Ed.leaveArmed = false; return true; }
    Ed.leaveArmed = true;
    status(`${changes()} modification(s) non enregistrée(s) : clique encore pour tout abandonner.`, 'warn');
    setTimeout(() => { Ed.leaveArmed = false; }, 4000);
    return false;
  }
  window.addEventListener('beforeunload', e => { if(Ed.on && changes()){ e.preventDefault(); e.returnValue = ''; } });

  // ---------------------------------------------------------------- Rendu
  const baseRender = window.renderAll;
  const baseSelect = window.selectItem;
  let frame = 0;
  function rerender(){
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => { roomDoorsCache.clear(); window.renderAll(); });
  }
  window.renderAll = function(){ baseRender(); if(Ed.on) decorate(); };
  window.selectItem = function(id, kind){ baseSelect(id, kind); if(Ed.on){ showForm(); rerender(); } };

  // Poignées de redimensionnement + salles en erreur.
  function decorate(){
    for(const id of Ed.errIds)
      area.querySelectorAll(`[data-room="${CSS.escape(id)}"]`).forEach(g => g.classList.add('ed-err'));
    if(Ed.mode === 'corr') return decorateCorridors();
    const sel = selected();
    if(!sel || sel.kind !== 'room') return;
    const svg = document.getElementById(`svg-${sel.floor.level}`);
    if(!svg) return;
    const r = sel.obj, s = 7 / (zoomState[sel.floor.level]?.s || 1);
    const corners = {nw: [r.x, r.y], ne: [r.x + r.w, r.y], sw: [r.x, r.y + r.h], se: [r.x + r.w, r.y + r.h]};
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', 'ed-handles');
    g.innerHTML = `<rect class="ed-outline" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}"/>` +
      Object.entries(corners).map(([k, [x, y]]) =>
        `<rect class="ed-handle" data-ed-handle="${k}" x="${x - s/2}" y="${y - s/2}" width="${s}" height="${s}"/>`).join('');
    svg.append(g);
  }

  // ---------------------------------------------------------------- Sélection
  function selected(){
    const id = selectedRoomId;
    if(!id) return null;
    if(id.startsWith('corr:')){
      const [, lvl, idx] = id.split(':');
      const floor = floorOf(lvl), obj = floor?.corridors?.[+idx];
      return obj ? {kind: 'corr', floor, obj} : null;
    }
    if(id.startsWith('door:')){
      const [, lvl, idx] = id.split(':');
      const floor = floorOf(lvl), obj = floor?.doors?.[+idx];
      return obj ? {kind: 'door', floor, obj} : null;
    }
    for(const floor of ALL_FLOORS){
      const obj = floor.rooms.find(r => r.id === id);
      if(obj) return {kind: 'room', floor, obj};
    }
    return null;
  }

  // ---------------------------------------------------------------- Modifications + annulation
  const snapshot = o => JSON.parse(JSON.stringify(o));
  function remember(obj){ Ed.history.push({type: 'edit', obj, before: snapshot(obj)}); if(Ed.history.length > 200) Ed.history.shift(); }
  function touch(obj){ if(!Ed.added.has(obj)) Ed.touched.add(obj); refreshBar(); }

  function undo(){
    const h = Ed.history.pop();
    if(!h) return;
    if(h.type === 'edit'){
      for(const k of Object.keys(h.obj)) if(!(k in h.before)) delete h.obj[k];
      Object.assign(h.obj, h.before);
    } else if(h.type === 'add'){
      const list = h.floor[h.arr]; list.splice(list.indexOf(h.obj), 1);
      Ed.added.delete(h.obj);
      if(selectedRoomId === idOf(h.floor, h.arr, h.obj)) selectedRoomId = null;
    } else if(h.type === 'remove'){
      h.floor[h.arr].splice(h.index, 0, h.obj);
      Ed.removed.delete(h.obj);
    }
    refreshBar(); rerender(); showForm();
  }
  document.addEventListener('keydown', e => {
    if(!Ed.on) return;
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName);
    if((e.ctrlKey || e.metaKey) && e.key === 'z' && !typing){ e.preventDefault(); undo(); }
    if(Ed.drawing && e.key === 'Escape'){ e.preventDefault(); e.stopImmediatePropagation(); cancelDrawing(); return; }
    if(Ed.drawing && e.key === 'Enter'){ e.preventDefault(); finishDrawing(); return; }
    if(!typing && (e.key === 'Delete') && selected()){ e.preventDefault(); removeSelected(); }
    const arrows = {ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1]};
    if(!typing && arrows[e.key] && selected()){
      e.preventDefault();
      const {obj} = selected(), [dx, dy] = arrows[e.key], step = e.shiftKey ? Ed.grid * 4 : Ed.grid;
      remember(obj);
      if(selected().kind === 'corr') obj.d = pathText(parsePath(obj.d).map(sub => sub.map(p => ({x: p.x + dx * step, y: p.y + dy * step}))));
      else { obj.x += dx * step; obj.y += dy * step; }
      touch(obj); rerender(); syncForm();
    }
  });

  const ARR = {room: 'rooms', door: 'doors', corr: 'corridors'};
  function idOf(floor, arr, obj){
    if(arr === 'corridors') return `corr:${floor.level}:${floor.corridors.indexOf(obj)}`;
    return arr === 'doors' ? `door:${floor.level}:${floor.doors.indexOf(obj)}` : obj.id;
  }
  function select(id, kind){ if(kind === 'corr') selectCorr(id); else selectItem(id, kind); }

  function duplicateSelected(){
    const sel = selected(); if(!sel) return;
    const copy = snapshot(sel.obj);
    if(sel.kind === 'corr') copy.d = pathText(parsePath(copy.d).map(sub => sub.map(p => ({x: p.x + 20, y: p.y + 20}))));
    else { copy.x += 20; copy.y += 20; }
    const arr = ARR[sel.kind];
    if(arr === 'rooms'){
      const ids = new Set(ALL_FLOORS.flatMap(f => f.rooms.map(r => r.id)));
      let n = 2; while(ids.has(`${sel.obj.id}-${n}`)) n++;
      copy.id = `${sel.obj.id}-${n}`;
      if(copy.code) copy.code = `${copy.code}-${n}`;
    }
    (sel.floor[arr] ||= []).push(copy);
    Ed.meta.set(copy, {file: fileOfFloor(sel.floor), floor: sel.floor, arr, added: true});
    Ed.added.add(copy);
    Ed.history.push({type: 'add', obj: copy, floor: sel.floor, arr});
    refreshBar();
    select(idOf(sel.floor, arr, copy), sel.kind);
    rerender();
  }

  function removeSelected(){
    const sel = selected(); if(!sel) return;
    const arr = ARR[sel.kind];
    const list = sel.floor[arr], index = list.indexOf(sel.obj);
    list.splice(index, 1);
    if(Ed.added.has(sel.obj)) Ed.added.delete(sel.obj);
    else { Ed.removed.add(sel.obj); Ed.touched.delete(sel.obj); }
    Ed.history.push({type: 'remove', obj: sel.obj, floor: sel.floor, arr, index});
    selectedRoomId = null;
    $('#inspector .ed-form')?.remove();
    refreshBar(); rerender();
  }

  // ---------------------------------------------------------------- Glisser / redimensionner
  function svgPoint(svg, e){
    const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
    return p.matrixTransform(svg.getScreenCTM().inverse());
  }

  area.addEventListener('pointerdown', e => {
    if(!Ed.on || e.button !== 0) return;
    const svg = e.target.closest('svg.blueprint'); if(!svg) return;
    if(Ed.mode === 'corr') return corrPointerDown(e, svg);
    const handle = e.target.closest('[data-ed-handle]');
    const roomG = e.target.closest('.room-group'), doorG = e.target.closest('.door-group');
    let sel;
    if(handle) sel = selected();
    else if(doorG){ selectItem(doorG.dataset.door, 'door'); sel = selected(); }
    else if(roomG){ selectItem(roomG.dataset.room, 'room'); sel = selected(); }
    if(!sel) return;
    e.stopPropagation();                       // pas de déplacement du plan
    const p = svgPoint(svg, e);
    Ed.drag = {svgId: svg.id, obj: sel.obj, mode: handle ? handle.dataset.edHandle : 'move',
      start: p, orig: {x: sel.obj.x, y: sel.obj.y, w: sel.obj.w, h: sel.obj.h}, moved: false};
  }, true);

  window.addEventListener('pointermove', e => {
    if(Ed.drawing){ drawingHover(e); }
    const d = Ed.drag; if(!d) return;
    const svg = document.getElementById(d.svgId); if(!svg) return;
    if(d.type === 'corr') return corrDragMove(d, svgPoint(svg, e));
    const p = svgPoint(svg, e), dx = p.x - d.start.x, dy = p.y - d.start.y;
    if(!d.moved){ if(Math.hypot(dx, dy) < 3) return; d.moved = true; remember(d.obj); }
    const o = d.orig, r = d.obj, MIN = 10;
    if(d.mode === 'move'){ r.x = snap(o.x + dx); r.y = snap(o.y + dy); }
    else {
      if(d.mode.includes('w')){ const x = Math.min(snap(o.x + dx), o.x + o.w - MIN); r.w = o.x + o.w - x; r.x = x; }
      if(d.mode.includes('e')) r.w = Math.max(MIN, snap(o.x + o.w + dx) - o.x);
      if(d.mode.includes('n')){ const y = Math.min(snap(o.y + dy), o.y + o.h - MIN); r.h = o.y + o.h - y; r.y = y; }
      if(d.mode.includes('s')) r.h = Math.max(MIN, snap(o.y + o.h + dy) - o.y);
      syncDim(r);
    }
    touch(r); rerender(); syncForm();
  });
  window.addEventListener('pointerup', () => {
    if(Ed.drag?.type === 'corr' && Ed.drag.moved) corrDragEnd(Ed.drag);
    if(Ed.drag?.moved){ Ed.blockClick = true; setTimeout(() => { Ed.blockClick = false; }, 0); }
    Ed.drag = null;
  });
  area.addEventListener('click', e => { if(Ed.blockClick){ e.stopPropagation(); Ed.blockClick = false; } }, true);

  // « dim » (ex. '325 × 170 × 20') suit la largeur et la profondeur ; la hauteur est gardée.
  function syncDim(r){
    if(typeof r.dim !== 'string') return;
    const m = /^\s*[\d.]+\s*×\s*[\d.]+(.*)$/.exec(r.dim);
    if(m) r.dim = `${r.w} × ${r.h}${m[1]}`;
  }

  // ---------------------------------------------------------------- Couloirs
  // Un couloir = {d, w, kind} ; d est un tracé SVG fait de tronçons (M …) de segments H / V / L.
  function parsePath(d){
    const tok = String(d).match(/[A-Za-z]|-?[\d.]+/g) || [];
    const subs = []; let cur = null, x = 0, y = 0, i = 0;
    while(i < tok.length){
      const c = tok[i++];
      if(c === 'M'){ x = +tok[i++]; y = +tok[i++]; cur = [{x, y}]; subs.push(cur); }
      else if(!cur) return [];
      else if(c === 'H'){ x = +tok[i++]; cur.push({x, y}); }
      else if(c === 'V'){ y = +tok[i++]; cur.push({x, y}); }
      else if(c === 'L'){ x = +tok[i++]; y = +tok[i++]; cur.push({x, y}); }
      else return [];
      if(!Number.isFinite(x) || !Number.isFinite(y)) return [];
    }
    return subs;
  }
  function pathText(subs){
    return subs.filter(sub => sub.length >= 2).map(sub => {
      let t = `M ${sub[0].x} ${sub[0].y}`;
      for(let k = 1; k < sub.length; k++){
        const a = sub[k-1], b = sub[k];
        t += a.y === b.y ? ` H ${b.x}` : a.x === b.x ? ` V ${b.y}` : ` L ${b.x} ${b.y}`;
      }
      return t;
    }).join(' ');
  }
  // Retire les points en double et les points au milieu d'une ligne droite (sans demi-tour).
  function simplify(sub){
    const out = [];
    for(const p of sub){ const l = out[out.length - 1]; if(!l || l.x !== p.x || l.y !== p.y) out.push({x: p.x, y: p.y}); }
    for(let k = out.length - 2; k >= 1; k--){
      const a = out[k-1], b = out[k], c = out[k+1];
      if((a.x === b.x && b.x === c.x && (b.y - a.y) * (c.y - b.y) > 0) || (a.y === b.y && b.y === c.y && (b.x - a.x) * (c.x - b.x) > 0)) out.splice(k, 1);
    }
    return out;
  }
  const cleanSubs = subs => subs.map(simplify).filter(sub => sub.length >= 2);

  // Aimante une coordonnée libre sur l'axe d'un couloir proche (jonctions propres).
  function snapToCorridors(floor, pt, axes, skip){
    let best = {x: 11, y: 11};
    for(const c of floor.corridors || []){
      if(c === skip) continue;
      for(const sub of parsePath(c.d)) for(let k = 1; k < sub.length; k++){
        const a = sub[k-1], b = sub[k];
        if(axes.y && a.y === b.y && pt.x >= Math.min(a.x, b.x) - 12 && pt.x <= Math.max(a.x, b.x) + 12){
          const dd = Math.abs(pt.y - a.y); if(dd < best.y){ best.y = dd; pt.y = a.y; }
        }
        if(axes.x && a.x === b.x && pt.y >= Math.min(a.y, b.y) - 12 && pt.y <= Math.max(a.y, b.y) + 12){
          const dd = Math.abs(pt.x - a.x); if(dd < best.x){ best.x = dd; pt.x = a.x; }
        }
      }
    }
    return pt;
  }

  function setMode(m){
    if(m === Ed.mode) return;
    cancelDrawing();
    Ed.mode = m;
    document.body.classList.toggle('ed-corr', m === 'corr');
    Ed.bar.querySelectorAll('[data-ed^="mode-"]').forEach(b => b.classList.toggle('active', b.dataset.ed === `mode-${m}`));
    selectedRoomId = null;
    document.querySelectorAll('.ed-form').forEach(f => f.remove());
    status(m === 'corr'
      ? 'Couloirs : clique un couloir pour le modifier, ou « + Couloir » pour en tracer un.'
      : 'Salles & portes : glisse pour déplacer, coins pour redimensionner.');
    rerender();
  }

  function selectCorr(id){
    selectedRoomId = id;
    const sel = selected(), insp = document.getElementById('inspector');
    if(sel && insp){
      const kind = {road: 'Route', tunnel: 'Tunnel'}[sel.obj.kind] || 'Couloir piéton';
      insp.innerHTML = `<h3>${kind}</h3><p class="ed-hint">Niveau ${esc(sel.floor.level)} · ${esc(sel.obj.w)} studs de large</p>`;
    }
    showForm(); rerender();
  }

  // Modification d'un couloir en une fois (avec annulation) : fn reçoit les tronçons.
  function editCorr(obj, fn){
    remember(obj);
    const subs = parsePath(obj.d); fn(subs);
    const clean = cleanSubs(subs);
    if(!clean.length){ Ed.history.pop(); status('Le couloir doit garder au moins un segment : utilise « Supprimer ».', 'err'); return; }
    obj.d = pathText(clean); touch(obj); rerender(); showForm();
  }

  function corrPointerDown(e, svg){
    const floor = floorOf(svg.id.slice(4)), p = svgPoint(svg, e), t = e.target;
    if(Ed.drawing){
      e.stopPropagation();
      if(Ed.drawing.floor && Ed.drawing.floor !== floor){ status('Termine d’abord le couloir sur son niveau (Entrée) ou annule (Échap).', 'warn'); return; }
      Ed.drawing.floor = floor;
      addDrawPoint(p, t);
      return;
    }
    const sel = selected();
    if(sel?.kind === 'corr' && sel.floor === floor){
      const end = t.closest('[data-ed-end]'), seg = t.closest('[data-ed-seg]'), mid = t.closest('[data-ed-mid]'), pt = t.closest('[data-ed-pt]');
      const ids = el => el.getAttribute(el.hasAttribute('data-ed-end') ? 'data-ed-end' : el.hasAttribute('data-ed-pt') ? 'data-ed-pt' : el.hasAttribute('data-ed-seg') ? 'data-ed-seg' : 'data-ed-mid').split(':').map(Number);
      if((pt || end) && e.altKey){ e.stopPropagation(); const [si, pi] = ids(pt || end); editCorr(sel.obj, subs => subs[si].splice(pi, 1)); return; }
      if(seg && e.shiftKey){ e.stopPropagation(); const [si, k] = ids(seg); editCorr(sel.obj, subs => { const sub = subs[si]; subs.splice(si, 1, sub.slice(0, k + 1), sub.slice(k + 1)); }); return; }
      if(mid){
        e.stopPropagation(); const [si, k] = ids(mid);
        // pas de nettoyage ici : le point ajouté est sur une ligne droite, il serait aussitôt retiré
        remember(sel.obj);
        const subs = parsePath(sel.obj.d), a = subs[si][k], b = subs[si][k+1];
        subs[si].splice(k + 1, 0, {x: snap((a.x + b.x) / 2), y: snap((a.y + b.y) / 2)});
        sel.obj.d = pathText(subs); touch(sel.obj); rerender(); showForm();
        status('Point ajouté : glisse une des deux moitiés du segment pour faire un décalage.', 'ok');
        return;
      }
      if(end || seg){
        e.stopPropagation();
        const subs = parsePath(sel.obj.d);
        if(end){
          const [si, pi] = ids(end), sub = subs[si], n = pi === 0 ? 1 : pi - 1;
          Ed.drag = {type: 'corr', kind: 'end', svgId: svg.id, obj: sel.obj, floor, si, pi, subs, start: p, moved: false,
            horiz: sub[pi].y === sub[n].y && sub[pi].x !== sub[n].x, vert: sub[pi].x === sub[n].x && sub[pi].y !== sub[n].y};
        } else {
          let [si, k] = ids(seg); const sub = subs[si], a = sub[k], b = sub[k+1];
          const horiz = a.y === b.y && a.x !== b.x, vert = a.x === b.x && a.y !== b.y;
          if(horiz || vert){
            const par = (u, v) => horiz ? u.y === v.y : u.x === v.x;
            // segments voisins dans le même axe : on ajoute un coude pour qu'ils restent droits
            if(k + 2 < sub.length && par(b, sub[k+2])) sub.splice(k + 2, 0, {...b});
            if(k > 0 && par(sub[k-1], a)){ sub.splice(k, 0, {...a}); k++; }
          }
          Ed.drag = {type: 'corr', kind: 'seg', svgId: svg.id, obj: sel.obj, floor, si, k, subs, horiz, vert, start: p, moved: false};
        }
        return;
      }
    }
    const hit = t.closest('[data-ed-corr]');
    if(hit){ e.stopPropagation(); selectCorr(hit.getAttribute('data-ed-corr')); }
    // sinon : clic dans le vide, le plan se déplace normalement
  }

  function corrDragMove(d, p){
    const dx = p.x - d.start.x, dy = p.y - d.start.y;
    if(!d.moved){ if(Math.hypot(dx, dy) < 3) return; d.moved = true; remember(d.obj); }
    const subs = JSON.parse(JSON.stringify(d.subs)), sub = subs[d.si], orig = d.subs[d.si];
    if(d.kind === 'seg'){
      for(const i of [d.k, d.k + 1]){
        if(!d.vert) sub[i].y = snap(orig[i].y + dy);
        if(!d.horiz) sub[i].x = snap(orig[i].x + dx);
      }
    } else {
      const pt = sub[d.pi];
      if(!d.vert) pt.x = snap(orig[d.pi].x + dx);
      if(!d.horiz) pt.y = snap(orig[d.pi].y + dy);
      snapToCorridors(d.floor, pt, {x: !d.vert, y: !d.horiz}, d.obj);
    }
    d.obj.d = pathText(subs);
    touch(d.obj); rerender(); syncForm();
  }
  function corrDragEnd(d){
    const clean = cleanSubs(parsePath(d.obj.d));
    if(clean.length) d.obj.d = pathText(clean);
    touch(d.obj); rerender(); showForm();
  }

  // Tracé d'un nouveau couloir (ou prolongement depuis une extrémité du couloir sélectionné).
  function startDrawing(){
    if(Ed.mode !== 'corr') setMode('corr');
    const sel = selected();
    const floor = sel?.kind === 'corr' ? sel.floor : (activeView !== 'all' ? floorOf(activeView) : null);
    Ed.drawing = {floor, pts: [], extend: null};
    document.body.classList.add('ed-drawing');
    status('Clique le départ puis chaque coude (angles droits automatiques). Double-clic ou Entrée : terminer · Échap : annuler.'
      + (sel?.kind === 'corr' ? ' Commence sur une extrémité ronde pour prolonger ce couloir.' : ''));
    rerender();
  }
  function cancelDrawing(){
    if(!Ed.drawing) return;
    Ed.drawing = null; Ed.hover = null;
    document.body.classList.remove('ed-drawing');
    rerender();
  }
  function nextPoint(p){
    const dr = Ed.drawing, pts = dr.pts;
    if(!pts.length) return snapToCorridors(dr.floor, {x: snap(p.x), y: snap(p.y)}, {x: true, y: true});
    const l = pts[pts.length - 1];
    return Math.abs(p.x - l.x) >= Math.abs(p.y - l.y)
      ? snapToCorridors(dr.floor, {x: snap(p.x), y: l.y}, {x: true, y: false})
      : snapToCorridors(dr.floor, {x: l.x, y: snap(p.y)}, {x: false, y: true});
  }
  function addDrawPoint(p, target){
    const dr = Ed.drawing, sel = selected();
    const end = target.closest?.('[data-ed-end]');
    if(!dr.pts.length && end && sel?.kind === 'corr'){
      const [si, pi] = end.getAttribute('data-ed-end').split(':').map(Number);
      const pt = parsePath(sel.obj.d)[si][pi];
      dr.extend = {obj: sel.obj, si, pi};
      dr.pts.push({x: pt.x, y: pt.y});
    } else dr.pts.push(nextPoint(p));
    rerender();
  }
  function drawingHover(e){
    const dr = Ed.drawing; if(!dr?.floor || !dr.pts.length) return;
    const svg = document.getElementById(`svg-${dr.floor.level}`); if(!svg) return;
    Ed.hover = nextPoint(svgPoint(svg, e));
    document.getElementById(`ed-preview-${dr.floor.level}`)?.setAttribute('d', pathText([[...dr.pts, Ed.hover]]));
  }
  function finishDrawing(){
    const dr = Ed.drawing; if(!dr) return;
    const pts = simplify(dr.pts);
    Ed.drawing = null; Ed.hover = null; document.body.classList.remove('ed-drawing');
    if(pts.length < 2){ status('Couloir annulé : il faut au moins deux points.', 'warn'); rerender(); return; }
    if(dr.extend){
      const {obj, si, pi} = dr.extend;
      editCorr(obj, subs => { const add = pts.slice(1); if(pi === 0) subs[si].unshift(...add.reverse()); else subs[si].push(...add); });
      status('Couloir prolongé.', 'ok');
      return;
    }
    const obj = {d: pathText([pts]), w: 24};
    (dr.floor.corridors ||= []).push(obj);
    Ed.meta.set(obj, {file: fileOfFloor(dr.floor), floor: dr.floor, arr: 'corridors', added: true});
    Ed.added.add(obj);
    Ed.history.push({type: 'add', obj, floor: dr.floor, arr: 'corridors'});
    refreshBar();
    selectCorr(idOf(dr.floor, 'corridors', obj));
    status('Couloir créé (24 studs). Ajuste sa largeur et son type dans l’inspecteur.', 'ok');
  }
  area.addEventListener('dblclick', e => {
    if(!Ed.on || Ed.mode !== 'corr') return;
    e.stopPropagation();                         // pas de retour au zoom 100 %
    if(Ed.drawing) finishDrawing();
  }, true);

  function decorateCorridors(){
    const NS = 'http://www.w3.org/2000/svg', sel = selected();
    area.querySelectorAll('svg.blueprint[id^="svg-"]').forEach(svg => {
      const floor = floorOf(svg.id.slice(4)); if(!floor) return;
      const z = zoomState[floor.level]?.s || 1, hs = 5 / z;
      let h = '';
      (floor.corridors || []).forEach((c, i) => {
        h += `<path class="ed-corr-hit" data-ed-corr="corr:${floor.level}:${i}" d="${c.d}" stroke-width="${Math.max(c.w, 10)}"/>`;
      });
      if(sel?.kind === 'corr' && sel.floor === floor){
        const c = sel.obj, subs = parsePath(c.d);
        h += `<path class="ed-corr-sel" d="${c.d}" stroke-width="${c.w}"/>`;
        subs.forEach((sub, si) => {
          for(let k = 0; k < sub.length - 1; k++){
            const a = sub[k], b = sub[k+1], cur = a.y === b.y ? 'ns-resize' : a.x === b.x ? 'ew-resize' : 'move';
            h += `<line class="ed-seg" data-ed-seg="${si}:${k}" x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke-width="${Math.max(c.w, 10)}" style="cursor:${cur}"/>`;
          }
          for(let k = 0; k < sub.length - 1; k++){
            const a = sub[k], b = sub[k+1];
            if(Math.hypot(b.x - a.x, b.y - a.y) > 4 * hs) h += `<g class="ed-mid" data-ed-mid="${si}:${k}" transform="translate(${(a.x + b.x) / 2} ${(a.y + b.y) / 2}) scale(${1 / z})"><circle r="5"/><path d="M -3 0 H 3 M 0 -3 V 3"/></g>`;
          }
          sub.forEach((pt, pi) => {
            const isEnd = pi === 0 || pi === sub.length - 1;
            h += isEnd
              ? `<circle class="ed-end" data-ed-end="${si}:${pi}" cx="${pt.x}" cy="${pt.y}" r="${hs * 1.1}"/>`
              : `<rect class="ed-pt" data-ed-pt="${si}:${pi}" x="${pt.x - hs / 2}" y="${pt.y - hs / 2}" width="${hs}" height="${hs}"/>`;
          });
        });
      }
      const dr = Ed.drawing;
      if(dr && dr.floor === floor && dr.pts.length){
        const pts = Ed.hover ? [...dr.pts, Ed.hover] : dr.pts;
        h += `<path class="ed-preview" id="ed-preview-${floor.level}" d="${pathText([pts])}" stroke-width="24"/>`
          + dr.pts.map(p => `<circle class="ed-end" cx="${p.x}" cy="${p.y}" r="${hs}"/>`).join('');
      }
      const g = document.createElementNS(NS, 'g');
      g.setAttribute('class', 'ed-corr-layer');
      g.innerHTML = h;
      svg.append(g);
    });
  }

  // ---------------------------------------------------------------- Historique des versions
  // Les pages d'aperçu sont servies sous …/v/<id>/<page> ; BASE = dossier de la carte sans ce préfixe.
  const PAGE = location.pathname.split('/').pop() || 'plan-site-scp-foxtrot.html';
  const BASE = location.pathname.replace(/[^/]*$/, '').replace(/v\/\d+\/$/, '');
  const previewUrl = id => `${BASE}v/${id}/${PAGE}`;
  const latestUrl = () => `${BASE}${PAGE}`;
  const rtf = new Intl.RelativeTimeFormat('fr', {numeric: 'auto'});
  function ago(t){
    const s = (t - Date.now()) / 1000, units = [['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]];
    for(const [u, n] of units) if(Math.abs(s) >= n) return rtf.format(Math.round(s / n), u);
    return 'à l’instant';
  }
  const fullDate = t => new Date(t).toLocaleString('fr-FR', {dateStyle: 'medium', timeStyle: 'short'});

  async function toggleHistory(){
    let box = document.querySelector('.ed-history');
    if(box){ box.remove(); return; }
    box = document.createElement('aside');
    box.className = 'ed-history';
    box.innerHTML = `<header><strong>Historique de la carte</strong><button class="ed-x" data-ed-hclose title="Fermer">✕</button></header><div class="ed-hlist"><p class="ed-hint">Chargement…</p></div>`;
    document.body.append(box);
    const r = await fetch(`${BASE}api/versions`, {cache: 'no-store'});
    const list = r.ok ? await r.json() : [];
    const latest = list[0]?.id;
    box.querySelector('.ed-hlist').innerHTML = list.map(v => {
      const c = v.changes;
      const what = !c ? 'Version de départ'
        : [c.added || c.removed ? `<span class="ed-plus">+${c.added}</span> <span class="ed-minus">−${c.removed}</span> lignes` : 'aucun changement',
           c.ids.length ? `<span class="ed-ids">${c.ids.map(esc).join(', ')}${c.ids.length >= 15 ? '…' : ''}</span>` : '',
           c.corridors ? `${c.corridors} couloir(s)` : ''].filter(Boolean).join(' · ');
      return `<article class="ed-ver ${v.id === latest ? 'current' : ''}" data-ver="${v.id}">
        <div class="ed-ver-top"><b>v${v.id}</b>${v.id === latest ? '<span class="ed-tag">actuelle</span>' : ''}${v.restored_from ? `<span class="ed-tag alt">retour à v${v.restored_from}</span>` : ''}
          <time title="${esc(fullDate(v.at))}">${esc(ago(v.at))}</time></div>
        <div class="ed-ver-msg">${esc(v.message)}</div>
        <div class="ed-ver-meta">${esc(v.user_name || 'système')} · ${what}</div>
        ${v.id === latest ? '' : `<div class="ed-ver-act"><a class="ed-btn" href="${previewUrl(v.id)}">Aperçu</a>
          ${Ed.me?.canRestore ? `<button class="ed-btn ed-danger" data-ed-restore="${v.id}">Restaurer</button>` : ''}</div>`}
      </article>`;
    }).join('') || '<p class="ed-hint">Aucune version.</p>';
  }

  async function restore(id, btn){
    if(Ed.on && changes()){ status('Enregistre ou abandonne tes modifications avant de restaurer une version.', 'err'); return; }
    if(btn.dataset.armed !== '1'){
      btn.dataset.armed = '1'; btn.textContent = 'Confirmer ?';
      setTimeout(() => { btn.dataset.armed = ''; btn.textContent = 'Restaurer'; }, 4000);
      return;
    }
    btn.disabled = true; btn.textContent = '…';
    const r = await fetch(`${BASE}api/versions/${id}/restore`, {method: 'POST'});
    const data = await r.json().catch(() => ({}));
    if(!r.ok){ btn.disabled = false; btn.textContent = 'Restaurer'; alertBox(data.error || `Erreur ${r.status}`); return; }
    location.href = latestUrl();
  }
  function alertBox(msg){
    if(Ed.bar) status(msg, 'err');
    else document.querySelector('.ed-preview-bar .ed-status')?.replaceChildren(msg);
  }

  document.addEventListener('click', e => {
    if(e.target.closest?.('[data-ed-hclose]')) return document.querySelector('.ed-history')?.remove();
    const rb = e.target.closest?.('[data-ed-restore]');
    if(rb) restore(rb.dataset.edRestore, rb);
  });

  // Bandeau affiché sur une page d'aperçu (…/v/<id>/…) : lecture seule.
  function mountPreviewBanner(me){
    const v = me.preview;
    const bar = document.createElement('div');
    bar.className = 'ed-bar ed-preview-bar';
    bar.innerHTML = `<span class="ed-tag alt">Aperçu</span>
      <span><b>Version ${v.id}</b> · ${esc(fullDate(v.at))} · ${esc(v.user_name || 'système')} — « ${esc(v.message)} »</span>
      <a class="ed-btn" href="${latestUrl()}">Retour à la version actuelle (v${me.version})</a>
      ${me.canRestore && v.id !== me.version ? `<button class="ed-btn ed-danger" data-ed-restore="${v.id}">Restaurer cette version</button>` : ''}
      <button class="ed-btn" data-ed="history">🕘 Historique</button>
      <span class="ed-status"></span>`;
    document.body.append(bar);
    document.body.classList.add('ed-previewing');
    bar.addEventListener('click', e => { if(e.target.closest('[data-ed="history"]')) toggleHistory(); });
  }

  // ---------------------------------------------------------------- Formulaire de propriétés
  const SIDES = ['', 'nord', 'sud', 'est', 'ouest'];
  const POS = ['top', 'bottom', 'left', 'right'];

  function field(label, key, value, type = 'text', opts = null){
    if(opts) return `<label>${label}<select data-ed-field="${key}">${opts.map(o => `<option value="${esc(o)}" ${String(o) === String(value ?? '') ? 'selected' : ''}>${esc(o || '—')}</option>`).join('')}</select></label>`;
    if(type === 'checkbox') return `<label class="ed-check"><input type="checkbox" data-ed-field="${key}" ${value ? 'checked' : ''}> ${label}</label>`;
    if(type === 'textarea') return `<label class="ed-wide">${label}<textarea rows="2" data-ed-field="${key}">${esc(value)}</textarea></label>`;
    return `<label>${label}<input type="${type}" data-ed-field="${key}" value="${esc(value)}" ${type === 'number' ? 'step="1"' : ''}></label>`;
  }

  function showForm(){
    const insp = document.getElementById('inspector');
    if(!insp) return;
    insp.querySelector('.ed-form')?.remove();
    const sel = selected(); if(!sel) return;
    const o = sel.obj, isNew = Ed.added.has(o);
    const what = {room: 'la salle', door: 'la porte', corr: 'le couloir'}[sel.kind];
    let html = `<div class="ed-form" data-kind="${sel.kind}"><h4>✎ Modifier ${what}</h4><div class="ed-grid2">`;
    if(sel.kind === 'corr'){
      const subs = parsePath(o.d), segs = subs.reduce((n, sub) => n + sub.length - 1, 0);
      html += field('Largeur', 'w', o.w, 'number')
        + field('Type', 'kind', o.kind || '', null, ['', 'road', 'tunnel'])
        + field('Tracé (SVG : M, H, V, L)', 'd', o.d, 'textarea')
        + `<p class="ed-hint">${subs.length} tronçon(s), ${segs} segment(s). Glisse un segment pour le décaler, une extrémité pour l'allonger ;
           « + » au milieu d'un segment ajoute un coude ; Alt+clic sur un point le supprime ; Maj+clic sur un segment le retire.</p>`;
    } else if(sel.kind === 'room'){
      html += (isNew ? field('Identifiant', 'id', o.id) : `<label>Identifiant<input value="${esc(o.id)}" disabled></label>`)
        + field('Code', 'code', o.code)
        + field('Nom', 'name', o.name, 'textarea')
        + field('X', 'x', o.x, 'number') + field('Y', 'y', o.y, 'number')
        + field('Largeur', 'w', o.w, 'number') + field('Profondeur', 'h', o.h, 'number')
        + field('Catégorie', 'cat', o.cat, null, Object.keys(PALETTE))
        + field('Accès (clr)', 'clr', o.clr)
        + field('Porte forcée', 'porte', o.porte || '', null, SIDES)
        + field('Entrées max', 'entrees', o.entrees ?? '', 'number')
        + field('Dimensions', 'dim', o.dim)
        + field('Traversée par le couloir', 'passage', o.passage, 'checkbox');
    } else {
      html += field('Badge', 'badge', o.badge) + field('Accès (clr)', 'clr', o.clr)
        + field('Nom', 'name', o.name, 'textarea')
        + field('X', 'x', o.x, 'number') + field('Y', 'y', o.y, 'number')
        + field('Type', 'type', o.type, null, Object.keys(DOOR_TYPES))
        + field('Étiquette', 'pos', o.pos, null, POS)
        + field('Mur vertical', 'v', o.v, 'checkbox')
        + field('Note', 'note', o.note, 'textarea');
    }
    html += `</div><div class="ed-actions">
      <button class="ed-btn" data-ed-act="dup">Dupliquer</button>
      <button class="ed-btn ed-danger" data-ed-act="del">Supprimer</button></div></div>`;
    insp.insertAdjacentHTML('afterbegin', html);
    document.querySelector('.fs-inspector .fs-insp-close')?.insertAdjacentHTML('afterend', html);
  }

  // Met à jour les champs X/Y/L/P pendant un glisser, sans reconstruire le formulaire.
  function syncForm(){
    const sel = selected(); if(!sel) return;
    document.querySelectorAll('.ed-form [data-ed-field]').forEach(inp => {
      const k = inp.dataset.edField;
      if(['x', 'y', 'w', 'h', 'dim', 'd'].includes(k) && document.activeElement !== inp) inp.value = sel.obj[k] ?? '';
    });
  }

  // Délégation : marche aussi pour la copie du formulaire dans l'inspecteur plein écran.
  document.addEventListener('change', e => {
    const inp = e.target.closest?.('[data-ed-field]'); if(!inp || !Ed.on) return;
    const sel = selected(); if(!sel) return;
    const o = sel.obj, k = inp.dataset.edField;
    let v = inp.type === 'checkbox' ? inp.checked : inp.value;
    if(inp.type === 'number') v = v === '' ? undefined : Number(v);
    if(k === 'd'){
      v = String(v).trim();
      if(!parsePath(v).some(sub => sub.length >= 2)){ status('Tracé invalide : il faut au moins « M x y » puis H, V ou L.', 'err'); inp.value = o.d; return; }
    }
    if(k === 'id'){
      v = String(v).trim();
      if(!/^[A-Za-z0-9_-]+$/.test(v) || ALL_FLOORS.some(f => f.rooms.some(r => r !== o && r.id === v))){
        status('Identifiant invalide ou déjà utilisé.', 'err'); inp.value = o.id; return;
      }
    }
    remember(o);
    if(v === '' || v === undefined || v === false){ if(k === 'id') return; delete o[k]; }
    else o[k] = v;
    if(k === 'w' || k === 'h') syncDim(o);
    touch(o);
    if(k === 'id') selectedRoomId = o.id;
    rerender(); syncForm();
  });
  document.addEventListener('click', e => {
    const b = e.target.closest?.('[data-ed-act]'); if(!b || !Ed.on) return;
    if(b.dataset.edAct === 'dup') duplicateSelected();
    if(b.dataset.edAct === 'del') removeSelected();
  });

  // ---------------------------------------------------------------- Écriture des fichiers
  function buildFiles(){
    const out = {};
    for(const file of [FILES.principal, FILES.mtf]){
      const src = Ed.src[file];
      const floorsNodes = file === FILES.mtf ? [L.locate(src, 'MTF_FLOOR')] : L.locate(src, 'FLOORS').items;
      const edits = [], inserts = new Map();
      const arrNode = m => L.prop(floorsNodes[m.floorIdx ?? (file === FILES.mtf ? 0 : FLOORS.indexOf(m.floor))], m.arr);

      for(const obj of changedTouched()){
        const m = Ed.meta.get(obj); if(m.file !== file) continue;
        const node = arrNode(m).items[m.idx];
        edits.push({start: node.start, end: node.end, text: L.serialize(obj)});
      }
      for(const obj of Ed.removed){
        const m = Ed.meta.get(obj); if(m.file !== file) continue;
        edits.push(L.removalEdit(src, arrNode(m), m.idx));
      }
      for(const obj of Ed.added){
        const m = Ed.meta.get(obj); if(m.file !== file) continue;
        const node = arrNode(m);
        if(!node) throw new Error(`la liste « ${m.arr} » n'existe pas encore dans ${file}`);
        const e = L.insertionEdit(src, node, node.items.length - 1, L.serialize(obj));
        const prev = inserts.get(e.start);
        if(prev) prev.text += e.text; else { inserts.set(e.start, e); edits.push(e); }
      }
      out[file] = edits.length ? L.applyEdits(src, edits) : src;
    }
    return out;
  }

  async function post(url, body){
    const r = await fetch(url, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body)});
    return {status: r.status, data: await r.json().catch(() => ({}))};
  }

  async function check(){
    let files;
    try { files = buildFiles(); } catch(e){ status(e.message, 'err'); return; }
    status('Vérification…');
    const {status: st, data} = await post('api/validate', {files});
    if(st !== 200){ status(data.error || `erreur ${st}`, 'err'); return; }
    showIssues(data.output, data.ok);
  }

  async function save(message){
    let files;
    try { files = buildFiles(); } catch(e){ status(e.message, 'err'); return; }
    status('Enregistrement…');
    const {status: st, data} = await post('api/map', {base: Ed.base, message, files});
    if(st === 200){
      $('.ed-save', Ed.bar).hidden = true; $('.ed-save input', Ed.bar).value = '';
      Ed.base = data.version; Ed.src = {...Ed.src, ...files};
      Ed.touched.clear(); Ed.added.clear(); Ed.removed.clear(); Ed.history = [];
      buildMeta();
      showIssues(data.output || '', true);
      status(`Enregistré : version ${data.version}.`, 'ok');
      refreshBar(); return;
    }
    if(st === 422){ showIssues(data.output, false); status('Refusé : la validation a trouvé des erreurs (voir la liste).', 'err'); return; }
    if(st === 409){ status('Quelqu’un a enregistré entre-temps. Recharge la page (tes modifications seront perdues).', 'err'); return; }
    status(data.error || `Erreur ${st}`, 'err');
  }

  // ---------------------------------------------------------------- Résultat de validation
  function showIssues(output, ok){
    const lines = String(output).split('\n');
    const errs = lines.filter(l => l.startsWith('✖')), warns = lines.filter(l => l.startsWith('⚠'));
    const ids = new Set(ALL_FLOORS.flatMap(f => f.rooms.map(r => r.id)));
    const idsIn = l => (l.match(/[A-Z][A-Z0-9]*(?:-[A-Z0-9]+)+/g) || []).filter(x => ids.has(x));
    Ed.errIds = new Set(errs.flatMap(idsIn));
    let box = document.querySelector('.ed-issues');
    if(!box){ box = document.createElement('div'); box.className = 'ed-issues'; document.body.append(box); }
    const item = (l, cls) => { const id = idsIn(l)[0]; return `<li class="${cls}" ${id ? `data-ed-goto="${esc(id)}"` : ''}>${esc(l.slice(2))}</li>`; };
    const syntax = !errs.length && !ok ? `<li class="err">${esc(lines.filter(Boolean).slice(0, 6).join('\n'))}</li>` : '';
    box.innerHTML = `<header><strong>${ok ? '✔ Carte valide' : `✖ ${errs.length || 1} erreur(s)`}</strong>
      <span>${warns.length} avertissement(s)</span><button class="ed-x" data-ed-close>✕</button></header>
      <ul>${syntax}${errs.map(l => item(l, 'err')).join('')}${warns.map(l => item(l, 'warn')).join('')}</ul>`;
    status(ok ? 'Validation OK.' : 'La validation a trouvé des erreurs.', ok ? 'ok' : 'err');
    rerender();
  }
  document.addEventListener('click', e => {
    if(e.target.closest?.('[data-ed-close]')){ document.querySelector('.ed-issues')?.remove(); Ed.errIds.clear(); rerender(); return; }
    const g = e.target.closest?.('[data-ed-goto]');
    if(g) selectItem(g.dataset.edGoto, 'room'), rerender();
  });
})();
