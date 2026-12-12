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
    history: [], grid: 5, issues: null, analysis: null, layer: true,   // dernière analyse ; calque affiché sur la carte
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
        for(const arr of ['rooms', 'doors', 'corridors', 'cameras']){
          const node = L.prop(nodes[i], arr);
          if(arr === 'corridors' && node){ loadCorridors(Ed.src[file], node, {file, floor: fl, floorIdx: i, arr}); continue; }
          const list = fl[arr] || [];
          if((node?.items.length || 0) !== list.length) throw new Error('carte modifiée depuis le chargement de la page');
          list.forEach((obj, idx) => Ed.meta.set(obj, {file, floor: fl, floorIdx: i, arr, idx, orig: JSON.stringify(obj)}));
        }
      });
    }
  }

  // Dans le fichier, un même couloir {d, w} peut regrouper des morceaux qui ne se touchent pas
  // (« M … M … »). Dans l'éditeur, chaque morceau devient un couloir indépendant. Les morceaux d'un
  // même objet partagent leur "groupe" : le fichier n'est réécrit que si l'un d'eux change.
  function loadCorridors(src, node, base){
    const mem = base.floor.corridors || [], out = [], metas = [];
    const stale = () => { throw new Error('carte modifiée depuis le chargement de la page'); };
    let ptr = 0;
    node.items.forEach((item, idx) => {
      const dn = L.prop(item, 'd'), d = dn && src.slice(dn.start + 1, dn.end - 1);
      const wn = L.prop(item, 'w'), parts = splitPath(d, +src.slice(wn.start, wn.end));
      let pieces;
      if(mem[ptr]?.d === d){
        const o = mem[ptr++];
        pieces = parts.length < 2 ? [o] : parts.map(part => ({...o, d: part}));
      } else {                                   // déjà séparé (retour en mode édition)
        pieces = mem.slice(ptr, ptr += parts.length);
        if(pieces.length !== parts.length || pieces.some((o, k) => o.d !== parts[k])) stale();
      }
      const group = {pieces};
      pieces.forEach(o => { out.push(o); metas.push([o, {...base, idx, group, orig: JSON.stringify(o)}]); });
    });
    if(ptr !== mem.length) stale();
    if(out.length !== mem.length) mem.splice(0, mem.length, ...out);
    metas.forEach(([o, m]) => Ed.meta.set(o, m));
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
          <button class="ed-btn" data-ed="mode-cam">Caméras</button>
        </span>
        <button class="ed-btn ed-rooms-only" data-ed="new-room" title="Puis dessine un rectangle sur la carte">+ Salle</button>
        <button class="ed-btn ed-rooms-only" data-ed="new-door" title="Puis clique sur un couloir">+ Porte</button>
        <select class="ed-rooms-only ed-door-type" data-ed="door-type" aria-label="Type de porte" title="Type de la prochaine porte">${
          Object.entries(DOOR_TYPES).map(([k, t]) => `<option value="${k}">${esc(t.label)}</option>`).join('')}</select>
        <button class="ed-btn ed-cam-only" data-ed="new-cam" title="Puis clique sur la carte pour la placer">+ Caméra</button>
        <button class="ed-btn ed-corr-only" data-ed="new-corr" title="Cliquer les points du tracé, double-clic ou Entrée pour finir">+ Couloir</button>
        <button class="ed-btn" data-ed="undo" title="Annuler (Ctrl+Z)">↶</button>
        <label class="ed-grid" title="Aimantation">Grille
          <select data-ed="grid"><option>1</option><option selected>5</option><option>10</option><option>20</option></select>
        </label>
        <button class="ed-btn ed-analyse" data-ed="check" title="Problèmes de la carte, mis à jour à chaque modification">Analyse…</button>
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
      else if(act.startsWith('mode-')) setMode(act.slice(5));
      else if(act === 'new-cam') startPlacingCam();
      else if(act === 'new-room' || act === 'new-door') startPlacing(act === 'new-room' ? 'room' : 'door');
      else if(act === 'new-corr') startDrawing();
      else if(act === 'check') toggleIssues();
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
    scheduleAnalysis();
    const n = changes();
    const save = $('[data-ed="save"]', Ed.bar);
    save.disabled = n === 0;
    save.textContent = n ? `Enregistrer (${n})` : 'Enregistrer';
    $('[data-ed="undo"]', Ed.bar).disabled = !Ed.history.length;
  }

  async function toggle(){
    if(Ed.on){
      if(changes() && !confirmLeave()) return;
      Ed.on = false; document.querySelector('.ed-issues')?.remove();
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
    decorateIssues();
    if(Ed.mode === 'corr') return decorateCorridors();
    if(Ed.mode === 'cam') return decorateCameras();
    if(Ed.newRect){
      const n = Ed.newRect, svg = document.getElementById(`svg-${n.floor.level}`);
      if(svg){
        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        g.setAttribute('class', 'ed-handles');
        g.innerHTML = `<rect class="ed-newrect" x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}"/>
          <text class="ed-newrect-txt" x="${n.x + n.w / 2}" y="${n.y + n.h / 2 + 4}" text-anchor="middle">${n.w} × ${n.h}</text>`;
        svg.append(g);
      }
    }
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
    if(id.startsWith('cam:')){
      const [, lvl, idx] = id.split(':');
      const floor = floorOf(lvl), obj = floor?.cameras?.[+idx];
      return obj ? {kind: 'cam', floor, obj} : null;
    }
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
    if(h.chain) return undo();                   // étape liée à la précédente (couloir coupé en deux)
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
      const {kind, floor} = selected();
      if(kind === 'corr'){
        const before = parsePath(obj.d), after = before.map(sub => sub.map(p => ({x: p.x + dx * step, y: p.y + dy * step})));
        const net = linkCorridor(floor, obj, before, allSegs(before));
        rememberLinks(net); obj.d = pathText(after); followLinks(net, after);
      }
      else if(kind === 'door') putDoor(floor, obj, {x: obj.x + dx * step, y: obj.y + dy * step}, false);
      else {
        const net = kind === 'room' ? linkRoom(floor, obj) : null;
        if(net) rememberRoom(net);
        obj.x += dx * step; obj.y += dy * step;
        if(net) followRoom(net, obj);
      }
      touch(obj); rerender(); syncForm();
    }
  });

  const ARR = {room: 'rooms', door: 'doors', corr: 'corridors', cam: 'cameras'};
  function idOf(floor, arr, obj){
    if(arr === 'corridors') return `corr:${floor.level}:${floor.corridors.indexOf(obj)}`;
    if(arr === 'cameras') return `cam:${floor.level}:${floor.cameras.indexOf(obj)}`;
    return arr === 'doors' ? `door:${floor.level}:${floor.doors.indexOf(obj)}` : obj.id;
  }
  function select(id, kind){ if(kind === 'corr') selectCorr(id); else if(kind === 'cam') selectCam(id); else selectItem(id, kind); }

  function duplicateSelected(){
    const sel = selected(); if(!sel) return;
    const copy = snapshot(sel.obj);
    if(sel.kind === 'corr') copy.d = pathText(parsePath(copy.d).map(sub => sub.map(p => ({x: p.x + 20, y: p.y + 20}))));
    else { copy.x += 20; copy.y += 20; }
    const arr = ARR[sel.kind];
    if(arr === 'cameras') copy.label = nextCamLabel(copy.label);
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
    const links = sel.kind === 'corr' ? doorsOn(sel.floor, parsePath(sel.obj.d)) : [];
    list.splice(index, 1);
    if(Ed.added.has(sel.obj)) Ed.added.delete(sel.obj);
    else { Ed.removed.add(sel.obj); Ed.touched.delete(sel.obj); }
    Ed.history.push({type: 'remove', obj: sel.obj, floor: sel.floor, arr, index});
    selectedRoomId = null;
    $('#inspector .ed-form')?.remove();
    refreshBar(); rerender();
    warnOrphans(links, sel.floor);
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
    if(Ed.mode === 'cam') return camPointerDown(e, svg);
    if(Ed.placing) return placePointerDown(e, svg);
    const handle = e.target.closest('[data-ed-handle]');
    const roomG = e.target.closest('.room-group'), doorG = e.target.closest('.door-group');
    let sel;
    if(handle) sel = selected();
    else if(doorG){ selectItem(doorG.dataset.door, 'door'); sel = selected(); }
    else if(roomG){ selectItem(roomG.dataset.room, 'room'); sel = selected(); }
    if(!sel) return;
    e.stopPropagation();                       // pas de déplacement du plan
    const p = svgPoint(svg, e);
    Ed.drag = {svgId: svg.id, obj: sel.obj, floor: sel.floor, door: sel.kind === 'door', room: sel.kind === 'room', mode: handle ? handle.dataset.edHandle : 'move',
      start: p, orig: {x: sel.obj.x, y: sel.obj.y, w: sel.obj.w, h: sel.obj.h}, moved: false};
  }, true);

  window.addEventListener('pointermove', e => {
    if(Ed.drawing){ drawingHover(e); }
    const d = Ed.drag; if(!d) return;
    if(e.isTrusted && !(e.buttons & 1)) return endDrag();   // bouton relâché hors de la fenêtre
    const svg = document.getElementById(d.svgId); if(!svg) return;
    if(d.type === 'corr') return corrDragMove(d, svgPoint(svg, e));
    if(d.type === 'cam') return camDragMove(d, svgPoint(svg, e));
    if(d.type === 'newroom') return newRoomMove(d, svgPoint(svg, e));
    const p = svgPoint(svg, e), dx = p.x - d.start.x, dy = p.y - d.start.y;
    if(!d.moved){ if(Math.hypot(dx, dy) < 3) return; d.moved = true;
      d.net = d.room ? linkRoom(d.floor, d.obj) : null;
      remember(d.obj); if(d.net) rememberRoom(d.net);
    }
    const o = d.orig, r = d.obj, MIN = 10;
    if(d.door) putDoor(d.floor, r, {x: o.x + dx, y: o.y + dy});
    else if(d.mode === 'move'){ r.x = snap(o.x + dx); r.y = snap(o.y + dy); }
    else {
      if(d.mode.includes('w')){ const x = Math.min(snap(o.x + dx), o.x + o.w - MIN); r.w = o.x + o.w - x; r.x = x; }
      if(d.mode.includes('e')) r.w = Math.max(MIN, snap(o.x + o.w + dx) - o.x);
      if(d.mode.includes('n')){ const y = Math.min(snap(o.y + dy), o.y + o.h - MIN); r.h = o.y + o.h - y; r.y = y; }
      if(d.mode.includes('s')) r.h = Math.max(MIN, snap(o.y + o.h + dy) - o.y);
      syncDim(r);
    }
    if(d.net) followRoom(d.net, r);
    touch(r); rerender(); syncForm();
  });
  const endDrag = () => {
    if(Ed.drag?.type === 'corr' && Ed.drag.moved) corrDragEnd(Ed.drag);
    if(Ed.drag?.type === 'newroom'){ const d = Ed.drag; Ed.drag = null; return newRoomEnd(d); }
    if(Ed.drag?.moved){ Ed.blockClick = true; setTimeout(() => { Ed.blockClick = false; }, 0); }
    Ed.drag = null;
  };
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);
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

  // Regroupe les tronçons qui se touchent (sols qui se recouvrent) ; un texte de tracé par morceau.
  function splitPath(d, w){
    const subs = parsePath(d);
    if(subs.length < 2) return [d];
    const boxes = subs.map(sub => sub.slice(1).map((b, k) => {
      const a = sub[k];
      return [Math.min(a.x, b.x) - w / 2, Math.min(a.y, b.y) - w / 2, Math.max(a.x, b.x) + w / 2, Math.max(a.y, b.y) + w / 2];
    }));
    const touch = (p, q) => p.some(a => q.some(b => a[0] <= b[2] && b[0] <= a[2] && a[1] <= b[3] && b[1] <= a[3]));
    const left = new Set(subs.keys()), parts = [];
    while(left.size){
      const first = left.values().next().value, comp = [first];
      left.delete(first);
      for(const i of comp) for(const j of [...left]) if(touch(boxes[i], boxes[j])){ comp.push(j); left.delete(j); }
      parts.push(comp.sort((a, b) => a - b));
    }
    return parts.length < 2 ? [d] : parts.map(comp => pathText(comp.map(i => subs[i])));
  }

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

  // ---------------------------------------------------------------- Portes fixées aux couloirs
  // Une porte appartient au segment dont elle occupe l'axe, en travers (v = couloir horizontal).
  // Rien n'est stocké dans le fichier : le lien se déduit de la position.
  function doorsOn(floor, subs){
    const out = [];
    for(const door of floor.doors || []){
      let found = null;
      subs.forEach((sub, si) => { for(let k = 0; k < sub.length - 1 && !found; k++){
        const a = sub[k], b = sub[k+1], horiz = a.y === b.y;
        if(a.x === b.x && horiz || !horiz && a.x !== b.x || !!door.v !== horiz) continue;
        const off = horiz ? door.y - a.y : door.x - a.x, t = horiz ? door.x : door.y;
        const lo = horiz ? Math.min(a.x, b.x) : Math.min(a.y, b.y), hi = horiz ? Math.max(a.x, b.x) : Math.max(a.y, b.y);
        if(Math.abs(off) <= 1 && t >= lo - 1 && t <= hi + 1) found = {door, si, k, horiz, x: door.x, y: door.y};
      } });
      if(found) out.push(found);
    }
    return out;
  }
  // Après remember(couloir) : l'annulation du couloir remet aussi ses portes en place.
  function rememberDoors(links){ for(const l of links){ remember(l.door); Ed.history[Ed.history.length - 1].chain = true; } }
  // Replace les portes quand le couloir passe de « before » à « after » (mêmes points, déplacés).
  function followCorridor(links, before, after){
    for(const {door, si, k, horiz, x, y} of links){
      const a0 = before[si][k], b0 = before[si][k+1], a = after[si][k], b = after[si][k+1];
      const ax = horiz ? 'x' : 'y', cross = horiz ? 'y' : 'x', pos = horiz ? x : y;
      const da = a[ax] - a0[ax], slide = da === b[ax] - b0[ax] ? da : 0;   // couloir déplacé en entier
      door[ax] = Math.max(Math.min(a[ax], b[ax]), Math.min(Math.max(a[ax], b[ax]), pos + slide));
      door[cross] = a[cross];
      touch(door);
    }
  }
  // Branches reliées à des segments (segs = [[tronçon, segment]…]) du couloir « trunk », avant déplacement.
  // Trois liens : « follow » (la branche finit sur l'axe : son bout suit), « keep » (elle traverse l'axe :
  // prolongée seulement si elle ne l'atteint plus), « bend » (même axe, bout à bout : un coude la garde reliée).
  // Les tronçons « subs » reçoivent le point de coude en double : même structure avant et après.
  function linkBranches(subs, trunk, w, segs, skip){
    const links = [];
    subs.forEach((sub, si) => {
      if(si === skip) return;
      for(const first of [true, false]){
        const last = sub.length - 1, pi = first ? 0 : last, pt = sub[pi], nb = sub[first ? 1 : last - 1];
        const bh = pt.y === nb.y && pt.x !== nb.x, bv = pt.x === nb.x && pt.y !== nb.y;
        if(!bh && !bv) continue;
        let link = null;
        for(const [ti, tk] of segs){
          const a = trunk[ti][tk], b = trunk[ti][tk+1], horiz = a.y === b.y;
          if(horiz === (a.x === b.x)) continue;                        // oblique ou vide
          const ax = horiz ? 'y' : 'x', al = horiz ? 'x' : 'y', half = w / 2 + 1;
          if(pt[al] < Math.min(a[al], b[al]) - half || pt[al] > Math.max(a[al], b[al]) + half) continue;
          const off = pt[ax] - a[ax];
          if(horiz === bh){ if(!link && Math.abs(off) <= 1) link = {mode: 'bend', ti, tk, ax}; continue; }
          if(Math.abs(off) <= half){ link = {mode: 'follow', ti, tk, ax}; break; }
          // l'axe passe entre ce bout et le point voisin, et ce bout est le plus proche
          if(off * (nb[ax] - a[ax]) < 0 && Math.abs(off) <= Math.abs(nb[ax] - a[ax])) link = {mode: 'keep', ti, tk, ax, dir: Math.sign(off)};
        }
        if(!link) continue;
        if(link.mode === 'bend'){ if(first) sub.unshift({...pt}); else sub.push({...pt}); }
        links.push({...link, si, first});
      }
    });
    return links;
  }
  // Déplace les bouts de branches dans « subs » (copie modifiable) ; renvoie vrai si quelque chose a bougé.
  function moveBranches(links, subs, before, after){
    let moved = false;
    for(const {mode, ti, tk, ax, dir, si, first} of links){
      const to = after[ti][tk][ax], delta = to - before[ti][tk][ax]; if(!delta) continue;
      const sub = subs[si], pt = sub[first ? 0 : sub.length - 1], nb = sub[first ? 1 : sub.length - 2];
      if(mode === 'keep'){ if((to - pt[ax]) * dir <= 0) continue; pt[ax] = to; }
      else {
        const side = Math.sign(pt[ax] - nb[ax]) || 1;
        pt[ax] += delta;
        if(mode === 'follow' && pt[ax] === nb[ax]) pt[ax] += side;     // jamais de branche de longueur nulle
      }
      moved = true;
    }
    return moved;
  }
  // Prépare le déplacement d'un couloir : ses portes, les branches des autres couloirs et leurs portes.
  function linkCorridor(floor, obj, subs, segs){
    const doors = doorsOn(floor, subs), taken = new Set(doors.map(l => l.door)), branches = [];
    for(const c of floor.corridors){
      if(c === obj) continue;
      const base = parsePath(c.d).filter(sub => sub.length >= 2), links = linkBranches(base, subs, obj.w, segs);
      if(links.length) branches.push({obj: c, d: c.d, base, links, doors: doorsOn(floor, base).filter(l => !taken.has(l.door))});
    }
    return {before: subs, doors, branches};
  }
  const allSegs = subs => subs.flatMap((sub, si) => sub.slice(1).map((_, k) => [si, k]));
  function rememberLinks(net){
    rememberDoors(net.doors);
    for(const b of net.branches){ rememberDoors([{door: b.obj}]); rememberDoors(b.doors); }
  }
  function followLinks(net, after){
    followCorridor(net.doors, net.before, after);
    for(const b of net.branches){
      const subs = JSON.parse(JSON.stringify(b.base));
      const moved = moveBranches(b.links, subs, net.before, after);
      b.obj.d = moved ? pathText(subs.map(simplify)) : b.d;
      followCorridor(b.doors, b.base, subs);
      touch(b.obj);
    }
  }
  // ---------------------------------------------------------------- Accès des salles
  // Bouts de couloir qui arrivent sur un mur de la salle (même tolérance que tools/access-graph.js).
  const WALL_GAP = 8, SLIDE_MAX = 120;
  function wallEnd(r, pt, nb){
    const ax = pt.x === nb.x ? 'y' : pt.y === nb.y ? 'x' : null; if(!ax || pt[ax] === nb[ax]) return null;
    const al = ax === 'y' ? 'x' : 'y', size = {x: 'w', y: 'h'};
    if(pt[al] <= r[al] + 2 || pt[al] >= r[al] + r[size[al]] - 2) return null;
    const lo = r[ax], hi = r[ax] + r[size[ax]];
    if(nb[ax] < lo && Math.abs(pt[ax] - lo) <= WALL_GAP) return {ax, al, far: false};
    if(nb[ax] > hi && Math.abs(pt[ax] - hi) <= WALL_GAP) return {ax, al, far: true};
    return null;
  }
  const wallAt = (r, {ax, far}) => r[ax] + (far ? r[ax === 'x' ? 'w' : 'h'] : 0);
  const wallSpan = (r, al, w) => { const m = w / 2 + 2, a = r[al] + m, b = r[al] + r[al === 'x' ? 'w' : 'h'] - m; return a <= b ? [a, b] : [(a + b) / 2, (a + b) / 2]; };

  function linkRoom(floor, room){
    const r = {x: room.x, y: room.y, w: room.w, h: room.h}, out = [];
    const paths = (floor.corridors || []).map(c => ({c, subs: parsePath(c.d).filter(sub => sub.length >= 2)}));
    // Jusqu'où un accès droit peut glisser de côté : le long du couloir qu'il rejoint, ou du mur d'en face.
    const slideRange = (own, pt, nb, {ax, al}, w) => {
      // un vrai couloir (long, ou sur lequel d'autres se raccordent) ne glisse pas avec une salle
      if(Math.abs(pt[ax] - nb[ax]) > SLIDE_MAX) return null;
      const between = p => Math.abs(p[al] - pt[al]) <= w / 2 + 1 && p[ax] > Math.min(pt[ax], nb[ax]) && p[ax] < Math.max(pt[ax], nb[ax]);
      if(paths.some(({subs}) => subs.some(sub => sub !== own && (between(sub[0]) || between(sub[sub.length - 1]))))) return null;
      let range = null, grow = null;
      for(const path of paths) for(const sub of path.subs){ const {c} = path; if(sub === own) continue;
        for(let k = 1; k < sub.length; k++){
          const a = sub[k-1], b = sub[k], half = c.w / 2 + 1;
          if(a[ax] !== b[ax] || a[al] === b[al]) continue;
          if(a[ax] < Math.min(pt[ax], nb[ax]) - half || a[ax] > Math.max(pt[ax], nb[ax]) + half) continue;
          const lo = Math.min(a[al], b[al]), hi = Math.max(a[al], b[al]);
          if(pt[al] >= lo - half && pt[al] <= hi + half && (!range || hi - lo > range[1] - range[0])){
            range = [Math.min(lo, pt[al]), Math.max(hi, pt[al])];
            // accès posé au bout du couloir : ce bout pourra s'allonger pour le suivre
            const tip = (n, end) => n === (end === 'lo' ? lo : hi) && Math.abs(pt[al] - n) <= half;
            grow = {path, si: path.subs.indexOf(sub)};
            for(const [q, at] of [[k === 1 ? a : null, 0], [k === sub.length - 1 ? b : null, sub.length - 1]]) if(q)
              for(const end of ['lo', 'hi']) if(tip(q[al], end)) grow[end] = at;
          }
        }
      }
      const other = floor.rooms.find(o => o !== room && wallEnd(o, nb, pt));
      if(other){ const [a, b] = wallSpan(other, al, w); range = range ? [Math.max(a, range[0]), Math.min(b, range[1])] : [a, b]; grow = null; }
      return range && {range, grow};
    };
    for(const {c, subs} of paths){
      const ends = [];
      subs.forEach((sub, si) => { for(const first of [true, false]){
        const last = sub.length - 1, pt = sub[first ? 0 : last], nb = sub[first ? 1 : last - 1], hit = wallEnd(r, pt, nb);
        if(!hit) continue;
        const nn = sub[first ? 2 : last - 2];      // coude : le segment suivant s'allonge, pas de limite
        const range = !nn ? slideRange(sub, pt, nb, hit, c.w) : nn[hit.ax] === nb[hit.ax] && Math.abs(pt[hit.ax] - nb[hit.ax]) <= SLIDE_MAX ? {range: [-Infinity, Infinity]} : null;
        ends.push({...hit, si, first, range: range?.range, grow: range?.grow});
      } });
      if(ends.length) out.push({obj: c, d: c.d, base: subs, ends, doors: doorsOn(floor, subs)});
    }
    for(const g of out.flatMap(l => l.ends.map(e => e.grow)).filter(g => g && ('lo' in g || 'hi' in g)))   // couloirs qui pourront s'allonger
      if(!out.some(l => l.obj === g.path.c)) out.push({obj: g.path.c, d: g.path.c.d, base: g.path.subs, ends: [], doors: doorsOn(floor, g.path.subs)});
    return {before: r, links: out};
  }
  function rememberRoom(net){ for(const l of net.links){ rememberDoors([{door: l.obj}]); rememberDoors(l.doors); } }
  function followRoom(net, room){
    const work = new Map(net.links.map(l => [l.obj, {subs: JSON.parse(JSON.stringify(l.base)), moved: false}]));
    for(const l of net.links) for(const e of l.ends){
      const mine = work.get(l.obj), sub = mine.subs[e.si], last = sub.length - 1, pt = sub[e.first ? 0 : last], nb = sub[e.first ? 1 : last - 1];
      const delta = wallAt(room, e) - wallAt(net.before, e);
      if(delta){                                   // la salle s'éloigne ou se rapproche : on étire, sans jamais retourner l'accès
        pt[e.ax] = e.far ? Math.min(pt[e.ax] + delta, nb[e.ax] - 1) : Math.max(pt[e.ax] + delta, nb[e.ax] + 1);
        mine.moved = true;
      }
      const [lo, hi] = wallSpan(room, e.al, l.obj.w), was = wallSpan(net.before, e.al, l.obj.w), at = pt[e.al];
      // un accès déjà dans l'angle du mur garde sa marge d'origine
      const want = Math.max(Math.min(lo, lo + at - was[0]), Math.min(Math.max(hi, hi + at - was[1]), at));
      if(want === at || !e.range) continue;
      const side = want < e.range[0] ? 'lo' : want > e.range[1] ? 'hi' : null;
      if(side){
        if(e.grow?.[side] === undefined) continue;                    // rien à quoi se raccrocher : l'analyse le signalera
        const g = work.get(e.grow.path.c);
        g.subs[e.grow.si][e.grow[side]][e.al] = want; g.moved = true;
      }
      pt[e.al] = nb[e.al] = want; mine.moved = true;
    }
    for(const l of net.links){
      const {subs, moved} = work.get(l.obj);
      l.obj.d = moved ? pathText(subs) : l.d;
      followCorridor(l.doors, l.base, subs);
      touch(l.obj);
    }
  }
  // Point le plus proche sur l'axe d'un couloir ; à distance voisine, on garde le sens actuel de la porte.
  function nearestOnCorridor(floor, p, {max = () => Infinity, v = null, grid = true} = {}){
    let best = null;
    for(const c of floor.corridors || []) for(const sub of parsePath(c.d)) for(let k = 1; k < sub.length; k++){
      const a = sub[k-1], b = sub[k], horiz = a.y === b.y;
      if(!horiz && a.x !== b.x || horiz && a.x === b.x) continue;
      const clamp = (n, u, w) => Math.max(Math.min(u, w), Math.min(Math.max(u, w), n));
      const q = {x: clamp(p.x, a.x, b.x), y: clamp(p.y, a.y, b.y)}, dist = Math.hypot(p.x - q.x, p.y - q.y);
      const score = dist - (v === horiz ? 3 : 0);
      if(dist > max(c) || best && score >= best.score) continue;
      if(grid){ if(horiz) q.x = clamp(snap(q.x), a.x, b.x); else q.y = clamp(snap(q.y), a.y, b.y); }
      best = {score, x: q.x, y: q.y, horiz};
    }
    return best;
  }
  function putDoor(floor, door, p, grid = true){
    const best = nearestOnCorridor(floor, p, {v: !!door.v, grid});
    if(!best){ door.x = p.x; door.y = p.y; return; }
    door.x = best.x; door.y = best.y;
    if(!!door.v !== best.horiz){ door.v = best.horiz; door.pos = best.horiz ? 'top' : 'right'; }
  }
  // Portes privées de couloir par une coupe ou une suppression : on prévient, on ne les supprime pas.
  function warnOrphans(links, floor){
    const all = (floor.corridors || []).flatMap(c => parsePath(c.d)), ok = new Set(doorsOn(floor, all).map(l => l.door));
    const lost = links.filter(l => !ok.has(l.door)).map(l => l.door.badge);
    if(lost.length) status(`Plus de couloir sous : ${lost.join(', ')}. Déplace ou supprime ces portes (mode Salles & portes).`, 'warn');
  }

  function setMode(m){
    if(m === Ed.mode) return;
    cancelDrawing(); cancelPlacingCam(); cancelPlacing();
    Ed.mode = m;
    document.body.classList.toggle('ed-corr', m === 'corr');
    document.body.classList.toggle('ed-cam', m === 'cam');
    Ed.bar.querySelectorAll('[data-ed^="mode-"]').forEach(b => b.classList.toggle('active', b.dataset.ed === `mode-${m}`));
    selectedRoomId = null;
    document.querySelectorAll('.ed-form').forEach(f => f.remove());
    status({
      corr: 'Couloirs : clique un couloir pour le modifier, ou « + Couloir » pour en tracer un.',
      cam: 'Caméras : glisse une caméra pour la déplacer, la poignée jaune pour l’orienter. Checkpoints : vert = filmé, rouge = non filmé.',
    }[m] || 'Salles & portes : glisse pour déplacer, coins pour redimensionner.');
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
    const floor = Ed.meta.get(obj).floor, links = doorsOn(floor, parsePath(obj.d));
    remember(obj);
    const subs = parsePath(obj.d); fn(subs);
    const clean = cleanSubs(subs);
    if(!clean.length){ Ed.history.pop(); status('Le couloir doit garder au moins un segment : utilise « Supprimer ».', 'err'); return; }
    obj.d = pathText(clean); touch(obj); rerender(); showForm();
    warnOrphans(links, floor);
  }

  // Un couloir coupé en deux donne deux couloirs indépendants.
  function detachParts(sel){
    const parts = splitPath(sel.obj.d, sel.obj.w);
    if(parts.length < 2) return;
    sel.obj.d = parts[0];
    for(const d of parts.slice(1)){
      const obj = {...sel.obj, d};
      sel.floor.corridors.push(obj);
      Ed.meta.set(obj, {file: fileOfFloor(sel.floor), floor: sel.floor, arr: 'corridors', added: true});
      Ed.added.add(obj);
      Ed.history.push({type: 'add', obj, floor: sel.floor, arr: 'corridors', chain: true});
    }
    refreshBar(); rerender(); showForm();
    if($('.ed-status', Ed.bar).dataset.kind !== 'warn') status('Couloir coupé : les morceaux sont maintenant indépendants.', 'ok');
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
      if(seg && e.shiftKey){ e.stopPropagation(); const [si, k] = ids(seg); editCorr(sel.obj, subs => { const sub = subs[si]; subs.splice(si, 1, sub.slice(0, k + 1), sub.slice(k + 1)); }); detachParts(sel); return; }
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
    if(!d.moved){ if(Math.hypot(dx, dy) < 3) return; 
      d.moved = true;
      const segs = d.kind === 'seg' ? [[d.si, d.k]] : [];
      d.own = linkBranches(d.subs, d.subs, d.obj.w, segs, d.si);   // autres tronçons du même couloir
      d.net = linkCorridor(d.floor, d.obj, d.subs, segs);
      remember(d.obj); rememberLinks(d.net);
    }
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
    moveBranches(d.own, subs, d.subs, subs);
    d.obj.d = pathText(subs);
    followLinks(d.net, subs);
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

  // ---------------------------------------------------------------- Nouvelle salle / nouvelle porte
  // Accès et hauteur sous plafond proposés selon la catégorie (modifiables ensuite).
  const CAT_DEFAULTS = {
    admin: {clr: 'L1', height: 20}, cdc: {clr: 'CD', height: 20}, sec: {clr: 'L2', height: 20}, log: {clr: 'LOG', height: 22},
    med: {clr: 'MED', height: 20}, lab: {clr: 'L2', height: 22}, light: {clr: 'L2', height: 20}, medium: {clr: 'L3', height: 24},
    heavy: {clr: 'L4', height: 28}, tech: {clr: 'ING', height: 22}, surf: {clr: 'L1', height: 20}, hook: {clr: 'L1', height: 20},
  };
  function startPlacing(kind){
    if(Ed.mode !== 'rooms') setMode('rooms');
    Ed.placing = kind;
    document.body.classList.add('ed-drawing');
    status(kind === 'room'
      ? 'Dessine la salle : clique-glisse un rectangle sur la carte (Échap : annuler).'
      : `Clique sur un couloir pour y poser : ${DOOR_TYPES[$('[data-ed="door-type"]', Ed.bar).value].label} (Échap : annuler).`);
  }
  function cancelPlacing(){
    if(!Ed.placing && !Ed.newRect) return;
    Ed.placing = null; Ed.newRect = null; document.body.classList.remove('ed-drawing'); rerender();
  }
  document.addEventListener('keydown', e => { if((Ed.placing || Ed.newRect) && e.key === 'Escape'){ e.stopImmediatePropagation(); cancelPlacing(); status(''); } }, true);

  function freeId(base){
    const ids = new Set(ALL_FLOORS.flatMap(f => f.rooms.map(r => r.id)));
    let n = 1; while(ids.has(`${base}-${n}`)) n++;
    return `${base}-${n}`;
  }

  function placePointerDown(e, svg){
    e.stopPropagation();
    const floor = floorOf(svg.id.slice(4)), p = svgPoint(svg, e);
    if(Ed.placing === 'room'){
      const x = snap(p.x), y = snap(p.y);
      Ed.newRect = {floor, x, y, w: 0, h: 0};
      Ed.drag = {type: 'newroom', svgId: svg.id, floor, x0: x, y0: y, moved: false};
      return;
    }
    // porte : posée en travers du couloir le plus proche
    const best = nearestOnCorridor(floor, p, {max: c => Math.max(c.w, 16)});
    if(!best){ status('Clique sur un couloir : une porte se pose toujours en travers d’un couloir.', 'warn'); return; }
    const used = new Set((floor.doors || []).map(d => d.badge));
    const type = $('[data-ed="door-type"]', Ed.bar).value, dt = DOOR_TYPES[type];
    let n = 1; while(used.has(`${dt.short}-${n}`)) n++;
    const obj = {x: best.x, y: best.y, v: best.horiz,
      badge: `${dt.short}-${n}`, clr: 'L1', pos: best.horiz ? 'top' : 'right', type, name: dt.label, note: ''};
    cancelPlacing();
    (floor.doors ||= []).push(obj);
    Ed.meta.set(obj, {file: fileOfFloor(floor), floor, arr: 'doors', added: true});
    Ed.added.add(obj);
    Ed.history.push({type: 'add', obj, floor, arr: 'doors'});
    refreshBar();
    selectItem(idOf(floor, 'doors', obj), 'door');
    status(`${dt.label} « ${obj.badge} » : posé. Règle le nom et le niveau d’accès dans l’inspecteur ; pense à une caméra.`, 'ok');
    focusField('badge');
  }

  function newRoomMove(d, p){
    const x = snap(p.x), y = snap(p.y);
    d.moved = true;
    Ed.newRect = {floor: d.floor, x: Math.min(d.x0, x), y: Math.min(d.y0, y), w: Math.abs(x - d.x0), h: Math.abs(y - d.y0)};
    rerender();
  }
  function newRoomEnd(d){
    const n = Ed.newRect;
    Ed.newRect = null; Ed.placing = null; document.body.classList.remove('ed-drawing');
    if(!n || n.w < 20 || n.h < 20){ status('Salle trop petite (20 × 20 studs minimum) : recommence avec « + Salle ».', 'warn'); rerender(); return; }
    const cat = 'admin', id = freeId('NOUV');
    const obj = {id, code: id, name: 'Nouvelle salle', x: n.x, y: n.y, w: n.w, h: n.h, cat, clr: CAT_DEFAULTS[cat].clr,
      dim: `${n.w} × ${n.h} × ${CAT_DEFAULTS[cat].height}`, interior: 'none', factions: [], rp: [], combat: []};
    d.floor.rooms.push(obj);
    Ed.meta.set(obj, {file: fileOfFloor(d.floor), floor: d.floor, arr: 'rooms', added: true});
    Ed.added.add(obj);
    Ed.history.push({type: 'add', obj, floor: d.floor, arr: 'rooms'});
    refreshBar();
    selectItem(id, 'room');
    roomDoorsCache.clear();
    const doors = roomDoorsOf(d.floor)[id] || [];
    status(doors.length
      ? `Salle ${id} créée (${n.w} × ${n.h}). Donne-lui un identifiant, un nom et une catégorie.`
      : `Salle ${id} créée, mais aucun couloir ne longe ses murs : rapproche-la d’un couloir ou traces-en un.`, doors.length ? 'ok' : 'warn');
    focusField('id');
  }
  function focusField(k){
    setTimeout(() => { const i = document.querySelector(`#inspector [data-ed-field="${k}"]`); i?.focus(); i?.select?.(); }, 50);
  }

  // ---------------------------------------------------------------- Caméras
  // Même règle que tools/validate.js : un checkpoint est filmé par une caméra à moins de 130 studs,
  // tournée vers lui à ±20°.
  const CAM_RANGE = 130, CAM_HALF = 20;
  const angleDiff = (a, b) => ((a - b) % 360 + 540) % 360 - 180;
  const films = (k, d) => Math.hypot(d.x - k.x, d.y - k.y) <= CAM_RANGE
    && Math.abs(angleDiff(Math.atan2(d.y - k.y, d.x - k.x) * 180 / Math.PI, k.deg)) <= CAM_HALF;
  const camTargets = (floor, k) => (floor.doors || []).filter(d => !d.vehicule && films(k, d));
  function nextCamLabel(base){
    const used = new Set(ALL_FLOORS.flatMap(f => (f.cameras || []).map(c => (/CAM-([A-Z]?\d+)/.exec(c.label) || [])[1])));
    const prefix = /CAM-M/.test(base || '') ? 'M' : '';
    let n = 1; while(used.has(prefix + String(n).padStart(2, '0'))) n++;
    return `CAM-${prefix}${String(n).padStart(2, '0')}`;
  }

  function selectCam(id){
    selectedRoomId = id;
    const sel = selected(), insp = document.getElementById('inspector');
    if(sel && insp) insp.innerHTML = `<h3>Caméra</h3><p class="ed-hint">Niveau ${esc(sel.floor.level)} · ${esc(sel.obj.label || '')}</p>`;
    showForm(); rerender();
  }

  function startPlacingCam(){
    if(Ed.mode !== 'cam') setMode('cam');
    Ed.placingCam = true;
    document.body.classList.add('ed-drawing');
    status('Clique sur la carte pour poser la caméra (Échap : annuler).');
  }
  function cancelPlacingCam(){
    if(!Ed.placingCam) return;
    Ed.placingCam = false; document.body.classList.remove('ed-drawing');
  }
  document.addEventListener('keydown', e => { if(Ed.placingCam && e.key === 'Escape'){ e.stopImmediatePropagation(); cancelPlacingCam(); status(''); } }, true);

  function camPointerDown(e, svg){
    const floor = floorOf(svg.id.slice(4)), p = svgPoint(svg, e), t = e.target;
    if(Ed.placingCam){
      e.stopPropagation(); cancelPlacingCam();
      // orientée par défaut vers le checkpoint le plus proche
      const near = (floor.doors || []).filter(d => !d.vehicule).sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y))[0];
      const deg = near ? Math.round(Math.atan2(near.y - p.y, near.x - p.x) * 180 / Math.PI / 5) * 5 : 0;
      const label = `${nextCamLabel(floor === MTF_FLOOR ? 'CAM-M' : '')}${near ? ` (${near.badge})` : ''}`;
      const obj = {x: snap(p.x), y: snap(p.y), deg: (deg + 360) % 360, label};
      (floor.cameras ||= []).push(obj);
      Ed.meta.set(obj, {file: fileOfFloor(floor), floor, arr: 'cameras', added: true});
      Ed.added.add(obj);
      Ed.history.push({type: 'add', obj, floor, arr: 'cameras'});
      refreshBar();
      selectCam(idOf(floor, 'cameras', obj));
      status(`${label} posée${near ? `, tournée vers ${near.badge}` : ''}.`, 'ok');
      return;
    }
    const rot = t.closest('[data-ed-rot]'), cam = t.closest('[data-ed-cam]');
    if(!rot && !cam) return;
    e.stopPropagation();
    if(cam && cam.getAttribute('data-ed-cam') !== selectedRoomId) selectCam(cam.getAttribute('data-ed-cam'));
    const sel = selected(); if(sel?.kind !== 'cam') return;
    Ed.drag = {type: 'cam', kind: rot ? 'rot' : 'move', svgId: svg.id, obj: sel.obj, start: p, orig: {x: sel.obj.x, y: sel.obj.y}, moved: false};
  }
  function camDragMove(d, p){
    const dx = p.x - d.start.x, dy = p.y - d.start.y;
    if(!d.moved){ if(Math.hypot(dx, dy) < 3) return; d.moved = true; remember(d.obj); }
    const k = d.obj;
    if(d.kind === 'move'){ k.x = snap(d.orig.x + dx); k.y = snap(d.orig.y + dy); }
    else {
      const a = Math.atan2(p.y - k.y, p.x - k.x) * 180 / Math.PI;
      k.deg = ((Math.round(a / 5) * 5) % 360 + 360) % 360;
    }
    touch(k); rerender(); syncForm();
  }

  function decorateCameras(){
    const sel = selected();
    area.querySelectorAll('svg.blueprint[id^="svg-"]').forEach(svg => {
      const floor = floorOf(svg.id.slice(4)); if(!floor) return;
      const z = zoomState[floor.level]?.s || 1;
      let h = '';
      // portée réelle de la règle de validation, pour la caméra sélectionnée
      if(sel?.kind === 'cam' && sel.floor === floor){
        const k = sel.obj, R = CAM_RANGE, a1 = (k.deg - CAM_HALF) * Math.PI / 180, a2 = (k.deg + CAM_HALF) * Math.PI / 180;
        h += `<path class="ed-cam-range" d="M${k.x} ${k.y} L${k.x + R * Math.cos(a1)} ${k.y + R * Math.sin(a1)} A${R} ${R} 0 0 1 ${k.x + R * Math.cos(a2)} ${k.y + R * Math.sin(a2)} Z"/>`;
      }
      // checkpoints : vert = filmé, rouge = non filmé
      for(const d of floor.doors || []){
        if(d.vehicule) continue;
        const ok = (floor.cameras || []).some(k => films(k, d));
        h += `<circle class="ed-cov ${ok ? 'ok' : 'ko'}" cx="${d.x}" cy="${d.y}" r="${14 / Math.sqrt(z)}"><title>${esc(d.badge)} : ${ok ? 'filmé' : 'non filmé'}</title></circle>`;
      }
      (floor.cameras || []).forEach((k, i) => {
        const id = `cam:${floor.level}:${i}`, isSel = id === selectedRoomId;
        h += `<g class="ed-cam ${isSel ? 'sel' : ''}" data-ed-cam="${id}"><circle cx="${k.x}" cy="${k.y}" r="${7 / Math.sqrt(z)}"/></g>`;
        if(isSel){
          const L = 46, hx = k.x + L * Math.cos(k.deg * Math.PI / 180), hy = k.y + L * Math.sin(k.deg * Math.PI / 180);
          h += `<line class="ed-rot-line" x1="${k.x}" y1="${k.y}" x2="${hx}" y2="${hy}"/>
                <circle class="ed-rot" data-ed-rot="1" cx="${hx}" cy="${hy}" r="${5.5 / Math.sqrt(z)}"/>`;
        }
      });
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', 'ed-cam-layer');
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
    const what = {room: 'la salle', door: 'la porte', corr: 'le couloir', cam: 'la caméra'}[sel.kind];
    let html = `<div class="ed-form" data-kind="${sel.kind}"><h4>✎ Modifier ${what}</h4><div class="ed-grid2">`;
    if(sel.kind === 'cam'){
      const seen = camTargets(sel.floor, o);
      html += field('Nom', 'label', o.label, 'textarea')
        + field('X', 'x', o.x, 'number') + field('Y', 'y', o.y, 'number')
        + field('Orientation (°)', 'deg', o.deg, 'number')
        + `<p class="ed-hint">0° = est, 90° = sud, 180° = ouest, 270° = nord. Filme les checkpoints à moins de ${CAM_RANGE} studs et à ±${CAM_HALF}° :
           ${seen.length ? seen.map(d => `<b>${esc(d.badge)}</b>`).join(', ') : 'aucun'}.</p>`;
    } else if(sel.kind === 'corr'){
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
    const links = k === 'd' ? doorsOn(sel.floor, parsePath(o.d)) : [], before = k === 'd' ? parsePath(o.d) : null;
    const net = sel.kind === 'room' && 'xywh'.includes(k) && v !== undefined ? linkRoom(sel.floor, o) : null;
    remember(o);
    if(net) rememberRoom(net);
    if(k === 'cat' && Ed.added.has(o)){
      if(!o.clr || o.clr === CAT_DEFAULTS[o.cat]?.clr) o.clr = CAT_DEFAULTS[v]?.clr || o.clr;
      o.dim = `${o.w} × ${o.h} × ${CAT_DEFAULTS[v]?.height || 20}`;
    }
    if(k === 'id' && Ed.added.has(o) && o.code === o.id) o.code = v;   // le code suit l'identifiant tant qu'on ne l'a pas changé
    if(v === '' || v === undefined || v === false){ if(k === 'id') return; delete o[k]; }
    else o[k] = v;
    if(k === 'w' || k === 'h') syncDim(o);
    if(net) followRoom(net, o);
    if(sel.kind === 'door' && (k === 'x' || k === 'y')) putDoor(sel.floor, o, {x: o.x ?? 0, y: o.y ?? 0}, false);
    if(k === 'd'){
      const after = parsePath(v);                // mêmes points déplacés : les portes suivent
      const axis = (p, q) => p.y === q.y ? 'H' : p.x === q.x ? 'V' : 'L';
      const same = after.length === before.length && after.every((sub, i) => sub.length === before[i].length
        && sub.every((pt, n) => !n || axis(sub[n-1], pt) === axis(before[i][n-1], before[i][n])));
      if(same){
        const net = linkCorridor(sel.floor, o, before, allSegs(before));
        rememberLinks(net); followLinks(net, after);
      } else warnOrphans(links, sel.floor);
    }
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

      // couloirs issus d'un même objet du fichier : on réécrit l'objet en autant de couloirs qu'il reste de morceaux
      const grouped = obj => Ed.meta.get(obj).group?.pieces.length > 1;
      const groups = new Map();
      for(const obj of [...changedTouched(), ...Ed.removed]){ const m = Ed.meta.get(obj); if(m.file === file && grouped(obj)) groups.set(m.group, m); }
      for(const [group, m] of groups){
        const node = arrNode(m).items[m.idx], keep = group.pieces.filter(o => !Ed.removed.has(o));
        const indent = /^[ \t]*/.exec(src.slice(src.lastIndexOf('\n', node.start - 1) + 1))[0];
        edits.push(keep.length ? {start: node.start, end: node.end, text: keep.map(o => L.serialize(o)).join(`,\n${indent}`)}
          : L.removalEdit(src, arrNode(m), m.idx));
      }
      for(const obj of changedTouched()){
        const m = Ed.meta.get(obj); if(m.file !== file || grouped(obj)) continue;
        const node = arrNode(m).items[m.idx];
        edits.push({start: node.start, end: node.end, text: L.serialize(obj)});
      }
      for(const obj of Ed.removed){
        const m = Ed.meta.get(obj); if(m.file !== file || grouped(obj)) continue;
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

  async function post(url, body, timeout = 120000){
    const r = await fetch(url, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body), signal: AbortSignal.timeout(timeout)});
    return {status: r.status, data: await r.json().catch(() => ({}))};
  }

  // ---------------------------------------------------------------- Analyse en direct
  // Après chaque modification, la carte (non enregistrée) passe la même validation que l'enregistrement.
  let analysisTimer = 0, analysisBusy = false, analysisAgain = false;
  // Cadence fixe (pas de remise à zéro) : l'analyse tourne aussi pendant qu'on glisse un élément.
  function scheduleAnalysis(delay = 300){
    if(!Ed.on || analysisTimer) return;
    analysisTimer = setTimeout(() => { analysisTimer = 0; analyse(); }, delay);
  }
  async function analyse(){
    if(!Ed.on) return;
    if(analysisBusy){ analysisAgain = true; return; }
    analysisBusy = true;
    try {
      const {status: st, data} = await post('api/validate', {files: buildFiles()}, 15000);
      if(st !== 200) throw new Error(data.error || `erreur ${st}`);
      setAnalysis(data);
    } catch(e){ setAnalysis({ok: null, output: '', issues: null, failed: e.message}); }
    finally { analysisBusy = false; }
    if(analysisAgain){ analysisAgain = false; scheduleAnalysis(0); }
  }
  function setAnalysis(data){
    const lines = String(data.output || '').split('\n');
    let issues = data.issues;
    if(!issues && data.ok === false) issues = [{kind: 'err', text: lines.filter(Boolean).slice(0, 6).join('\n')}];   // la carte ne se lit pas
    issues ||= [];
    Ed.analysis = {failed: data.failed, issues, errs: issues.filter(i => i.kind === 'err').length, warns: issues.filter(i => i.kind === 'warn').length};
    const {failed, errs, warns} = Ed.analysis, b = $('[data-ed="check"]', Ed.bar);
    b.textContent = failed ? 'Analyse indisponible' : errs || warns
      ? ['Analyse', errs && `✖ ${errs}`, warns && `⚠ ${warns}`].filter(Boolean).join(' ') : 'Analyse ✔';
    b.dataset.kind = failed ? 'warn' : errs ? 'err' : warns ? 'warn' : 'ok';
    if(document.querySelector('.ed-issues')) renderIssues();
    if(Ed.on) rerender();
  }

  // Ne reste jamais bloqué sur « Enregistrement… » : 30 s maximum, et toute panne est affichée.
  let saving = false;
  async function save(message){
    if(saving) return;
    saving = true;
    try { await sendSave(message); }
    catch(e){
      console.error(e);
      status(e.name === 'TimeoutError'
        ? 'Le serveur ne répond pas. Tes modifications sont toujours là : regarde l’Historique, puis réessaie.'
        : `Enregistrement interrompu (${e.message}). Tes modifications sont toujours là : regarde l’Historique, puis réessaie.`, 'err');
    }
    finally { saving = false; }
  }
  async function sendSave(message){
    let files;
    try { files = buildFiles(); } catch(e){ status(e.message, 'err'); return; }
    status('Enregistrement…');
    const {status: st, data} = await post('api/map', {base: Ed.base, message, files}, 30000);
    if(st === 200){
      $('.ed-save', Ed.bar).hidden = true; $('.ed-save input', Ed.bar).value = '';
      Ed.base = data.version; Ed.src = {...Ed.src, ...files};
      Ed.touched.clear(); Ed.added.clear(); Ed.removed.clear(); Ed.history = [];
      const keepSel = selected();
      buildMeta();
      if(keepSel?.kind === 'corr'){             // les numéros de couloir ont pu changer
        selectedRoomId = keepSel.floor.corridors.includes(keepSel.obj) ? idOf(keepSel.floor, 'corridors', keepSel.obj) : null;
        showForm();
      }
      setAnalysis({...data, ok: true});
      status(`Enregistré : version ${data.version}.`, 'ok');
      refreshBar(); return;
    }
    if(st === 422){ setAnalysis({...data, ok: false}); renderIssues(); status('Refusé : la validation a trouvé des erreurs (voir la liste).', 'err'); return; }
    if(st === 409){ status('Quelqu’un a enregistré entre-temps. Recharge la page (tes modifications seront perdues).', 'err'); return; }
    status(data.error || `Erreur ${st}`, 'err');
  }

  // ---------------------------------------------------------------- Liste des problèmes + calque sur la carte
  function toggleIssues(){
    const box = document.querySelector('.ed-issues');
    if(box) box.remove(); else renderIssues();
  }
  const onPage = at => !!at && !!document.getElementById('view-tabs')?.querySelector(`[data-view="${at.lvl}"]`) || !!at && !!document.getElementById(`svg-${at.lvl}`);
  function renderIssues(focus = -1){
    const A = Ed.analysis || {issues: [], errs: 0, warns: 0};
    let box = document.querySelector('.ed-issues');
    const top = box?.querySelector('ul')?.scrollTop || 0;
    if(!box){ box = document.createElement('div'); box.className = 'ed-issues'; document.body.append(box); }
    const title = A.failed ? 'Analyse indisponible' : A.errs ? `✖ ${A.errs} erreur(s)` : A.warns ? `⚠ ${A.warns} avertissement(s)` : '✔ Aucun problème';
    box.innerHTML = `<header><strong>${title}</strong><span>${A.errs && A.warns ? `${A.warns} avertissement(s)` : ''}</span>
      <label class="ed-check"><input type="checkbox" data-ed-layer ${Ed.layer ? 'checked' : ''}> Sur la carte</label>
      <button class="ed-x" data-ed-close title="Fermer">✕</button></header>
      ${A.failed ? `<p class="ed-hint">${esc(A.failed)}</p>` : ''}${A.errs ? '<p class="ed-hint">Les erreurs empêchent d’enregistrer, pas les avertissements.</p>' : ''}
      <ul>${A.issues.map((it, i) => `<li class="${it.kind}${i === focus ? ' ed-focus' : ''}" ${onPage(it.at) ? `data-ed-goto="${i}"` : ''}>${esc(it.text)}</li>`).join('')}</ul>`;
    box.style.bottom = `${innerHeight - Ed.bar.getBoundingClientRect().top + 8}px`;   // juste au-dessus de la barre
    const ul = box.querySelector('ul');
    if(focus >= 0) ul.children[focus]?.scrollIntoView({block: 'nearest'}); else ul.scrollTop = top;
  }

  function decorateIssues(){
    if(!Ed.layer || !Ed.analysis) return;
    const byFloor = new Map();
    // avertissements d'abord : les erreurs sont dessinées par-dessus
    Ed.analysis.issues.map((it, i) => ({...it, i})).filter(it => it.at).reverse().forEach(it => {
      const k = String(it.at.lvl); if(!byFloor.has(k)) byFloor.set(k, []); byFloor.get(k).push(it);
    });
    for(const [lvl, list] of byFloor){
      const svg = document.getElementById(`svg-${lvl}`), floor = floorOf(lvl); if(!svg || !floor) continue;
      const k = 1 / Math.sqrt(zoomState[floor.level]?.s || 1), badges = new Map();
      let h = '';
      const badge = (x, y, it) => { const key = `${x}:${y}`, b = badges.get(key) || {x, y, its: []}; b.its.push(it); badges.set(key, b); };
      for(const it of list){
        for(const [x1, y1, x2, y2] of it.at.segs || []) h += `<line class="ed-iss ${it.kind}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
        for(const id of it.at.rooms || []){
          const r = floor.rooms.find(r => r.id === id); if(!r) continue;
          h += `<rect class="ed-iss ${it.kind}" x="${r.x - 2}" y="${r.y - 2}" width="${r.w + 4}" height="${r.h + 4}" rx="5"/>`;
          badge(r.x + r.w, r.y, it);
        }
        for(const n of it.at.doors || []){
          const d = floor.doors?.[n]; if(!d) continue;
          h += `<circle class="ed-iss ${it.kind}" cx="${d.x}" cy="${d.y}" r="${15 * k}"/>`;
          badge(d.x + 11 * k, d.y - 11 * k, it);
        }
      }
      for(const {x, y, its} of badges.values()){
        const worst = its.find(i => i.kind === 'err') || its[0];
        h += `<g class="ed-iss-badge ${worst.kind}" data-ed-issue="${worst.i}" transform="translate(${x} ${y}) scale(${k})"><title>${esc(its.map(i => i.text).join('\n'))}</title>
          <circle r="8"/><text y="4" text-anchor="middle">${its.length > 1 ? its.length : '!'}</text></g>`;
      }
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', 'ed-iss-layer');
      g.style.setProperty('--iss-w', 2.2 / (zoomState[floor.level]?.s || 1));   // trait fin même en zoomant
      g.innerHTML = h;
      svg.append(g);
    }
  }

  // Clic dans la liste : on va sur le bon niveau et on sélectionne la salle ou la porte.
  function gotoIssue(it){
    const lvl = String(it.at.lvl), floor = floorOf(lvl);
    if(activeView !== 'all' && String(activeView) !== lvl) document.querySelector(`#view-tabs [data-view="${lvl}"]`)?.click();
    const room = floor.rooms.find(r => r.id === it.at.rooms?.[0]), door = floor.doors?.[it.at.doors?.[0]];
    if((room || door) && Ed.mode !== 'rooms' && !(door && Ed.mode === 'cam')) setMode('rooms');
    if(Ed.mode === 'rooms'){ if(room) selectItem(room.id, 'room'); else if(door) selectItem(idOf(floor, 'doors', door), 'door'); }
    rerender();
    setTimeout(() => {
      const i = Ed.analysis?.issues.findIndex(x => x.text === it.text);
      (document.querySelector(`[data-ed-issue="${i}"]`) || document.getElementById(`svg-${lvl}`))?.scrollIntoView({block: 'center', behavior: 'smooth'});
    }, 120);
  }
  document.addEventListener('change', e => { if(e.target.matches?.('[data-ed-layer]')){ Ed.layer = e.target.checked; rerender(); } });
  document.addEventListener('click', e => {
    if(e.target.closest?.('[data-ed-close]')){ document.querySelector('.ed-issues')?.remove(); return; }
    const b = Ed.on && e.target.closest?.('[data-ed-issue]');
    if(b){ renderIssues(+b.dataset.edIssue); return; }
    const g = e.target.closest?.('[data-ed-goto]'), it = g && Ed.analysis?.issues[+g.dataset.edGoto];
    if(it) gotoIssue(it);
  });
})();
