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
    if(!me?.canEdit) return;
    Ed.user = me.user;
    mountToolbar();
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
        for(const arr of ['rooms', 'doors']){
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
      <span class="ed-only">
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
    if(!typing && (e.key === 'Delete') && selected()){ e.preventDefault(); removeSelected(); }
    const arrows = {ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1]};
    if(!typing && arrows[e.key] && selected()){
      e.preventDefault();
      const {obj} = selected(), [dx, dy] = arrows[e.key], step = e.shiftKey ? Ed.grid * 4 : Ed.grid;
      remember(obj); obj.x += dx * step; obj.y += dy * step; touch(obj); rerender(); syncForm();
    }
  });

  function idOf(floor, arr, obj){
    return arr === 'doors' ? `door:${floor.level}:${floor.doors.indexOf(obj)}` : obj.id;
  }

  function duplicateSelected(){
    const sel = selected(); if(!sel) return;
    const copy = snapshot(sel.obj);
    copy.x += 20; copy.y += 20;
    const arr = sel.kind === 'room' ? 'rooms' : 'doors';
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
    selectItem(idOf(sel.floor, arr, copy), sel.kind);
    rerender();
  }

  function removeSelected(){
    const sel = selected(); if(!sel) return;
    const arr = sel.kind === 'room' ? 'rooms' : 'doors';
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
    const d = Ed.drag; if(!d) return;
    const svg = document.getElementById(d.svgId); if(!svg) return;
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
    let html = `<div class="ed-form" data-kind="${sel.kind}"><h4>✎ Modifier ${sel.kind === 'room' ? 'la salle' : 'la porte'}</h4><div class="ed-grid2">`;
    if(sel.kind === 'room'){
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
      if(['x', 'y', 'w', 'h', 'dim'].includes(k) && document.activeElement !== inp) inp.value = sel.obj[k] ?? '';
    });
  }

  // Délégation : marche aussi pour la copie du formulaire dans l'inspecteur plein écran.
  document.addEventListener('change', e => {
    const inp = e.target.closest?.('[data-ed-field]'); if(!inp || !Ed.on) return;
    const sel = selected(); if(!sel) return;
    const o = sel.obj, k = inp.dataset.edField;
    let v = inp.type === 'checkbox' ? inp.checked : inp.value;
    if(inp.type === 'number') v = v === '' ? undefined : Number(v);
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
