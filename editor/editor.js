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
    redo: [], drag: null, blockClick: false,
    tool: 'select', doorType: 'CHK',             // outil : 'select' | 'room' | 'door' | 'corr' | 'cam'
    drawing: null, hover: null, guides: null, adv: false, space: false,
  };
  window.FoxEditor = Ed;

  const $ = (sel, el = document) => el.querySelector(sel);
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const snap = v => Math.round(v / Ed.grid) * Ed.grid;
  const floorOf = lvl => ALL_FLOORS.find(f => String(f.level) === String(lvl));
  const fileOfFloor = f => f === MTF_FLOOR ? FILES.mtf : FILES.principal;
  const canon = o => JSON.stringify(Object.fromEntries(Object.entries(o).sort(([a], [b]) => a < b ? -1 : 1)));
  const isChanged = o => canon(o) !== Ed.meta.get(o)?.orig;
  const isHere = o => { const m = Ed.meta.get(o); return !!m && (m.floor[m.arr] || []).includes(o); };   // pas supprimé entre-temps
  const changedTouched = () => [...Ed.touched].filter(isChanged);
  const changes = () => changedTouched().length + Ed.added.size + Ed.removed.size;

  const DRAFT_LABEL = '✎ Éditer la carte (brouillon en cours)';

  // ---------------------------------------------------------------- Démarrage
  fetch('api/me').then(r => r.ok ? r.json() : null).then(me => {
    if(!me) return;
    Ed.me = me; Ed.user = me.user;
    if(me.preview) return mountPreviewBanner(me);
    if(me.canEdit){
      mountToolbar();
      $('.site-nav')?.insertAdjacentHTML('beforeend', '<a class="site-tab" href="membre.html" title="La carte enregistrée, telle que les membres la voient">👁 Vue membre</a>');
      if(me.draft) $('[data-ed="toggle"]', Ed.bar).textContent = DRAFT_LABEL;
    }
  }).catch(() => {});

  // ---------------------------------------------------------------- À plusieurs (editor/collab.js)
  let remoteTimer = 0;
  const Co = FoxCollab({
    Ed, L, FILES, canon, isChanged, isHere, floorOf,
    splitPath: (d, w) => splitPath(d, w), selected: () => selected(), freeId: b => freeId(b),
    post: (...a) => post(...a), status: (...a) => status(...a),
    // les numéros de porte, couloir et caméra changent quand un autre en ajoute ou en retire
    keepSelection(obj){ const m = obj && Ed.meta.get(obj); selectedRoomId = obj && isHere(obj) ? idOf(m.floor, m.arr, obj) : null; },
    onState(s){
      if(!Ed.on) return;
      const who = s.by || 'Quelqu’un';
      if(s.why === 'saved' && s.by !== Ed.user?.name) status(`${who} a enregistré la version ${s.version}.`, 'ok');
      if(s.why === 'restored') status(`${who} a restauré une ancienne version.`, 'warn');
      if(s.why === 'discarded') status(`${who} a abandonné le brouillon : retour à la version ${s.version}.`, 'warn');
      fillFind(); refreshBar(); rerender();
      if(selected()) showForm(); else emptyInspector();
    },
    onRemote(m, keep, lost, hit){
      if(!Ed.on) return;
      const who = Co.peers().find(p => p.c === m.c)?.name || 'Quelqu’un';
      this.keepSelection(keep);
      if(lost){ emptyInspector(); refreshTool(); status(`${who} a supprimé l’élément que tu avais sélectionné.`, 'warn'); }
      else if(hit) syncForm(true);
      refreshBar(true); rerender();
    },
    onPeers(){ if(Ed.on){ refreshPeers(); rerender(); } },
  });

  // ---------------------------------------------------------------- Barre d'outils
  const TOOLS = [
    ['select', 'V', 'Sélection', 'Sélectionner, déplacer, redimensionner', '<path d="M6 3l12 10-6 .6 3.4 6.4-2.4 1.3-3.4-6.5L6 18.5z"/>'],
    ['room', 'S', 'Salle', 'Dessiner une nouvelle salle', '<rect x="4" y="6" width="16" height="12" rx="1.5"/>'],
    ['corr', 'C', 'Couloir', 'Tracer un couloir', '<path d="M4 8h9v12M4 4h13v16"/>'],
    ['vent', 'A', 'Conduit', 'Tracer un conduit d’aération', '<path d="M4 7h11v10H8" stroke-dasharray="3 2.5"/>'],
    ['door', 'P', 'Porte', 'Poser une porte ou un checkpoint sur un couloir', '<path d="M7 21V4h10v17M4 21h16M14 12v1.5"/>'],
    ['cam', 'K', 'Caméra', 'Poser une caméra', '<rect x="3" y="8" width="12" height="8" rx="1.5"/><path d="M15 12l6-3.5v7z"/>'],
    ['cover', 'B', 'Couverture', 'Poser une couverture (bloc derrière lequel se mettre à l’abri)', '<rect x="4" y="9" width="16" height="6" rx="1.5"/><path d="M8 9v6M16 9v6"/>'],
  ];
  function mountToolbar(){
    const bar = document.createElement('div');
    bar.className = 'ed-bar';
    bar.innerHTML = `
      <button class="ed-btn ed-primary" data-ed="toggle">✎ Éditer la carte</button>
      <span class="ed-only ed-tabs"></span>
      <span class="ed-only">
        <input class="ed-find" list="ed-find-list" placeholder="Chercher une salle…" aria-label="Chercher une salle" title="Raccourci : /">
        <datalist id="ed-find-list"></datalist>
      </span>
      <span class="ed-only ed-right">
        <span class="ed-off" title="Tes modifications sont gardées ici et partiront dès le retour de la connexion. Ne ferme pas cet onglet.">Hors ligne</span>
        <span class="ed-peers" aria-label="Autres personnes en train d’éditer"></span>
        <button class="ed-btn" data-ed="undo" title="Annuler (Ctrl+Z)" aria-label="Annuler">↶</button>
        <button class="ed-btn" data-ed="redo" title="Rétablir (Ctrl+Maj+Z)" aria-label="Rétablir">↷</button>
        <button class="ed-btn" data-ed="layers" title="Choisir ce qui est affiché sur la carte">Affichage</button>
      </span>
      <button class="ed-btn" data-ed="history" title="Versions enregistrées de la carte">Historique</button>
      <span class="ed-only">
        <button class="ed-btn" data-ed="help" title="Gestes et raccourcis (?)">Aide</button>
        <button class="ed-btn ed-analyse" data-ed="check" title="Problèmes de la carte, mis à jour à chaque modification">Analyse…</button>
        <button class="ed-btn ed-primary" data-ed="save" title="Enregistrer (Ctrl+S)" disabled>Enregistrer</button>
      </span>
      <span class="ed-status" aria-live="polite"></span>
      <form class="ed-save" hidden>
        <strong>Enregistrer une nouvelle version</strong>
        <ul class="ed-changes"></ul>
        <label>Description, visible dans l’historique<input name="msg" maxlength="200" required autocomplete="off"></label>
        <div class="ed-actions"><button class="ed-btn ed-primary" type="submit">Enregistrer</button>
        <button class="ed-btn" type="button" data-ed="cancel-save">Continuer à modifier</button></div>
      </form>
      <div class="ed-leave" role="dialog" aria-label="Quitter l’édition" hidden>
        <strong>Quitter l’édition</strong>
        <p class="ed-hint"></p>
        <button class="ed-btn ed-primary" data-ed="leave-save">Enregistrer et quitter</button>
        <button class="ed-btn" data-ed="leave-keep">Quitter en gardant le brouillon</button>
        <button class="ed-btn ed-danger" data-ed="discard">Tout abandonner et quitter</button>
        <button class="ed-btn" data-ed="leave-cancel">Continuer à modifier</button>
      </div>`;
    document.body.append(bar);
    Ed.bar = bar; Ed.status = $('.ed-status', bar);

    const rail = Ed.rail = document.createElement('nav');
    rail.className = 'ed-rail'; rail.setAttribute('aria-label', 'Outils');
    rail.innerHTML = TOOLS.map(([id, key, label, title, icon]) => `<button class="ed-tool" data-ed-tool="${id}" title="${title} (${key})">
        <svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg><span>${label}</span></button>`).join('')
      + `<label class="ed-grid" title="Les éléments se calent sur cette grille (en studs)">Grille
          <select data-ed="grid"><option>1</option><option selected>5</option><option>10</option><option>20</option></select></label>`;
    const types = Ed.types = document.createElement('div');
    types.className = 'ed-types';
    types.innerHTML = '<strong>Quelle porte ?</strong>' + Object.entries(DOOR_TYPES).map(([k, t]) =>
      `<button data-ed-type="${k}"><i style="background:${t.bg};border-color:${t.color}"></i>${esc(t.label)}</button>`).join('');
    const work = document.querySelector('.workspace');
    work.prepend(rail); work.append(types);
    const foot = Ed.foot = document.createElement('div');
    foot.className = 'ed-foot'; foot.innerHTML = '<span class="ed-keys"></span>';
    document.body.append(foot);

    bar.addEventListener('click', e => {
      const b = e.target.closest('[data-ed]'); if(!b) return;
      const act = b.dataset.ed;
      if(act === 'toggle') toggle();
      else if(act === 'leave-save'){ openSave(); Ed.quitAfter = true; $('.ed-save [type=submit]', bar).textContent = 'Enregistrer et quitter'; }
      else if(act === 'leave-keep') toggle(true);
      else if(act === 'leave-cancel') $('.ed-leave', bar).hidden = true;
      else if(act === 'undo') undo();
      else if(act === 'redo') redo();
      else if(act === 'history') toggleHistory();
      else if(act === 'help') toggleHelp();
      else if(act === 'layers') b.classList.toggle('active', document.body.classList.toggle('ed-show-layers'));
      else if(act === 'check') toggleIssues();
      else if(act === 'save') openSave();
      else if(act === 'discard') discard(b);
      else if(act === 'peer') gotoPeer(b.dataset.peer);
      else if(act === 'cancel-save') $('.ed-save', bar).hidden = true;
    });
    rail.addEventListener('click', e => { const b = e.target.closest('[data-ed-tool]'); if(b){ setTool(b.dataset.edTool); b.blur(); } });
    types.addEventListener('click', e => { const b = e.target.closest('[data-ed-type]'); if(b){ Ed.doorType = b.dataset.edType; b.blur(); refreshTool(); } });
    $('[data-ed="grid"]', rail).addEventListener('change', e => { Ed.grid = +e.target.value; e.target.blur(); });
    $('.ed-save', bar).addEventListener('submit', e => { e.preventDefault(); save(e.target.msg.value); });
    const find = $('.ed-find', bar);
    find.addEventListener('change', () => { if(findRoom(find.value)){ find.value = ''; find.blur(); } });
    find.addEventListener('keydown', e => { if(e.key === 'Escape'){ find.value = ''; find.blur(); } });
  }

  // ---------------------------------------------------------------- Outils
  function setTool(t){
    cancelDrawing(); cancelPlacing(); cancelPlacingCam(); closeMenu();
    if(Ed.types) status('');
    if(t === 'room' || t === 'door') startPlacing(t);
    else if(t === 'corr' || t === 'vent') startDrawing(t === 'vent' ? 'vents' : 'corridors');
    else if(t === 'cam') startPlacingCam();
    else if(t === 'cover'){ Ed.placingCov = true; document.body.classList.add('ed-drawing'); }
    refreshTool();
  }
  // L'outil actif se déduit de ce qui est en cours : poser un élément ramène tout seul à la sélection.
  function refreshTool(){
    Ed.tool = Ed.drawing ? (Ed.drawing.arr === 'vents' ? 'vent' : 'corr') : Ed.placingCam ? 'cam' : Ed.placingCov ? 'cover' : Ed.placing || 'select';
    Ed.rail.querySelectorAll('[data-ed-tool]').forEach(b => b.classList.toggle('active', b.dataset.edTool === Ed.tool));
    Ed.types.classList.toggle('open', Ed.on && Ed.tool === 'door');
    Ed.types.querySelectorAll('[data-ed-type]').forEach(b => b.classList.toggle('active', b.dataset.edType === Ed.doorType));
    $('.ed-keys', Ed.foot).innerHTML = hint();
  }
  function hint(){
    const k = (key, what) => `<span><kbd>${key}</kbd> ${what}</span>`;
    if(Ed.tool === 'room') return '<b>Clique-glisse un rectangle pour dessiner la salle</b>' + k('Échap', 'annuler');
    if(Ed.tool === 'door') return '<b>Clique sur un couloir pour y poser la porte</b>' + k('Échap', 'annuler');
    if(Ed.tool === 'cover') return '<b>Clique pour poser la couverture</b><span>20 × 6 studs, à régler ensuite</span>' + k('Échap', 'annuler');
    if(Ed.tool === 'cam') return '<b>Clique pour poser la caméra</b><span>elle se tourne vers le checkpoint le plus proche</span>' + k('Échap', 'annuler');
    if(Ed.tool === 'corr' || Ed.tool === 'vent') return (Ed.drawing.pts.length ? '<b>Clique chaque coude</b>' + k('Entrée', 'ou double-clic : terminer') : `<b>Clique le départ du ${Ed.tool === 'vent' ? 'conduit' : 'couloir'}</b>`) + k('Échap', 'annuler');
    const common = k('Flèches', 'déplacer') + k('Ctrl+D', 'dupliquer') + k('Suppr', 'supprimer') + k('Clic droit', 'plus d’actions');
    return {
      room: '<b>Glisse pour déplacer, tire un bord ou un coin pour agrandir</b>' + k('Alt', 'sans alignement'),
      door: '<b>Glisse la porte le long du couloir ou vers un autre</b>',
      corr: '<b>Glisse un côté pour le décaler, un rond blanc pour allonger, « + » pour un coude</b>',
      vent: '<b>Glisse un côté pour le décaler, un rond blanc pour allonger, « + » pour un coude</b>',
      cam: '<b>Glisse pour déplacer, la poignée jaune pour orienter</b>',
    }[selected()?.kind]?.concat(common) || '<b>Clique un élément pour le modifier</b>' + k('Molette', 'zoomer') + k('Glisser le fond', 'se déplacer') + k('Clic droit', 'ajouter ici') + k('?', 'aide');
  }

  function status(text, kind = ''){
    const el = Ed.status;
    el.textContent = text; el.dataset.kind = kind;
  }
  function refreshBar(remote = false){
    if(!remote) Co.changed();
    scheduleAnalysis(remote ? 1500 : 300);
    const n = changes();
    const save = $('[data-ed="save"]', Ed.bar);
    save.disabled = n === 0;
    save.textContent = n ? `Enregistrer (${n})` : 'Enregistrer';
    if(!n) $('.ed-save', Ed.bar).hidden = $('.ed-leave', Ed.bar).hidden = true;
    $('[data-ed="undo"]', Ed.bar).disabled = !Ed.history.length;
    $('[data-ed="redo"]', Ed.bar).disabled = !Ed.redo.length;
  }

  // Le récapitulatif sert aussi de description proposée : enregistrer ne demande plus d'écrire.
  const nameOf = (o, arr) => arr === 'rooms' ? `salle ${o.code || o.id}` : arr === 'doors' ? `porte ${o.badge}` : arr === 'cameras' ? `caméra ${o.label}` : arr === 'covers' ? 'couverture' : arr === 'vents' ? 'conduit' : arr === 'cloisons' ? `cloison (${o.salle})` : arr === 'ouvertures' ? `porte intérieure (${o.salle})` : arr === 'fenetres' ? `fenêtre (${o.salle})` : arr === 'lumieres' ? `lumière (${o.salle})` : arr === 'elements' ? `élément (${o.salle})` : 'couloir';
  function changeList(){
    const out = [], arrOf = o => Ed.meta.get(o)?.arr;
    const put = (verb, list) => {
      const names = list.map(o => nameOf(o, arrOf(o))), corr = names.filter(n => n === 'couloir').length;
      for(const n of names) if(n !== 'couloir') out.push(`${verb} ${n}`);
      if(corr) out.push(`${verb} ${corr} couloir${corr > 1 ? 's' : ''}`);
    };
    put('Ajout', [...Ed.added]); put('Modif.', changedTouched()); put('Suppression', [...Ed.removed]);
    return out;
  }
  function openSave(){
    if(!changes()) return;
    $('.ed-leave', Ed.bar).hidden = true;
    Ed.quitAfter = false; $('.ed-save [type=submit]', Ed.bar).textContent = 'Enregistrer';
    const f = $('.ed-save', Ed.bar), list = changeList();
    $('.ed-changes', f).innerHTML = list.slice(0, 8).map(t => `<li>${esc(t)}</li>`).join('') + (list.length > 8 ? `<li>… et ${list.length - 8} autres</li>` : '');
    let msg = ''; for(const t of list){ if((msg + t).length > 150){ msg += '…'; break; } msg += (msg ? ', ' : '') + t; }
    f.msg.value = msg; f.hidden = false; f.msg.focus(); f.msg.select();
  }

  // ---------------------------------------------------------------- Niveau affiché, recherche
  function showLevel(lvl){
    if(String(activeView) === String(lvl)) return true;
    const tab = document.querySelector(`#view-tabs [data-view="${lvl}"]`);
    tab?.click(); return !!tab;
  }
  function focusOn(floor, x, y){
    const wrap = getWrap(floor.level), st = zoomState[floor.level]; if(!wrap || !st) return;
    const W = wrap.clientWidth, H = wrap.clientHeight, k = Math.min(W / floor.w, H / floor.h);
    st.s = Math.max(st.s, 1.8);
    st.x = W / 2 - ((W - floor.w * k) / 2 + x * k) * st.s;
    st.y = H / 2 - ((H - floor.h * k) / 2 + y * k) * st.s;
    applyZoom(floor.level); rerender();
  }
  const pageFloors = () => ALL_FLOORS.filter(f => document.querySelector(`#view-tabs [data-view="${f.level}"]`));
  function fillFind(){
    $('#ed-find-list').innerHTML = pageFloors().flatMap(f => f.rooms.map(r => `<option value="${esc(r.id)}">${esc(r.name.replace(/\n/g, ' '))}</option>`)).join('');
  }
  function findRoom(q){
    q = q.trim().toLowerCase(); if(!q) return false;
    const all = pageFloors().flatMap(floor => floor.rooms.map(r => ({floor, r, t: `${r.id} ${r.code || ''} ${r.name.replace(/\n/g, ' ')}`.toLowerCase()})));
    const hit = all.find(a => a.r.id.toLowerCase() === q) || all.find(a => a.t.includes(q));
    if(!hit){ status('Aucune salle de ce nom sur cette page.', 'warn'); return false; }
    status(''); showLevel(hit.floor.level); selectItem(hit.r.id, 'room');
    focusOn(hit.floor, hit.r.x + hit.r.w / 2, hit.r.y + hit.r.h / 2);
    return true;
  }

  // Étage qui occupe le plus l'écran : on commence à éditer là où l'on regardait.
  function visibleLevel(){
    let best = null, most = -1;
    area.querySelectorAll('.svg-wrap[data-wrap]').forEach(w => {
      const b = w.getBoundingClientRect(), h = Math.min(b.bottom, innerHeight) - Math.max(b.top, 0);
      if(h > most){ most = h; best = w.dataset.wrap; }
    });
    return best ?? String(pageFloors()[0]?.level);
  }
  // Des modifications pas encore enregistrées : on demande quoi en faire.
  function askLeave(){
    const box = $('.ed-leave', Ed.bar), n = changes(), others = Co.peers().length;
    if(!box.hidden){ box.hidden = true; return; }
    $('.ed-save', Ed.bar).hidden = true;
    $('.ed-hint', box).textContent = `${n} modification${n > 1 ? 's' : ''} pas encore enregistrée${n > 1 ? 's' : ''}. `
      + 'Le brouillon est commun : enregistrer ou abandonner vaut pour tout le monde'
      + (others ? `, y compris ${Co.peers().map(p => p.name).join(', ')}.` : '.');
    const d = $('[data-ed="discard"]', box); d.dataset.armed = ''; d.textContent = DISCARD_LABEL;
    box.hidden = false; $('[data-ed="leave-save"]', box).focus();
  }
  const DISCARD_LABEL = 'Tout abandonner et quitter';
  async function toggle(sure = false){
    const tabs = document.getElementById('view-tabs'), insp = document.getElementById('inspector');
    if(Ed.on){
      setTool('select');
      if(!sure && changes()) return askLeave();
      if(!await Co.flush(3000) && !confirmLeave()) return;
      Co.leave();
      Ed.on = false; document.querySelector('.ed-issues')?.remove(); document.querySelector('.ed-help')?.remove();
      document.body.classList.remove('ed-on', 'ed-show-layers');
      const n = changes();
      $('[data-ed="layers"]', Ed.bar).classList.remove('active');
      $('[data-ed="toggle"]', Ed.bar).textContent = n ? DRAFT_LABEL : '✎ Éditer la carte';
      $('.ed-save', Ed.bar).hidden = $('.ed-leave', Ed.bar).hidden = true;
      Ed.tabsHome.append(tabs); Ed.bar.append(Ed.status); refreshTool(); refreshPeers();
      status('');
      if(n) return location.reload();          // hors édition, on voit la version enregistrée, pas le brouillon
      selectedRoomId = null; insp.innerHTML = Ed.inspHome;
      rerender();
      return;
    }
    const lvl = visibleLevel(), btn = $('[data-ed="toggle"]', Ed.bar);
    if(btn.disabled) return;
    let state;
    btn.disabled = true;
    try { status('Chargement…'); state = await Co.join(); }
    catch(e){ Co.leave(); status(`${e.message} — recharge la page.`, 'err'); return; }
    finally { btn.disabled = false; }
    Ed.on = true; Ed.tabsHome = tabs.parentElement; Ed.inspHome ||= insp.innerHTML;
    fullscreenLevel = null; fsInspectorOpen = false;
    $('.ed-tabs', Ed.bar).append(tabs); Ed.foot.prepend(Ed.status);
    document.body.classList.add('ed-on');
    btn.textContent = '← Quitter';
    const by = [...new Set(state.draft.map(d => d.by).filter(Boolean))], n = changes();
    status(n ? `Brouillon en cours : ${n} modification(s) pas encore enregistrée(s)${by.length ? ` (${by.join(', ')})` : ''}.` : '');
    fillFind(); showLevel(lvl);
    selectedRoomId = null; emptyInspector();
    refreshBar(); refreshTool(); refreshPeers();
    rerender();
    animatePeers();
  }

  // ---------------------------------------------------------------- Les autres : pastilles, curseurs, sélections
  const initials = n => n.trim().split(/\s+/).map(w => [...w][0]).slice(0, 2).join('').toUpperCase() || '?';
  const peerFloor = p => p.p && floorOf(p.p.l);
  function refreshPeers(){
    const list = Ed.on ? Co.peers() : [];
    $('.ed-peers', Ed.bar).innerHTML = list.map(p => {
      const f = peerFloor(p), where = !f ? '' : f === MTF_FLOOR ? ' · complexe MTF' : ` · niveau ${f.level}`;
      return `<button data-ed="peer" data-peer="${esc(p.c)}" style="--c:${p.color}" title="${esc(p.name)}${where} — cliquer pour y aller">${esc(initials(p.name))}</button>`;
    }).join('');
    document.querySelectorAll('#view-tabs [data-view]').forEach(b => {
      const here = list.filter(p => p.p?.l === b.dataset.view);
      b.querySelector('.ed-dots')?.remove();
      if(here.length) b.insertAdjacentHTML('beforeend', `<span class="ed-dots">${here.map(p => `<i style="background:${p.color}"></i>`).join('')}</span>`);
    });
  }
  function gotoPeer(c){
    const p = Co.peers().find(q => q.c === c), f = p && peerFloor(p); if(!f) return;
    if(!showLevel(f.level)){ status(`${p.name} est sur la page ${f === MTF_FLOOR ? 'Complexe MTF & O5' : 'Complexe Principal'}.`); return; }
    focusOn(f, p.p.x, p.p.y);
  }
  // Contour coloré de ce que chacun a sélectionné.
  function decoratePeers(){
    for(const p of Co.peers()){
      const o = p.p?.s && Co.objOf(p.p.s), m = o && Ed.meta.get(o), svg = m && document.getElementById(`svg-${m.floor.level}`);
      if(!svg) continue;
      const u = unit(svg), tag = (x, y) => `<g transform="translate(${x} ${y}) scale(${u})"><rect x="0" y="-17" width="${p.name.length * 6.6 + 12}" height="16" rx="3" fill="${p.color}"/><text x="6" y="-5" font-size="11">${esc(p.name)}</text></g>`;
      let h = '';
      if(INSIDE.includes(m.arr)){ const r = m.floor.rooms.find(q => q.id === o.salle); if(!r) continue; h = `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="4"${rotAttr(r)}/>${tag(...toWorld(r, r.x, r.y))}`; }
      else if(m.arr === 'rooms') h = `<rect x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" rx="4"${rotAttr(o)}/>${tag(...toWorld(o, o.x, o.y))}`;
      else if(m.arr === 'corridors' || m.arr === 'vents'){ const s = parsePath(o.d)[0]?.[0]; h = `<path class="wide" d="${esc(o.d)}" stroke-width="${+o.w || 10}"/>${s ? tag(s.x, s.y) : ''}`; }
      else { const r = Math.max(13, 11 * u); h = `<circle cx="${o.x}" cy="${o.y}" r="${r}"/>${tag(o.x + r, o.y - r / 2)}`; }
      layer(svg, 'ed-peer-sel', h).style.setProperty('--c', p.color);
    }
  }
  // Curseurs : posés par-dessus la page, et lissés entre deux positions reçues.
  const cursors = new Map();
  function animatePeers(){
    if(!Ed.on){ for(const el of cursors.values()) el.remove(); cursors.clear(); return; }
    requestAnimationFrame(animatePeers);
    if(window.FoxRoomEditor?.isOpen()){ for(const el of cursors.values()) el.remove(); cursors.clear(); sendPresence(); return; }
    const live = new Set();
    for(const p of Co.peers()){
      const f = p.p?.on ? peerFloor(p) : null, svg = f ? document.getElementById(`svg-${f.level}`) : null, wrap = svg?.closest('.svg-wrap');
      if(!wrap) continue;
      p.at ||= {x: p.p.x, y: p.p.y, l: p.p.l};
      if(p.at.l !== p.p.l) Object.assign(p.at, p.p);
      p.at.x += (p.p.x - p.at.x) * .35; p.at.y += (p.p.y - p.at.y) * .35;
      const ctm = svg.getScreenCTM(), b = wrap.getBoundingClientRect(); if(!ctm) continue;
      const X = p.at.x * ctm.a + ctm.e, Y = p.at.y * ctm.d + ctm.f;
      if(X < b.left || X > b.right || Y < b.top || Y > b.bottom) continue;
      let el = cursors.get(p.c);
      if(!el){
        el = document.createElement('div'); el.className = 'ed-cursor'; el.style.setProperty('--c', p.color);
        el.innerHTML = `<svg width="18" height="20" viewBox="0 0 18 20" aria-hidden="true"><path d="M1 1l15 8.5-6.6 1.4L6 17z"/></svg><span></span>`;
        el.lastChild.textContent = p.name;
        document.body.append(el); cursors.set(p.c, el);
      }
      el.style.transform = `translate(${X}px,${Y}px)`; live.add(p.c);
    }
    for(const [c, el] of cursors) if(!live.has(c)){ el.remove(); cursors.delete(c); }
    sendPresence();
  }
  let pointer = {x: 0, y: 0, on: false};
  window.addEventListener('pointermove', e => {
    if(!Ed.on) return;
    const svg = document.getElementById(`svg-${activeView}`), b = svg?.closest('.svg-wrap').getBoundingClientRect();
    if(!b || e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom){ pointer.on = false; return; }
    const p = svgPoint(svg, e);
    pointer = {x: Math.round(p.x), y: Math.round(p.y), on: true};
  }, true);
  document.addEventListener('pointerleave', () => { pointer.on = false; });
  function sendPresence(){
    const rp = window.FoxRoomEditor?.presence();
    if(rp) return Co.setPresence({l: rp.l, x: rp.x, y: rp.y, on: rp.on, r: rp.r, s: rp.obj ? Co.uidOf(rp.obj) : null});
    const s = selected();
    Co.setPresence({l: String(activeView), ...pointer, s: s ? Co.uidOf(s.obj) : null});
  }

  // Le brouillon est commun : l'abandonner concerne tout le monde, d'où la seconde confirmation.
  async function discard(b){
    if(b.dataset.armed !== '1'){
      const n = Co.peers().length;
      b.dataset.armed = '1'; b.textContent = n ? `Tout perdre, pour toi et ${n} autre${n > 1 ? 's' : ''} ? Clique pour confirmer` : 'Tout perdre ? Clique pour confirmer';
      setTimeout(() => { b.dataset.armed = ''; b.textContent = DISCARD_LABEL; }, 5000);
      return;
    }
    const {status: st, data} = await post('api/collab/discard', {}).catch(e => ({status: 0, data: {error: e.message}}));
    if(st !== 200){ $('.ed-leave', Ed.bar).hidden = true; status(data.error || 'Connexion perdue : rien n’a été abandonné.', 'err'); return; }
    toggle(true);
  }
  function emptyInspector(){
    const insp = document.getElementById('inspector'); if(!insp) return;
    insp.innerHTML = `<div class="ed-empty"><h3>Rien de sélectionné</h3>
      <p>Clique une salle, une porte, un couloir ou une caméra : ses réglages s’affichent ici.</p>
      <p>Pour ajouter quelque chose, choisis un outil, ou fais un clic droit (appui long au doigt) sur la carte.</p></div>`;
  }
  function deselect(){ selectedRoomId = null; refreshSelection(); emptyInspector(); refreshTool(); rerender(); }
  function toggleHelp(){
    const old = document.querySelector('.ed-help'); if(old) return old.remove();
    const row = (k, t) => `<dt>${k.split(' ').map(x => x === 'ou' ? 'ou' : `<kbd>${x}</kbd>`).join(' ')}</dt><dd>${t}</dd>`;
    const box = document.createElement('aside'); box.className = 'ed-help';
    box.innerHTML = `<header><strong>Gestes et raccourcis</strong><button class="ed-x" data-ed-hlpclose title="Fermer">✕</button></header><div>
      <h5>Outils</h5><dl>${TOOLS.map(t => row(t[1], t[2])).join('')}${row('Échap', 'Revenir à la sélection, puis tout désélectionner')}</dl>
      <h5>Se déplacer</h5><dl>${row('Molette', 'Zoomer sous la souris')}${row('Espace', '+ glisser : déplacer la vue, même sur une salle')}${row('+ ou -', 'Zoomer, dézoomer')}${row('0', 'Voir tout l’étage')}${row('/', 'Chercher une salle')}</dl>
      <h5>Modifier</h5><dl>${row('Flèches', 'Déplacer d’un pas de grille (Maj : 4 pas)')}${row('R', 'Tourner la salle d’un quart de tour (Maj+R : l’autre sens)')}${row('Double-clic', 'Renommer l’élément')}${row('Alt', 'En glissant une salle : sans alignement')}${row('Ctrl+D', 'Dupliquer')}${row('Suppr', 'Supprimer')}${row('Ctrl+Z', 'Annuler')}${row('Ctrl+Maj+Z', 'Rétablir')}${row('Ctrl+S', 'Enregistrer')}</dl>
      <h5>Couloirs</h5><dl>${row('Clic-droit', 'Poser une porte, ajouter un coude, retirer un côté')}${row('Alt+clic', 'sur un coude : le supprimer')}${row('Maj+clic', 'sur un côté : le retirer')}</dl></div>`;
    document.body.append(box);
  }
  document.addEventListener('click', e => { if(e.target.closest?.('[data-ed-hlpclose]')) document.querySelector('.ed-help')?.remove(); });

  // Pas de boîte de dialogue du navigateur : on demande une seconde confirmation dans la barre.
  function confirmLeave(){
    if(Ed.leaveArmed){ Ed.leaveArmed = false; return true; }
    Ed.leaveArmed = true;
    status('Tes dernières modifications ne sont pas encore parties au serveur : clique encore pour quitter sans elles.', 'warn');
    setTimeout(() => { Ed.leaveArmed = false; }, 4000);
    return false;
  }
  window.addEventListener('beforeunload', e => { if(Ed.on && Co.pending()){ e.preventDefault(); e.returnValue = ''; } });
  // page quittée mais gardée en mémoire par le navigateur : on disparaît pour les autres, et on recharge au retour
  window.addEventListener('pagehide', () => { if(Ed.on) Co.close(); });
  window.addEventListener('pageshow', e => { if(e.persisted && Ed.on) location.reload(); });

  // ---------------------------------------------------------------- Rendu
  const baseRender = window.renderAll;
  const baseSelect = window.selectItem;
  let frame = 0;
  function rerender(){
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => { roomDoorsCache.clear(); window.renderAll(); });
  }
  window.renderAll = function(){ baseRender(); if(Ed.on){ decorate(); refreshTool(); } window.FoxRoomEditor?.changed(); };
  window.selectItem = function(id, kind){ baseSelect(id, kind); if(Ed.on){ showForm(); rerender(); } };

  const NS = 'http://www.w3.org/2000/svg';
  function layer(svg, cls, html, before = null){
    const g = document.createElementNS(NS, 'g');
    g.setAttribute('class', cls); g.innerHTML = html; svg.insertBefore(g, before);
    return g;
  }
  // Tout est modifiable en même temps : couloirs sous les salles, poignées et caméras par-dessus.
  function decorate(){
    decorateCorridors();
    decorateCameras();
    decoratePeers();
    decorateIssues();
    if(Ed.newRect){
      const n = Ed.newRect, svg = document.getElementById(`svg-${n.floor.level}`);
      if(svg) layer(svg, 'ed-handles', `<rect class="ed-newrect" x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}"/>
          <text class="ed-newrect-txt" x="${n.x + n.w / 2}" y="${n.y + n.h / 2 + 4}" text-anchor="middle">${n.w} × ${n.h}</text>`);
    }
    const sel = selected();
    if(!sel || sel.kind !== 'room') return;
    const svg = document.getElementById(`svg-${sel.floor.level}`);
    if(!svg) return;
    const r = sel.obj, u = unit(svg), s = 9 * u, b = 10 * u;   // tailles en pixels écran, quel que soit le zoom
    // salle découpée : sa forme se modifie dans l'éditeur de salle, ici on la déplace seulement
    const P = absPoly(r), wallsH = '';
    if(r.contour){
      let h = `<path class="ed-outline" d="${P.map(([x, y], i) => `${i ? 'L' : 'M'} ${x} ${y}`).join(' ')} Z"/>` + wallsH;
      if(Ed.drag?.moved && Ed.drag.obj === r){
        const txt = `${r.w} × ${r.h}`, w = (txt.length * 7 + 14) * u, cx = r.x + r.w / 2, y = r.y + r.h + 8 * u;
        h += `<rect class="ed-size-bg" x="${cx - w / 2}" y="${y}" width="${w}" height="${20 * u}" rx="${4 * u}"/><text class="ed-size" x="${cx}" y="${y + 14 * u}" font-size="${12 * u}" text-anchor="middle">${txt}</text>`;
      }
      layer(svg, 'ed-handles', `<g${rotAttr(r)}>${h}</g>`); return;
    }
    const corners = {nw: [r.x, r.y], ne: [r.x + r.w, r.y], sw: [r.x, r.y + r.h], se: [r.x + r.w, r.y + r.h]};
    const edges = {n: [r.x, r.y - b / 2, r.w, b], s: [r.x, r.y + r.h - b / 2, r.w, b], w: [r.x - b / 2, r.y, b, r.h], e: [r.x + r.w - b / 2, r.y, b, r.h]};
    let h = `<rect class="ed-outline" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}"/>`
      + Object.entries(edges).map(([k, [x, y, w, hh]]) => `<rect class="ed-edge" data-ed-handle="${k}" x="${x}" y="${y}" width="${w}" height="${hh}"/>`).join('')
      + Object.entries(corners).map(([k, [x, y]]) =>
        `<rect class="ed-handle" data-ed-handle="${k}" x="${x - s/2}" y="${y - s/2}" width="${s}" height="${s}"/>`).join('');
    if(Ed.drag?.moved && Ed.drag.obj === r){
      for(const g of Ed.guides || []) h += `<line class="ed-guide" x1="${g[0]}" y1="${g[1]}" x2="${g[2]}" y2="${g[3]}"/>`;
      const txt = Ed.drag.mode === 'move' ? `${r.x} , ${r.y}` : `${r.w} × ${r.h}`, w = (txt.length * 7 + 14) * u, cx = r.x + r.w / 2, y = r.y + r.h + 8 * u;
      h += `<rect class="ed-size-bg" x="${cx - w / 2}" y="${y}" width="${w}" height="${20 * u}" rx="${4 * u}"/>
        <text class="ed-size" x="${cx}" y="${y + 14 * u}" font-size="${12 * u}" text-anchor="middle">${txt}</text>`;
    }
    layer(svg, 'ed-handles', `<g${rotAttr(r)}>${h + wallsH}</g>`);
  }
  // Nombre de studs pour un pixel écran.
  const unit = svg => 1 / (svg.getScreenCTM()?.a || 1);

  // ---------------------------------------------------------------- Sélection
  function selected(){
    const id = selectedRoomId;
    if(!id) return null;
    if(id.startsWith('cam:')){
      const [, lvl, idx] = id.split(':');
      const floor = floorOf(lvl), obj = floor?.cameras?.[+idx];
      return obj ? {kind: 'cam', floor, obj} : null;
    }
    if(id.startsWith('cov:')){
      const [, lvl, idx] = id.split(':');
      const floor = floorOf(lvl), obj = floor?.covers?.[+idx];
      return obj ? {kind: 'cover', floor, obj} : null;
    }
    if(id.startsWith('corr:')){
      const [, lvl, idx] = id.split(':');
      const floor = floorOf(lvl), obj = floor?.corridors?.[+idx];
      return obj ? {kind: 'corr', floor, obj} : null;
    }
    if(id.startsWith('vent:')){
      const [, lvl, idx] = id.split(':');
      const floor = floorOf(lvl), obj = floor?.vents?.[+idx];
      return obj ? {kind: 'vent', floor, obj} : null;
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
  // Toute nouvelle modification passe par ici : elle efface ce qui pouvait être rétabli.
  function push(h){ Ed.history.push(h); Ed.redo = []; if(Ed.history.length > 2000) Ed.history.shift(); }
  function remember(obj){ push({type: 'edit', obj, before: snapshot(obj)}); }
  function touch(obj){ if(!isHere(obj)) return; if(!Ed.added.has(obj)) Ed.touched.add(obj); refreshBar(); }

  // Applique une étape et renvoie son inverse. « new » dans meta : absent du fichier chargé.
  function applyStep(h){
    if(h.type === 'none') return h;
    if(h.type === 'edit'){
      if(!isHere(h.obj)) return {type: 'none'};   // supprimé par quelqu'un d'autre
      const back = {type: 'edit', obj: h.obj, before: snapshot(h.obj)};
      for(const k of Object.keys(h.obj)) if(!(k in h.before)) delete h.obj[k];
      Object.assign(h.obj, h.before);
      if(!Ed.added.has(h.obj)) Ed.touched.add(h.obj);
      return back;
    }
    const list = h.floor[h.arr];
    if(list.includes(h.obj) !== (h.type === 'add')) return {type: 'none'};
    // effacé du fichier par un enregistrement : le remettre, c'est l'ajouter
    if(!Ed.meta.has(h.obj)) Ed.meta.set(h.obj, {file: fileOfFloor(h.floor), floor: h.floor, arr: h.arr, added: true});
    const isNew = !!Ed.meta.get(h.obj).added;
    if(h.type === 'add'){
      const index = list.indexOf(h.obj);
      if(selectedRoomId === idOf(h.floor, h.arr, h.obj)) selectedRoomId = null;
      list.splice(index, 1);
      if(isNew) Ed.added.delete(h.obj); else { Ed.removed.add(h.obj); Ed.touched.delete(h.obj); }
      return {type: 'remove', obj: h.obj, floor: h.floor, arr: h.arr, index};
    }
    list.splice(h.index, 0, h.obj);
    if(isNew) Ed.added.add(h.obj); else { Ed.removed.delete(h.obj); Ed.touched.add(h.obj); }
    return {type: 'add', obj: h.obj, floor: h.floor, arr: h.arr};
  }
  // Les étapes liées (chain : portes, accès, morceaux) sont défaites ou refaites d'un seul coup.
  function step(from, to){
    if(!from.length || Ed.drag) return;
    const keep = selected(), done = [];
    let h;
    do {                                         // un geste devenu sans objet est sauté
      done.length = 0;
      do { h = from.pop(); if(!h) break; done.push({...applyStep(h), chain: done.length > 0}); } while(h.chain);
    } while(from.length && done.every(d => d.type === 'none'));
    to.push(...done);
    if(keep && keep.floor[ARR[keep.kind]].includes(keep.obj)) selectedRoomId = idOf(keep.floor, ARR[keep.kind], keep.obj);
    else selectedRoomId = null;
    status('');
    refreshBar(); rerender();
    if(selected()) showForm(); else emptyInspector();
  }
  const undo = () => step(Ed.history, Ed.redo), redo = () => step(Ed.redo, Ed.history);
  // Ajout / retrait d'un élément avec son étape d'annulation (chain : défait avec l'étape précédente).
  function addItem(floor, arr, obj, chain = false){
    (floor[arr] ||= []).push(obj);
    Ed.meta.set(obj, {file: fileOfFloor(floor), floor, arr, added: true});
    Ed.added.add(obj);
    push({type: 'add', obj, floor, arr, ...(chain && {chain: true})});
  }
  // ---------------------------------------------------------------- Gabarits de salle
  // Pose le contenu d'un gabarit (cloisons, portes, fenêtres, lumières, éléments) dans une salle, adapté à sa taille.
  // Tout est enchaîné : un seul Ctrl+Z retire le gabarit entier.
  function applyTemplate(floor, room, tpl, et = 0, chainFirst = false){
    const fit = fitTemplate(tpl, room), PRE = {cloisons: 'm', ouvertures: 'p', fenetres: 'f', lumieres: 'l', elements: 'e'}, ids = new Map();
    const used = new Set(TEMPLATE_KINDS.flatMap(k => (floor[k] || []).filter(o => o.salle === room.id).map(o => o.id)));
    const fresh = k => { let id; do id = PRE[k] + Math.random().toString(36).slice(2, 5); while(used.has(id)); used.add(id); return id; };
    let first = !chainFirst, n = 0;
    for(const k of TEMPLATE_KINDS) for(const o of fit[k]){
      const c = {...o, salle: room.id, id: fresh(k)};
      if(o.id) ids.set(o.id, c.id);
      if(c.mur && ids.has(c.mur)) c.mur = ids.get(c.mur);
      if(et) c.et = et; else delete c.et;
      addItem(floor, k, c, !first); first = false; n++;
    }
    roomDoorsCache.clear();
    return n;
  }
  // Gabarits partagés : rangés avec la carte (liste « gabarits » du niveau Surface), enregistrés et versionnés comme le reste
  const templateFloor = () => FLOORS[0];
  const templates = () => templateFloor().gabarits || [];
  function saveTemplate(floor, room, et, nom){
    const strip = o => { const c = {...o}; delete c.salle; delete c.et; return c; };
    const t = {id: 'g' + Date.now().toString(36), nom, w: room.w, h: room.h};
    for(const k of TEMPLATE_KINDS) t[k] = (floor[k] || []).filter(o => o.salle === room.id && (o.et || 0) === et).map(strip);
    addItem(templateFloor(), 'gabarits', t);
    return t;
  }
  function removeTemplate(t){ removeItem(templateFloor(), 'gabarits', t); }
  function removeItem(floor, arr, obj, chain = false){
    const list = floor[arr], index = list.indexOf(obj); if(index < 0) return;
    list.splice(index, 1);
    if(Ed.added.has(obj)) Ed.added.delete(obj); else { Ed.removed.add(obj); Ed.touched.delete(obj); }
    push({type: 'remove', obj, floor, arr, index, ...(chain && {chain: true})});
  }
  // Intérieur d'une salle (éditeur de salle) : cloisons et ouvertures, rangées à l'étage avec le code de la salle.
  const INSIDE = ['cloisons', 'ouvertures', 'fenetres', 'lumieres', 'elements'];
  const insideOf = (floor, id) => INSIDE.flatMap(arr => (floor[arr] || []).filter(o => o.salle === id).map(obj => ({arr, obj})));
  // Pour l'éditeur de salle (editor/room-editor.js) : mêmes modifications, même annulation, même enregistrement.
  Ed.api = {remember, touch, undo, redo, status, isHere,
    // forme des salles, modifiée depuis l'éditeur de salle
    shape: {rawPoly: o => rawPoly(o), absPoly: o => absPoly(o), plus: (...a) => wallPlus(...a), drag: (...a) => wallDragMove(...a), finish(o, cx, cy){ finishContour(o); if(cx !== undefined) rebaseRoom(o, cx, cy); roomDoorsCache.clear(); touch(o); rerender(); refreshPanel(); },
      rect(o){ if(!o.contour) return; remember(o); delete o.contour; touch(o); roomDoorsCache.clear(); rerender(); refreshPanel(); },
      moved(){ roomDoorsCache.clear(); }}, get interiors(){ return INTERIOR_LABELS; }, addItem, removeItem, applyTemplate, templates, saveTemplate, removeTemplate, co: () => Co,
    chainLast(){ const h = Ed.history[Ed.history.length - 1]; if(h) h.chain = true; }, rerender: () => rerender(), save: () => openSave(),
    refresh(){ refreshBar(); rerender(); if(selected()) showForm(); else emptyInspector(); }};

  document.addEventListener('keydown', e => {
    if(!Ed.on) return;
    const field = document.activeElement, typing = /^(INPUT|TEXTAREA|SELECT)$/.test(field?.tagName);
    const ctrl = e.ctrlKey || e.metaKey, key = e.key.toLowerCase();
    // champ de réglage intact (il prend le focus à la création) : Ctrl+Z annule sur la carte, pas dans le champ
    if(ctrl && (key === 'z' || key === 'y') && field?.matches?.('[data-ed-field]') && (field.tagName === 'SELECT' || field.type === 'checkbox' || field.value === field.defaultValue)){
      e.preventDefault(); field.blur(); if(key === 'y' || e.shiftKey) redo(); else undo(); return;
    }
    if(ctrl && key === 's'){ e.preventDefault(); document.activeElement?.blur?.(); openSave(); return; }
    if(ctrl && !typing && (key === 'y' || key === 'z')){ e.preventDefault(); if(key === 'y' || e.shiftKey) redo(); else undo(); return; }
    if(ctrl && !typing && key === 'd'){ e.preventDefault(); if(selected()) duplicateSelected(); return; }
    if(e.key === 'Escape'){
      const open = document.querySelector('.ed-menu') || document.querySelector('.ed-help') || Ed.bar.querySelector('.ed-save:not([hidden]), .ed-leave:not([hidden])');
      if(open?.matches('.ed-save, .ed-leave')) open.hidden = true;
      else if(open) open.remove();
      else if(typing) document.activeElement.blur();
      else if(Ed.tool !== 'select') setTool('select');
      else if(selectedRoomId) deselect();
      return;
    }
    if(Ed.drawing && e.key === 'Enter'){ e.preventDefault(); finishDrawing(); return; }
    if(typing || ctrl || e.altKey) return;
    const tool = TOOLS.find(t => t[1].toLowerCase() === key);
    if(tool){ e.preventDefault(); setTool(tool[0]); return; }
    if(key === '/'){ e.preventDefault(); $('.ed-find', Ed.bar).focus(); return; }
    if(key === '?'){ toggleHelp(); return; }
    if(key === ' ' && !/^(BUTTON|A|SUMMARY)$/.test(document.activeElement?.tagName)){ e.preventDefault(); Ed.space = true; document.body.classList.add('ed-space'); return; }
    if('+=-0'.includes(key) && zoomState[activeView]){
      if(key === '0') Object.assign(zoomState[activeView], {s: 1, x: 0, y: 0}), applyZoom(activeView);
      else zoomAtCenter(activeView, zoomState[activeView].s * (key === '-' ? 1 / 1.3 : 1.3));
      rerender(); return;
    }
    if(key === 'r' && selected()){ e.preventDefault(); rotateSelected(e.shiftKey ? -90 : 90); return; }
    if((e.key === 'Delete' || e.key === 'Backspace') && selected()){ e.preventDefault(); removeSelected(); return; }
    const arrows = {ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1]};
    if(!typing && arrows[e.key] && selected()){
      e.preventDefault();
      const {obj} = selected(), [dx, dy] = arrows[e.key], step = e.shiftKey ? Ed.grid * 4 : Ed.grid;
      remember(obj);
      const {kind, floor} = selected();
      if(kind === 'vent') obj.d = pathText(parsePath(obj.d).map(sub => sub.map(p => ({x: p.x + dx * step, y: p.y + dy * step}))));
      else if(kind === 'corr'){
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

  const endSpace = () => { Ed.space = false; document.body.classList.remove('ed-space'); };
  document.addEventListener('keyup', e => { if(e.key === ' ') endSpace(); });
  window.addEventListener('blur', endSpace);

  const INTERIOR_LABELS = {none: 'Volume libre', offices: 'Bureaux', meeting: 'Salle de réunion', desk: 'Accueil', control: 'Salle de contrôle',
    barracks: 'Dortoir', lockers: 'Vestiaires', cafe: 'Cafétéria', medical: 'Soins', surgical: 'Bloc opératoire', lab: 'Laboratoire',
    chamber: 'Chambre de confinement', cells: 'Bloc de cellules', brig: 'Cellules de détention', interrog: 'Interrogatoire', armory: 'Armurerie',
    range: 'Stand de tir', racks: 'Salle serveurs', pipes: 'Local technique', reactor: 'Réacteur', crates: 'Entrepôt', bunker: 'Bunker',
    arena: 'Arène', airlock: 'Sas', tower: 'Tour de guet', gate: 'Poste routier (plein air)', parking: 'Parking (plein air)', helipad: 'Héliport (plein air)'};
  const ARR = {room: 'rooms', door: 'doors', corr: 'corridors', vent: 'vents', cam: 'cameras', cover: 'covers'};
  const isPath = k => k === 'corr' || k === 'vent';
  const VENT_W = 4;                              // épaisseur d'un conduit pour le tracé (les conduits n'ont pas de largeur)
  const widthOf = o => +o.w || VENT_W;
  function idOf(floor, arr, obj){
    if(arr === 'corridors') return `corr:${floor.level}:${floor.corridors.indexOf(obj)}`;
    if(arr === 'vents') return `vent:${floor.level}:${floor.vents.indexOf(obj)}`;
    if(arr === 'cameras') return `cam:${floor.level}:${floor.cameras.indexOf(obj)}`;
    if(arr === 'covers') return `cov:${floor.level}:${floor.covers.indexOf(obj)}`;
    return arr === 'doors' ? `door:${floor.level}:${floor.doors.indexOf(obj)}` : obj.id;
  }
  function select(id, kind){ if(isPath(kind)) selectCorr(id); else if(kind === 'cam' || kind === 'cover') selectCam(id); else selectItem(id, kind); }

  function duplicateSelected(){
    const sel = selected(); if(!sel) return;
    const copy = snapshot(sel.obj);
    if(isPath(sel.kind)) copy.d = pathText(parsePath(copy.d).map(sub => sub.map(p => ({x: p.x + 20, y: p.y + 20}))));
    else { copy.x += 20; copy.y += 20; }
    const arr = ARR[sel.kind];
    if(arr === 'cameras') copy.label = nextCamLabel(copy.label);
    if(arr === 'rooms'){
      const ids = new Set(ALL_FLOORS.flatMap(f => f.rooms.map(r => r.id)));
      let n = 2; while(ids.has(`${sel.obj.id}-${n}`)) n++;
      copy.id = `${sel.obj.id}-${n}`;
      if(copy.code) copy.code = `${copy.code}-${n}`;
    }
    addItem(sel.floor, arr, copy);
    if(arr === 'rooms') for(const it of insideOf(sel.floor, sel.obj.id)) addItem(sel.floor, it.arr, {...snapshot(it.obj), salle: copy.id}, true);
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
    push({type: 'remove', obj: sel.obj, floor: sel.floor, arr, index});
    if(sel.kind === 'room') for(const it of insideOf(sel.floor, sel.obj.id)) removeItem(sel.floor, it.arr, it.obj, true);
    selectedRoomId = null; emptyInspector();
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
    const touch = e.pointerType === 'touch';
    Ed.tap = null;
    if(touch){
      if(pointers.size) return;                // deuxième doigt pendant un déplacement de la vue : pincement
      if(Ed.drag){                             // deuxième doigt, le premier tenait un élément
        if(Ed.drag.moved || Ed.drag.type === 'newroom') return e.stopPropagation();
        Ed.drag = null; return startGesture(svg.closest('.svg-wrap'), Ed.finger);
      }
      Ed.finger = {pointerId: e.pointerId, clientX: e.clientX, clientY: e.clientY, still: true};
    } else Ed.finger = null;
    if(document.activeElement !== document.body) document.activeElement?.blur?.();   // valide le champ en cours de saisie
    Ed.idle = null;
    if(Ed.space) return;                       // Espace : on déplace la vue
    if(Ed.drawing) return corrPointerDown(e, svg);
    if(Ed.placingCam || Ed.placingCov) return camPointerDown(e, svg);
    if(Ed.placing) return placePointerDown(e, svg);
    const on = q => e.target.closest(q);
    if(on('[data-ed-issue]')) return;
    status('');
    if(touch){                                 // au doigt, on ne déplace que ce qui est déjà sélectionné ; sinon on déplace la vue
      const cam = on('[data-ed-cam]')?.getAttribute('data-ed-cam'), corr = on('[data-ed-corr]')?.getAttribute('data-ed-corr');
      const other = on('.door-group')?.dataset.door ?? on('.room-group')?.dataset.room;
      if(cam && cam !== selectedRoomId){ Ed.tap = () => selectCam(cam); return; }
      if(!cam && corr && corr !== selectedRoomId){ Ed.tap = () => selectCorr(corr); return; }
      if(!cam && !corr && other && other !== selectedRoomId && !on('[data-ed-handle],[data-ed-rot]')) return;
    }
    if(on('[data-ed-rot],[data-ed-cam],[data-ed-cover],[data-ed-covrs]')) return camPointerDown(e, svg);
    if(on('[data-rdoor]') && !touch) return roomDoorPointerDown(e, svg, on('[data-rdoor]').getAttribute('data-rdoor'));
    if(on('[data-ed-rlink]') && !touch) return roomLinkPointerDown(e, svg, on('[data-ed-rlink]').getAttribute('data-ed-rlink'));
    if(on('[data-ed-corr],[data-ed-seg],[data-ed-end],[data-ed-mid],[data-ed-pt]')) return corrPointerDown(e, svg);
    if(!on('[data-ed-handle],.room-group,.door-group,.core-group')) Ed.idle = {x: e.clientX, y: e.clientY};   // clic dans le vide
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
      start: p, orig: {x: sel.obj.x, y: sel.obj.y, w: sel.obj.w, h: sel.obj.h}, origAbs: sel.kind === 'room' ? absPoly(sel.obj) : null, moved: false};
  }, true);

  window.addEventListener('pointermove', e => {
    if(Ed.drawing){ drawingHover(e); }
    const d = Ed.drag; if(!d) return;
    if(Ed.finger){                             // un doigt tremble toujours un peu
      if(e.pointerId !== Ed.finger.pointerId) return;
      if(Ed.finger.still && Math.hypot(e.clientX - Ed.finger.clientX, e.clientY - Ed.finger.clientY) < 8) return;
      Ed.finger.still = false;
    }
    if(e.isTrusted && !(e.buttons & 1)) return endDrag();   // bouton relâché hors de la fenêtre
    const svg = document.getElementById(d.svgId); if(!svg) return;
    if(d.type === 'corr') return corrDragMove(d, svgPoint(svg, e));
    if(d.type === 'cam') return camDragMove(d, svgPoint(svg, e));
    if(d.type === 'rdoor') return roomDoorMove(d, svgPoint(svg, e));
    if(d.type === 'rlink') return roomLinkMove(d, svgPoint(svg, e));
    if(d.type === 'newroom') return newRoomMove(d, svgPoint(svg, e));
    const p = svgPoint(svg, e), dx = p.x - d.start.x, dy = p.y - d.start.y;
    d.dx = dx; d.dy = dy;
    if(!d.moved){ if(Math.hypot(dx, dy) < 3) return; d.moved = true;
      d.net = d.room && !d.mode.startsWith('wall:') ? linkRoom(d.floor, d.obj) : null;
      remember(d.obj); if(d.net) rememberRoom(d.net);
    }
    const o = d.orig, r = d.obj, MIN = 10;
    if(d.door) putDoor(d.floor, r, {x: o.x + dx, y: o.y + dy});
    else if(d.mode === 'move'){ r.x = snap(o.x + dx); r.y = snap(o.y + dy); align(d, e, svg); }
    else if(r.angle && d.room){                                 // salle tournée : on tire dans son repère, le côté opposé reste en place
      const [cx, cy] = [o.x + o.w / 2, o.y + o.h / 2], a = -r.angle * Math.PI / 180, lx = dx * Math.cos(a) - dy * Math.sin(a), ly = dx * Math.sin(a) + dy * Math.cos(a);
      r.x = o.x; r.y = o.y;
      if(d.mode.includes('w')){ r.w = Math.max(MIN, snap(o.w - lx)); r.x = o.x + o.w - r.w; }
      if(d.mode.includes('e')) r.w = Math.max(MIN, snap(o.w + lx));
      if(d.mode.includes('n')){ r.h = Math.max(MIN, snap(o.h - ly)); r.y = o.y + o.h - r.h; }
      if(d.mode.includes('s')) r.h = Math.max(MIN, snap(o.h + ly));
      rebaseRoom(r, cx, cy); syncDim(r);
    }
    else if(d.mode.startsWith('wall:')){ if(!wallDragMove(d, dx, dy)) return; roomDoorsCache.clear(); }
    else {
      if(d.mode.includes('w')){ const x = Math.min(snap(o.x + dx), o.x + o.w - MIN); r.w = o.x + o.w - x; r.x = x; }
      if(d.mode.includes('e')) r.w = Math.max(MIN, snap(o.x + o.w + dx) - o.x);
      if(d.mode.includes('n')){ const y = Math.min(snap(o.y + dy), o.y + o.h - MIN); r.h = o.y + o.h - y; r.y = y; }
      if(d.mode.includes('s')) r.h = Math.max(MIN, snap(o.y + o.h + dy) - o.y);
      align(d, e, svg);
      syncDim(r);
    }
    if(d.net) followRoom(d.net, r);
    touch(r); rerender(); syncForm();
  });
  const endDrag = () => {
    if(Ed.drag?.type === 'corr' && Ed.drag.moved) corrDragEnd(Ed.drag);
    if(Ed.drag?.type === 'newroom'){ const d = Ed.drag; Ed.drag = null; return newRoomEnd(d); }
    const moved = Ed.drag?.moved;
    if(moved && Ed.drag.mode?.startsWith?.('wall:')){ finishContour(Ed.drag.obj); roomDoorsCache.clear(); }
    if(moved){ Ed.blockClick = true; setTimeout(() => { Ed.blockClick = false; }, 0); }
    Ed.drag = null;
    Ed.guides = null;
    if(!Ed.on || !moved) return;
    const sel = selected();                     // la fiche affichée à droite reprend les nouvelles cotes
    if(sel && (sel.kind === 'room' || sel.kind === 'door')) selectItem(selectedRoomId, sel.kind); else rerender();
  };
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);
  area.addEventListener('click', e => {         // couloir ou caméra touché du doigt
    const tap = Ed.tap; Ed.tap = null;
    if(Ed.on && tap && !suppressClick){ e.stopPropagation(); tap(); }
  }, true);
  document.querySelector('.sheet-x')?.addEventListener('click', () => { if(Ed.on) deselect(); });
  area.addEventListener('click', e => { if(Ed.blockClick){ e.stopPropagation(); Ed.blockClick = false; } }, true);

  area.addEventListener('click', e => {         // clic dans le vide : plus rien de sélectionné
    const i = Ed.idle; Ed.idle = null;
    if(Ed.on && i && selectedRoomId && Math.hypot(e.clientX - i.x, e.clientY - i.y) < 5) deselect();
  });
  // La molette zoome sans touche : à l'édition, le plan tient dans l'écran et ne défile pas.
  area.addEventListener('wheel', e => {
    const wrap = e.target.closest('.svg-wrap'), st = zoomState[wrap?.dataset.wrap];
    if(!Ed.on || !st) return;
    e.preventDefault(); e.stopPropagation(); closeMenu();
    const p = wrapPoint(wrap, e.clientX, e.clientY), dy = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaY;
    zoomAt(wrap.dataset.wrap, st.s * Math.exp(-dy * 0.0016), p.x, p.y);
    rerender();                                 // les poignées gardent leur taille à l'écran
  }, {passive: false, capture: true});

  // Alignement : le bord (ou le coin) déplacé se cale sur les bords des autres salles, à 7 px près.
  function align(d, e, svg){
    Ed.guides = null;
    if(e.altKey || d.obj.angle) return;
    const r = d.obj, tol = 7 * unit(svg), out = [], MIN = 10;
    for(const [p, l, q, m] of [['x', 'w', 'y', 'h'], ['y', 'h', 'x', 'w']]){
      const low = p === 'x' ? 'w' : 'n', high = p === 'x' ? 'e' : 's', move = d.mode === 'move';
      const raw = d.orig[p] + (p === 'x' ? d.dx : d.dy), mine = [];
      if(move) mine.push([raw, 0], [raw + r[l], r[l]]);
      else if(d.mode.includes(low)) mine.push([raw, 0]);
      else if(d.mode.includes(high)) mine.push([raw + d.orig[l], 1]);
      let best = null;
      for(const [v, off] of mine) for(const o of d.floor.rooms){ if(o === r || o.angle) continue;
        for(const at of [o[p], o[p] + o[l]]){
          const gap = Math.abs(at - v), far = Math.hypot(o.x + o.w / 2 - r.x - r.w / 2, o.y + o.h / 2 - r.y - r.h / 2);
          if(gap <= tol && far < 600 && (!best || gap < best.gap - .01 || (gap < best.gap + .01 && far < best.far))) best = {gap, far, at, off, o};
        }
      }
      if(!best) continue;
      if(move) r[p] = best.at - best.off;
      else if(best.off === 0){ const end = d.orig[p] + d.orig[l]; if(end - best.at < MIN) continue; r[p] = best.at; r[l] = end - best.at; }
      else { if(best.at - d.orig[p] < MIN) continue; r[l] = best.at - d.orig[p]; }
      out.push([p, best, q, m]);
    }
    if(out.length) Ed.guides = out.map(([p, {at, o}, q, m]) => {
      const a = Math.min(r[q], o[q]), b = Math.max(r[q] + r[m], o[q] + o[m]);
      return p === 'x' ? [at, a, at, b] : [a, at, b, at];
    });
  }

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
  const WALL_GAP = 8 * mapScale();
  function wallEnd(r, pt, nb){
    const ax = pt.x === nb.x ? 'y' : pt.y === nb.y ? 'x' : null; if(!ax || pt[ax] === nb[ax]) return null;
    const al = ax === 'y' ? 'x' : 'y', size = {x: 'w', y: 'h'};
    if(Array.isArray(r.contour)){
      // salle découpée : on cherche le vrai mur en face du bout de couloir (même au fond d'une encoche)
      for(const w of roomWalls(r)){
        if(ax === 'y' ? w.y1 !== w.y2 : w.x1 !== w.x2) continue;
        const line = ax === 'y' ? w.y1 : w.x1, lo = ax === 'y' ? w.x1 : w.y1, hi = ax === 'y' ? w.x2 : w.y2;
        if(pt[al] <= lo + 2 || pt[al] >= hi - 2 || Math.abs(pt[ax] - line) > WALL_GAP) continue;
        const far = w.side === 'sud' || w.side === 'est';
        if(far ? nb[ax] > line : nb[ax] < line) return {ax, al, far, off: line - r[ax], lo: lo - r[al], hi: hi - r[al]};
      }
      return null;
    }
    if(pt[al] <= r[al] + 2 || pt[al] >= r[al] + r[size[al]] - 2) return null;
    const lo = r[ax], hi = r[ax] + r[size[ax]];
    if(nb[ax] < lo && Math.abs(pt[ax] - lo) <= WALL_GAP) return {ax, al, far: false};
    if(nb[ax] > hi && Math.abs(pt[ax] - hi) <= WALL_GAP) return {ax, al, far: true};
    return null;
  }
  const wallAt = (r, {ax, far, off}) => r[ax] + (off !== undefined ? off : far ? r[ax === 'x' ? 'w' : 'h'] : 0);

  function linkRoom(floor, room){
    const before = {x: room.x, y: room.y, w: room.w, h: room.h, contour: room.contour}, links = [];
    if(!room.angle) for(const c of floor.corridors || []){   // salle de biais : les couloirs ne s'étirent pas avec elle
      const base = parsePath(c.d).filter(sub => sub.length >= 2), ends = [];
      base.forEach((sub, si) => { for(const first of [true, false]){
        const last = sub.length - 1, hit = wallEnd(before, sub[first ? 0 : last], sub[first ? 1 : last - 1]);
        if(hit) ends.push({...hit, si, first});
      } });
      if(ends.length) links.push({obj: c, d: c.d, base, ends, doors: doorsOn(floor, base)});
    }
    return {before, links};
  }
  function rememberRoom(net){ for(const l of net.links){ rememberDoors([{door: l.obj}]); rememberDoors(l.doors); } }
  // L'accès s'étire tant que la salle reste en face de lui. Dès qu'elle sort de son axe (ou passe de
  // l'autre côté du couloir), il reprend sa place d'origine : un couloir ne court jamais après une salle.
  function followRoom(net, room){
    for(const l of net.links){
      const subs = JSON.parse(JSON.stringify(l.base));
      let moved = false;
      for(const e of l.ends){
        const sub = subs[e.si], last = sub.length - 1, pt = sub[e.first ? 0 : last], nb = sub[e.first ? 1 : last - 1];
        const delta = wallAt(room, e) - wallAt(net.before, e), to = pt[e.ax] + delta;
        const facing = e.lo !== undefined ? pt[e.al] > room[e.al] + e.lo + 2 && pt[e.al] < room[e.al] + e.hi - 2
                                          : pt[e.al] > room[e.al] + 2 && pt[e.al] < room[e.al] + room[e.al === 'x' ? 'w' : 'h'] - 2;
        if(!delta || !facing || (e.far ? to >= nb[e.ax] : to <= nb[e.ax])) continue;
        pt[e.ax] = to; moved = true;
      }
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
      best = {score, x: q.x, y: q.y, horiz, c};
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
    if(lost.length) status(`Plus de couloir sous : ${lost.join(', ')}. Déplace ou supprime ces portes.`, 'warn');
  }

  function selectCorr(id){
    selectedRoomId = id;
    const sel = selected(), insp = document.getElementById('inspector');
    if(sel?.kind === 'vent' && insp) insp.innerHTML = `<h3>Conduit d’aération</h3><p class="ed-hint">Niveau ${esc(sel.floor.level)} · ${esc(sel.obj.label || '')}</p>`;
    else if(sel && insp){
      const kind = {road: 'Route', tunnel: 'Tunnel'}[sel.obj.kind] || 'Couloir piéton';
      insp.innerHTML = `<h3>${kind}</h3><p class="ed-hint">Niveau ${esc(sel.floor.level)} · ${esc(sel.obj.w)} studs de large</p>`;
    }
    showForm(); rerender();
  }

  // Modification d'un couloir en une fois (avec annulation) : fn reçoit les tronçons.
  function editCorr(obj, fn){
    const m = Ed.meta.get(obj), floor = m.floor, links = m.arr === 'vents' ? [] : doorsOn(floor, parsePath(obj.d));
    remember(obj);
    const subs = parsePath(obj.d); fn(subs);
    const clean = cleanSubs(subs);
    if(!clean.length){ Ed.history.pop(); status(m.arr === 'vents' ? 'Le conduit doit garder au moins un segment : utilise « Supprimer ».' : 'Le couloir doit garder au moins un segment : utilise « Supprimer ».', 'err'); return; }
    obj.d = pathText(clean); touch(obj); rerender(); showForm();
    warnOrphans(links, floor);
  }

  // Un couloir coupé en deux donne deux couloirs indépendants.
  function detachParts(sel){
    const parts = splitPath(sel.obj.d, widthOf(sel.obj)), arr = ARR[sel.kind];
    if(parts.length < 2) return;
    sel.obj.d = parts[0];
    for(const d of parts.slice(1)){
      const obj = {...sel.obj, d};
      sel.floor[arr].push(obj);
      Ed.meta.set(obj, {file: fileOfFloor(sel.floor), floor: sel.floor, arr, added: true});
      Ed.added.add(obj);
      push({type: 'add', obj, floor: sel.floor, arr, chain: true});
    }
    refreshBar(); rerender(); showForm();
    if(Ed.status.dataset.kind !== 'warn') status(arr === 'vents' ? 'Conduit coupé : les morceaux sont maintenant indépendants.' : 'Couloir coupé : les morceaux sont maintenant indépendants.', 'ok');
  }

  function corrPointerDown(e, svg){
    const floor = floorOf(svg.id.slice(4)), p = svgPoint(svg, e), t = e.target;
    if(Ed.drawing){
      e.stopPropagation();
      if(Ed.drawing.floor && Ed.drawing.floor !== floor){ status('Termine d’abord le tracé sur son niveau (Entrée) ou annule (Échap).', 'warn'); return; }
      Ed.drawing.floor = floor;
      addDrawPoint(p, t);
      return;
    }
    // un couloir réagit du premier coup : le toucher le sélectionne et saisit le côté sous la souris
    const hit = t.closest('[data-ed-corr]');
    if(hit && hit.getAttribute('data-ed-corr') !== selectedRoomId) selectCorr(hit.getAttribute('data-ed-corr'));
    const sel = selected();
    if(isPath(sel?.kind) && sel.floor === floor){
      const near = hit && nearestSeg(parsePath(sel.obj.d), p);
      const end = t.closest('[data-ed-end]'), seg = t.closest('[data-ed-seg]'), mid = t.closest('[data-ed-mid]'), pt = t.closest('[data-ed-pt]');
      const ids = el => el.getAttribute(el.hasAttribute('data-ed-end') ? 'data-ed-end' : el.hasAttribute('data-ed-pt') ? 'data-ed-pt' : el.hasAttribute('data-ed-seg') ? 'data-ed-seg' : 'data-ed-mid').split(':').map(Number);
      if((pt || end) && e.altKey){ e.stopPropagation(); const [si, pi] = ids(pt || end); editCorr(sel.obj, subs => subs[si].splice(pi, 1)); return; }
      if(seg && e.shiftKey){ e.stopPropagation(); const [si, k] = ids(seg); editCorr(sel.obj, subs => { const sub = subs[si]; subs.splice(si, 1, sub.slice(0, k + 1), sub.slice(k + 1)); }); detachParts(sel); return; }
      if(mid){
        e.stopPropagation(); const [si, k] = ids(mid);
        // pas de nettoyage ici : le point ajouté est sur une ligne droite, il serait aussitôt retiré
        remember(sel.obj);
        const subs = parsePath(sel.obj.d), a = subs[si][k], b = subs[si][k+1], m = midOf(floor, a, b);
        subs[si].splice(k + 1, 0, a.y === b.y ? {x: snap(m.x), y: a.y} : a.x === b.x ? {x: a.x, y: snap(m.y)} : {x: snap(m.x), y: snap(m.y)});
        sel.obj.d = pathText(subs); touch(sel.obj); rerender(); showForm();
        status('Point ajouté : glisse une des deux moitiés du segment pour faire un décalage.', 'ok');
        return;
      }
      if(end || seg || near){
        e.stopPropagation();
        const subs = parsePath(sel.obj.d);
        if(end){
          const [si, pi] = ids(end), sub = subs[si], n = pi === 0 ? 1 : pi - 1;
          Ed.drag = {type: 'corr', kind: 'end', svgId: svg.id, obj: sel.obj, floor, si, pi, subs, start: p, moved: false,
            horiz: sub[pi].y === sub[n].y && sub[pi].x !== sub[n].x, vert: sub[pi].x === sub[n].x && sub[pi].y !== sub[n].y};
        } else {
          let [si, k] = seg ? ids(seg) : near; const sub = subs[si], a = sub[k], b = sub[k+1];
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
  }
  // Côté du tracé le plus proche d'un point : [tronçon, segment].
  function nearestSeg(subs, p){
    let best = null, min = Infinity;
    subs.forEach((sub, si) => { for(let k = 0; k < sub.length - 1; k++){
      const a = sub[k], b = sub[k+1], L = (b.x - a.x) ** 2 + (b.y - a.y) ** 2 || 1;
      const t = Math.max(0, Math.min(1, ((p.x - a.x) * (b.x - a.x) + (p.y - a.y) * (b.y - a.y)) / L));
      const dist = Math.hypot(p.x - a.x - t * (b.x - a.x), p.y - a.y - t * (b.y - a.y));
      if(dist < min){ min = dist; best = [si, k]; }
    } });
    return best;
  }
  // Place du « + » d'un segment : au milieu, ou décalé si une porte s'y trouve.
  function midOf(floor, a, b){
    const at = f => ({x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f});
    return [.5, .35, .65, .2, .8].map(at).find(m => !(floor.doors || []).some(d => Math.hypot(d.x - m.x, d.y - m.y) < 20)) || at(.5);
  }

  function corrDragMove(d, p){
    const dx = p.x - d.start.x, dy = p.y - d.start.y;
    if(!d.moved){ if(Math.hypot(dx, dy) < 3) return; 
      d.moved = true;
      const segs = d.kind === 'seg' ? [[d.si, d.k]] : [];
      d.own = linkBranches(d.subs, d.subs, widthOf(d.obj), segs, d.si);   // autres tronçons du même couloir
      d.net = Ed.meta.get(d.obj)?.arr === 'vents' ? {before: d.subs, doors: [], branches: []} : linkCorridor(d.floor, d.obj, d.subs, segs);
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
  function startDrawing(arr = 'corridors'){
    const sel = selected();
    const floor = isPath(sel?.kind) ? sel.floor : (activeView !== 'all' ? floorOf(activeView) : null);
    Ed.drawing = {floor, pts: [], extend: null, arr};
    document.body.classList.add('ed-drawing');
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
    if(!dr.pts.length && end && sel && ARR[sel.kind] === dr.arr){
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
    const vent = dr.arr === 'vents';
    if(pts.length < 2){ status(`${vent ? 'Conduit' : 'Couloir'} annulé : il faut au moins deux points.`, 'warn'); rerender(); return; }
    if(dr.extend){
      const {obj, si, pi} = dr.extend;
      editCorr(obj, subs => { const add = pts.slice(1); if(pi === 0) subs[si].unshift(...add.reverse()); else subs[si].push(...add); });
      status(vent ? 'Conduit prolongé.' : 'Couloir prolongé.', 'ok');
      return;
    }
    if(vent){
      const obj = {d: pathText([pts]), label: 'Conduit d’aération'};
      (dr.floor.vents ||= []).push(obj);
      Ed.meta.set(obj, {file: fileOfFloor(dr.floor), floor: dr.floor, arr: 'vents', added: true});
      Ed.added.add(obj);
      push({type: 'add', obj, floor: dr.floor, arr: 'vents'});
      refreshBar();
      selectCorr(idOf(dr.floor, 'vents', obj));
      status('Conduit créé. Donne-lui un nom dans l’inspecteur.', 'ok');
      return;
    }
    const obj = {d: pathText([pts]), w: 24};
    (dr.floor.corridors ||= []).push(obj);
    Ed.meta.set(obj, {file: fileOfFloor(dr.floor), floor: dr.floor, arr: 'corridors', added: true});
    Ed.added.add(obj);
    push({type: 'add', obj, floor: dr.floor, arr: 'corridors'});
    refreshBar();
    selectCorr(idOf(dr.floor, 'corridors', obj));
    status('Couloir créé (24 studs). Ajuste sa largeur et son type dans l’inspecteur.', 'ok');
  }
  area.addEventListener('dblclick', e => {
    if(!Ed.on || !e.target.closest('.canvas-area')) return;
    e.stopPropagation();                         // pas de retour au zoom 100 %
    if(Ed.drawing) finishDrawing();
  }, true);
  // Double-clic sur un élément : le renommer. Compté ici, car le plan est redessiné entre les deux clics
  // et le navigateur n'envoie alors pas « dblclick ».
  let lastTap = null;
  area.addEventListener('pointerup', e => {
    const sel = Ed.on && Ed.tool === 'select' && !Ed.space && e.button === 0 && e.target.closest('.svg-wrap') && selected();
    const tap = sel && {obj: sel.obj, t: e.timeStamp, x: e.clientX, y: e.clientY}, was = lastTap;
    lastTap = tap || null;
    if(!tap || !was || was.obj !== tap.obj || tap.t - was.t > 400 || Math.hypot(tap.x - was.x, tap.y - was.y) > 5) return;
    lastTap = null;
    focusField({room: 'name', door: 'badge', corr: 'w', vent: 'label', cam: 'label'}[sel.kind]);
  });

  function decorateCorridors(){
    const sel = selected();
    area.querySelectorAll('svg.blueprint[id^="svg-"]').forEach(svg => {
      const floor = floorOf(svg.id.slice(4)); if(!floor) return;
      const u = unit(svg), hs = 9 * u;
      let low = '', h = '';                      // low : sous les salles et les portes ; h : poignées
      (floor.corridors || []).forEach((c, i) => {
        low += `<path class="ed-corr-hit" data-ed-corr="corr:${floor.level}:${i}" d="${c.d}" stroke-width="${Math.max(c.w, 10)}"/>`;
      });
      (floor.vents || []).forEach((c, i) => {
        low += `<path class="ed-corr-hit" data-ed-corr="vent:${floor.level}:${i}" d="${c.d}" stroke-width="10"><title>${esc(c.label || 'Conduit')}</title></path>`;
      });
      if(isPath(sel?.kind) && sel.floor === floor){
        const c = sel.obj, subs = parsePath(c.d), cw = sel.kind === 'vent' ? 10 : c.w;
        low += `<path class="ed-corr-sel" d="${c.d}" stroke-width="${cw}"/>`;
        subs.forEach((sub, si) => {
          for(let k = 0; k < sub.length - 1; k++){
            const a = sub[k], b = sub[k+1], cur = a.y === b.y ? 'ns-resize' : a.x === b.x ? 'ew-resize' : 'move';
            low += `<line class="ed-seg" data-ed-seg="${si}:${k}" x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke-width="${Math.max(cw, 10)}" style="cursor:${cur}"/>`;
            const m = midOf(floor, a, b);
            if(Math.hypot(b.x - a.x, b.y - a.y) > 6 * hs) h += `<g class="ed-mid" data-ed-mid="${si}:${k}" transform="translate(${m.x} ${m.y}) scale(${u})"><title>Ajouter un coude</title><circle r="8"/><path d="M -4 0 H 4 M 0 -4 V 4"/></g>`;
          }
          sub.forEach((pt, pi) => {
            const isEnd = pi === 0 || pi === sub.length - 1;
            h += isEnd
              ? `<circle class="ed-end" data-ed-end="${si}:${pi}" cx="${pt.x}" cy="${pt.y}" r="${7 * u}"/>`
              : `<rect class="ed-pt" data-ed-pt="${si}:${pi}" x="${pt.x - hs / 2}" y="${pt.y - hs / 2}" width="${hs}" height="${hs}"/>`;
          });
        });
      }
      const dr = Ed.drawing;
      if(dr && dr.floor === floor && dr.pts.length){
        const pts = Ed.hover ? [...dr.pts, Ed.hover] : dr.pts;
        h += `<path class="ed-preview" id="ed-preview-${floor.level}" d="${pathText([pts])}" stroke-width="${dr.arr === 'vents' ? VENT_W : 24}"/>`
          + dr.pts.map(p => `<circle class="ed-end" cx="${p.x}" cy="${p.y}" r="${6 * u}"/>`).join('');
      }
      layer(svg, 'ed-corr-layer', low, svg.querySelector(':scope > .room-group, :scope > .layer-room-doors, :scope > .layer-security'));
      if(h) layer(svg, 'ed-corr-layer', h);
    });
  }

  // ---------------------------------------------------------------- Nouvelle salle / nouvelle porte
  // Accès et hauteur sous plafond proposés selon la catégorie (modifiables ensuite).
  const CAT_DEFAULTS = {
    admin: {clr: 'L1', height: 20}, cdc: {clr: 'CD', height: 20}, sec: {clr: 'L2', height: 20}, log: {clr: 'LOG', height: 22},
    med: {clr: 'MED', height: 20}, lab: {clr: 'L2', height: 22}, light: {clr: 'L2', height: 20}, medium: {clr: 'L3', height: 24},
    heavy: {clr: 'L4', height: 28}, tech: {clr: 'ING', height: 22}, surf: {clr: 'L1', height: 20}, hook: {clr: 'L1', height: 20},
  };
  // ---------------------------------------------------------------- Forme des salles (L, U…)
  // Contour libre à angles droits, modifié sur la carte : + au milieu d'un mur pour le couper en deux, puis on tire chaque mur.
  function shapeBlock(o){
    const shaped = !!o.contour;
    return `<div class="ed-wide ed-shape"><span>Forme : <b>${esc(shapeName(o))}</b>${shaped ? ` · emprise ${o.w} × ${o.h}` : ''}</span>
      <span class="ed-hint">Dans l’<b>éditeur de salle</b> : <b>+</b> au milieu d’un mur pour le couper en deux, puis tire chaque morceau de mur pour former un L, un U, un décrochement…</span>
      ${shaped ? '<button class="ed-btn" data-ed-act="rect" title="Revenir au rectangle de l’emprise">Redevenir un rectangle</button>' : ''}</div>`;
  }
  // ---------------------------------------------------------------- Rotation
  const normAngle = v => { const a = Math.round((((Number(v) || 0) % 360 + 540) % 360 - 180) * 100) / 100; return a === -180 ? 180 : a; };
  const quarter = (floor, o) => turnRoom(o, insideOf(floor, o.id));
  function rotateSelected(deg){
    const sel = selected(); if(!sel) return;
    const o = sel.obj;
    if(sel.kind === 'room') return setAngle(sel.floor, o, (o.angle || 0) + deg);
    if(sel.kind === 'cover'){ remember(o); [o.x, o.y, o.w, o.h] = [o.x + (o.w - o.h) / 2, o.y + (o.h - o.w) / 2, o.h, o.w]; touch(o); rerender(); refreshPanel(); return; }
    status('R tourne une salle ou une couverture.', 'warn');
  }
  // Angle voulu sur la carte : un quart de tour est appliqué aux données (la salle reste droite), le reste est gardé dans o.angle
  function setAngle(floor, o, want){
    const a = normAngle(want), old = o.angle || 0; if(a === old) return;
    const had = (roomDoorsOf(floor)[o.id] || []).length, links = roomLinks(floor).filter(l => !l.err && (l.a === o || l.b === o)).length;
    remember(o);
    if(a % 90 === 0){
      for(const it of insideOf(floor, o.id)){ remember(it.obj); Ed.history[Ed.history.length - 1].chain = true; }
      for(let i = (a / 90 + 4) % 4; i > 0; i--) quarter(floor, o);
      for(const it of insideOf(floor, o.id)) touch(it.obj);
      delete o.angle;
    } else o.angle = a;
    touch(o); roomDoorsCache.clear(); rerender(); refreshPanel();
    const lost = links && roomLinks(floor).some(l => l.err && (l.a === o || l.b === o));
    if(lost) status('Salle tournée, mais elle ne touche plus sa voisine : retire ou replace la porte de liaison avant d’enregistrer.', 'warn');
    else if(had && !o.passage && !(roomDoorsOf(floor)[o.id] || []).length) status('Salle tournée, mais aucun couloir n’arrive plus sur ses murs : rapproche-la ou prolonge un couloir.', 'warn');
    else status(o.angle ? `Salle tournée à ${o.angle}°. Son intérieur se dessine toujours droit dans l’éditeur de salle.` : 'Salle tournée, avec tout ce qui est dessiné dedans.', 'ok');
  }
  const angleBlock = o => `<div class="ed-wide ed-shape"><label>Angle exact (°, sens horaire)<input type="number" step="any" min="-180" max="180" data-ed-angle value="${o.angle || 0}"></label>
      <div class="ed-actions"><button class="ed-btn" data-ed-act="turn-l" title="Maj+R">↺ 90°</button><button class="ed-btn" data-ed-act="turn-r" title="R">↻ 90°</button></div>
      <span class="ed-hint">${o.angle ? 'Salle de biais : l’intérieur et les cotes se règlent bâtiment droit. Mets 0 pour la redresser.' : 'R : quart de tour. Après un quart de tour, la salle est de nouveau droite : l’angle revient à 0.'}</span></div>`;
  document.addEventListener('change', e => {
    const inp = e.target.closest?.('[data-ed-angle]'); if(!inp || !Ed.on) return;
    const sel = selected(); if(sel?.kind !== 'room') return;
    if(inp.value === '' || !Number.isFinite(+inp.value)){ inp.value = sel.obj.angle || 0; return; }
    setAngle(sel.floor, sel.obj, +inp.value);
  });
  const rawPoly = o => Array.isArray(o.contour) && o.contour.length >= 4 ? o.contour : roomPoly(o);   // avec les points superposés d'un mur coupé
  const absPoly = (o, pts = rawPoly(o)) => pts.map(([x, z]) => [o.x + x, o.y + z]);
  // Applique un contour donné en coordonnées du plan : l'emprise suit, et l'intérieur dessiné reste à sa place
  function setContour(floor, o, abs, chainIn){
    const xs = abs.map(p => p[0]), ys = abs.map(p => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys);
    const dx = x0 - o.x, dy = y0 - o.y;
    o.x = x0; o.y = y0; o.w = Math.max(...xs) - x0; o.h = Math.max(...ys) - y0;
    o.contour = abs.map(([x, y]) => [x - x0, y - y0]);
    syncDim(o);
    if(dx || dy) for(const it of insideOf(floor, o.id)){
      const t = it.obj;
      if(chainIn && !chainIn.has(t)){ chainIn.add(t); remember(t); Ed.history[Ed.history.length - 1].chain = true; }
      for(const k of ['x', 'x1', 'x2']) if(typeof t[k] === 'number') t[k] = Math.round((t[k] - dx) * 100) / 100;
      for(const k of ['z', 'z1', 'z2']) if(typeof t[k] === 'number') t[k] = Math.round((t[k] - dy) * 100) / 100;
      if(typeof t.pos === 'number' && (t.mur === 'N' || t.mur === 'S')) t.pos = Math.round((t.pos - dx) * 100) / 100;
      if(typeof t.pos === 'number' && (t.mur === 'E' || t.mur === 'O')) t.pos = Math.round((t.pos - dy) * 100) / 100;
      touch(t);
    }
  }
  function finishContour(o){
    if(!o.contour) return;
    const c = cleanPoly(o.contour);
    if(c.length <= 4) delete o.contour; else o.contour = c;
  }
  // + sur un mur : il est coupé en deux en son milieu (deux points superposés), prêts à être tirés
  function wallPlus(floor, o, i, sn = snap){
    const p = rawPoly(o).map(q => [...q]), a = p[i], b = p[(i + 1) % p.length];
    const m = a[1] === b[1] ? [sn((a[0] + b[0]) / 2), a[1]] : [a[0], sn((a[1] + b[1]) / 2)];
    if((m[0] === a[0] && m[1] === a[1]) || (m[0] === b[0] && m[1] === b[1])){ status('Mur trop court pour être coupé.', 'warn'); return; }
    remember(o);
    o.contour = [...p.slice(0, i + 1), m, [...m], ...p.slice(i + 1)];
    touch(o); rerender(); refreshPanel();
    status('Mur coupé en deux : tire un des deux morceaux pour former un décrochement.', 'ok');
  }
  // Sécurité : deux murs parallèles qui se font face restent à MIN_PART studs au moins
  // (pas de bras de salle en fil de fer, pas d'encoche en fente).
  const MIN_PART = 20 * mapScale();
  function tooThin(p){
    const n = p.length, E = p.map((q, i) => [q, p[(i + 1) % n]]);
    for(let i = 0; i < n; i++) for(let j = i + 1; j < n; j++){
      const [a, b] = E[i], [c, e] = E[j], h = a[1] === b[1];
      if(h !== (c[1] === e[1])) continue;
      const k = h ? 0 : 1, o = 1 - k;                                // k : axe le long du mur
      const lo = Math.max(Math.min(a[k], b[k]), Math.min(c[k], e[k])), hi = Math.min(Math.max(a[k], b[k]), Math.max(c[k], e[k]));
      if(hi - lo > 0 && Math.abs(a[o] - c[o]) < MIN_PART) return true;
    }
    return false;
  }
  function wallDragMove(d, dx, dy){
    const r = d.obj, i = +d.mode.slice(5), abs = d.origAbs.map(q => [...q]), n = abs.length, a = abs[i], b = abs[(i + 1) % n];
    const sn = d.snap || snap;
    if(a[1] === b[1]){ const y = sn(a[1] + dy); a[1] = y; b[1] = y; } else { const x = sn(a[0] + dx); a[0] = x; b[0] = x; }
    if(!polyOk(abs)) return false;
    const xs = abs.map(q => q[0]), ys = abs.map(q => q[1]);
    if(Math.max(...xs) - Math.min(...xs) < 10 || Math.max(...ys) - Math.min(...ys) < 10) return false;
    if(tooThin(cleanPoly(abs)) && !tooThin(cleanPoly(d.origAbs))) return false;   // une salle déjà trop fine peut toujours être réparée
    setContour(d.floor, r, abs, d.chainIn ||= new Set());
    return true;
  }
  function startPlacing(kind){
    Ed.placing = kind;
    document.body.classList.add('ed-drawing');
  }
  function cancelPlacing(){
    if(!Ed.placing && !Ed.newRect) return;
    Ed.placing = null; Ed.newRect = null; document.body.classList.remove('ed-drawing'); rerender();
  }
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
    createDoor(floor, p);
  }
  // porte : posée en travers du couloir le plus proche
  function createDoor(floor, p){
    const best = nearestOnCorridor(floor, p, {max: c => Math.max(c.w, 16)});
    if(!best){ status('Clique sur un couloir : une porte se pose toujours en travers d’un couloir.', 'warn'); return; }
    const used = new Set((floor.doors || []).map(d => d.badge));
    const type = Ed.doorType, dt = DOOR_TYPES[type];
    let n = 1; while(used.has(`${dt.short}-${n}`)) n++;
    const obj = {x: best.x, y: best.y, v: best.horiz,
      badge: `${dt.short}-${n}`, clr: 'L1', pos: best.horiz ? 'top' : 'right', type, name: dt.label, note: ''};
    cancelPlacing();
    (floor.doors ||= []).push(obj);
    Ed.meta.set(obj, {file: fileOfFloor(floor), floor, arr: 'doors', added: true});
    Ed.added.add(obj);
    push({type: 'add', obj, floor, arr: 'doors'});
    refreshBar();
    selectItem(idOf(floor, 'doors', obj), 'door');
    status(`${dt.label} « ${obj.badge} » en place. Règle son nom et son accès à droite, et pense à une caméra.`, 'ok');
    focusField('badge');
  }

  // Gabarit de sas : une petite salle traversée par le couloir, un airlock sur chaque mur traversé
  function createSas(floor, p){
    const best = nearestOnCorridor(floor, p, {max: c => Math.max(c.w, 16)});
    if(!best){ status('Clique sur un couloir : un sas se pose en travers d’un couloir.', 'warn'); return; }
    const cw = widthOf(best.c || {}) || 0, mk = 'AIRLOCK_S', R = sasRect(best.x, best.y, best.horiz, mk, cw);
    const id = freeId('SAS');
    const obj = {id, code: id, name: 'Sas', ...R, cat: 'sec', clr: 'L2', dim: `${R.w} × ${R.h} × 14`, interior: 'none',
      passage: true, sas: true, factions: [], rp: [], combat: []};
    addItem(floor, 'rooms', obj);
    applyTemplate(floor, obj, sasTemplate(obj, best.horiz, mk), 0, true);
    refreshBar(); roomDoorsCache.clear(); selectItem(id, 'room'); rerender();
    status(`Sas ${id} posé (${R.w} × ${R.h}) : passages ouverts aux deux bouts, deux cloisons avec un airlock chacune. Ouvre l’éditeur de salle pour le modifier.`, 'ok');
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
    if(!n || n.w < 20 || n.h < 20){ status('Salle trop petite (20 × 20 studs minimum) : recommence avec l’outil Salle.', 'warn'); rerender(); return; }
    createRoom(d.floor, n);
  }
  function createRoom(floor, n){
    const cat = Ed.lastCat || 'admin', id = freeId('NOUV');
    const obj = {id, code: id, name: 'Nouvelle salle', x: n.x, y: n.y, w: n.w, h: n.h, cat, clr: CAT_DEFAULTS[cat].clr,
      dim: `${n.w} × ${n.h} × ${CAT_DEFAULTS[cat].height}`, interior: 'none', factions: [], rp: [], combat: []};
    floor.rooms.push(obj);
    Ed.meta.set(obj, {file: fileOfFloor(floor), floor: floor, arr: 'rooms', added: true});
    Ed.added.add(obj);
    push({type: 'add', obj, floor: floor, arr: 'rooms'});
    refreshBar();
    selectItem(id, 'room');
    roomDoorsCache.clear();
    const doors = roomDoorsOf(floor)[id] || [];
    status(doors.length
      ? `Salle ${id} créée (${n.w} × ${n.h}). Donne-lui un nom et un secteur.`
      : `Salle ${id} créée, mais aucun couloir ne longe ses murs : rapproche-la d’un couloir ou traces-en un.`, doors.length ? 'ok' : 'warn');
    focusField('name');
  }
  function focusField(k){
    setTimeout(() => { const i = document.querySelector(`#inspector [data-ed-field="${k}"]`); i?.focus(); i?.select?.(); }, 50);
  }

  // ---------------------------------------------------------------- Caméras
  // Même règle que tools/validate.js : un checkpoint est filmé par une caméra à moins de 130 studs,
  // tournée vers lui à ±20°.
  const CAM_RANGE = 130 * mapScale(), CAM_HALF = 20;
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
    if(sel && insp) insp.innerHTML = sel.kind === 'cover' ? `<h3>Couverture</h3><p class="ed-hint">Niveau ${esc(sel.floor.level)} · bloc tactique</p>` : `<h3>Caméra</h3><p class="ed-hint">Niveau ${esc(sel.floor.level)} · ${esc(sel.obj.label || '')}</p>`;
    showForm(); rerender();
  }

  function startPlacingCam(){
    Ed.placingCam = true;
    document.body.classList.add('ed-drawing');
    rerender();
  }
  function cancelPlacingCam(){
    if(!Ed.placingCam && !Ed.placingCov) return;
    Ed.placingCam = false; Ed.placingCov = false; document.body.classList.remove('ed-drawing');
  }
  // Porte de salle posée par la carte : on la glisse le long de la partie du mur qui fait face au couloir (r.porteAt)
  function roomDoorPointerDown(e, svg, id){
    const [, lvl, roomId, idx] = id.split(':'), floor = floorOf(lvl), r = floor?.rooms.find(q => q.id === roomId);
    const d = r && (roomDoorsOf(floor)[r.id] || [])[+idx];
    if(!d) return;
    e.stopPropagation();
    selectItem(r.id, 'room');
    // va à la ligne de cette porte dans « Porte par porte » et la fait clignoter
    setTimeout(() => {
      const sel = document.querySelector(`#inspector [data-ed-pmod="${doorKey(d)}"]`); if(!sel) return;
      Ed.adv = true; sel.closest('details')?.setAttribute('open', '');
      sel.scrollIntoView({block: 'center'}); sel.focus(); sel.classList.add('ed-flash'); setTimeout(() => sel.classList.remove('ed-flash'), 1200);
    }, 60);
    if(!d.slide && r.angle){ status('Porte au bout d’un couloir : déplace le couloir ou la salle pour la déplacer.', 'warn'); return; }
    if(!d.slide){
      // porte au bout d'une amorce : on fait glisser le segment du couloir qui arrive dessus, il emmène la porte
      const hz = d.side === 'nord' || d.side === 'sud', ex = hz ? d.x : d.corr, ey = hz ? d.corr : d.y;
      for(const c of floor.corridors){
        const subs = parsePath(c.d);
        for(let si = 0; si < subs.length; si++) for(let k = 0; k + 1 < subs[si].length; k++){
          const a = subs[si][k], b = subs[si][k + 1];
          if(!((Math.abs(a.x - ex) < 0.6 && Math.abs(a.y - ey) < 0.6) || (Math.abs(b.x - ex) < 0.6 && Math.abs(b.y - ey) < 0.6))) continue;
          if(hz ? a.x !== b.x : a.y !== b.y) continue;   // le segment arrive perpendiculairement au mur
          const sub = subs[si], par = (u, v) => hz ? u.x === v.x : u.y === v.y;
          let kk = k;
          if(kk + 2 < sub.length && par(sub[kk+1], sub[kk+2])) sub.splice(kk + 2, 0, {...sub[kk+1]});
          if(kk > 0 && par(sub[kk-1], sub[kk])){ sub.splice(kk, 0, {...sub[kk]}); kk++; }
          Ed.drag = {type: 'corr', kind: 'seg', svgId: svg.id, obj: c, floor, si, k: kk, subs, horiz: !hz, vert: hz, start: svgPoint(svg, e), moved: false};
          status('Glisse : le bout du couloir et sa porte suivent le long du mur.');
          return;
        }
      }
      status('Cette porte est au bout d’un couloir : déplace le bout du couloir pour la déplacer.', 'warn'); return;
    }
    Ed.drag = {type: 'rdoor', svgId: svg.id, obj: r, floor, slide: d.slide, start: svgPoint(svg, e), orig: d[d.slide.axis], moved: false};
  }
  function roomLinkPointerDown(e, svg, id){
    const [, lvl, roomId, i] = id.split(':'), floor = floorOf(lvl);
    const l = floor && roomLinks(floor).find(x => x.a.id === roomId && x.i === +i && !x.err); if(!l) return;
    e.stopPropagation(); selectItem(l.a.id, 'room');
    Ed.drag = {type: 'rlink', svgId: svg.id, obj: l.a, L: l.L, slide: l.slide, start: svgPoint(svg, e), orig: l[l.slide.axis], moved: false};
  }
  function roomLinkMove(d, p){
    const k = d.slide.axis, delta = p[k] - d.start[k];
    if(!d.moved){ if(Math.abs(delta) < 2) return; d.moved = true; remember(d.obj); }
    const v = Math.max(d.slide.lo, Math.min(d.slide.hi, snap(d.orig + delta)));
    d.L.at = Math.round((v - d.obj[k]) * 10) / 10;
    touch(d.obj); rerender();
  }
  function roomDoorMove(d, p){
    const loc = q => { const [x, y] = toLocal(d.obj, q.x, q.y); return {x, y}; };
    const k = d.slide.axis, delta = loc(p)[k] - loc(d.start)[k];
    if(!d.moved){ if(Math.abs(delta) < 2) return; d.moved = true; remember(d.obj); }
    const v = Math.max(d.slide.lo, Math.min(d.slide.hi, snap(d.orig + delta)));
    d.obj.porteAt = Math.round((v - d.obj[k]) * 10) / 10;
    touch(d.obj); rerender(); syncForm();
    status(`Porte à ${d.obj.porteAt} studs du coin ${k === 'x' ? 'ouest' : 'nord'} de la salle. Vide le champ « Position de la porte » pour la recentrer.`);
  }

  function camPointerDown(e, svg){
    const floor = floorOf(svg.id.slice(4)), p = svgPoint(svg, e), t = e.target;
    if(Ed.placingCam){
      e.stopPropagation(); cancelPlacingCam();
      return createCam(floor, p);
    }
    if(Ed.placingCov){ e.stopPropagation(); cancelPlacingCam(); refreshTool(); return createCover(floor, p); }
    // couverture : déplacer, ou tirer son coin pour la redimensionner
    const cv = t.closest('[data-ed-cover]'), rs = t.closest('[data-ed-covrs]');
    if(cv || rs){
      e.stopPropagation();
      if(cv && cv.getAttribute('data-ed-cover') !== selectedRoomId) selectCam(cv.getAttribute('data-ed-cover'));
      const sel = selected(); if(sel?.kind !== 'cover') return;
      Ed.drag = {type: 'cam', kind: rs ? 'size' : 'move', svgId: svg.id, obj: sel.obj, start: p, orig: {x: sel.obj.x, y: sel.obj.y, w: sel.obj.w, h: sel.obj.h}, moved: false};
      return;
    }
    const rot = t.closest('[data-ed-rot]'), cam = t.closest('[data-ed-cam]');
    if(!rot && !cam) return;
    e.stopPropagation();
    if(cam && cam.getAttribute('data-ed-cam') !== selectedRoomId) selectCam(cam.getAttribute('data-ed-cam'));
    const sel = selected(); if(sel?.kind !== 'cam') return;
    Ed.drag = {type: 'cam', kind: rot ? 'rot' : 'move', svgId: svg.id, obj: sel.obj, start: p, orig: {x: sel.obj.x, y: sel.obj.y}, moved: false};
  }
  function createCam(floor, p){
    // orientée par défaut vers le checkpoint le plus proche
    const near = (floor.doors || []).filter(d => !d.vehicule).sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y))[0];
    const deg = near ? Math.round(Math.atan2(near.y - p.y, near.x - p.x) * 180 / Math.PI / 5) * 5 : 0;
    const label = `${nextCamLabel(floor === MTF_FLOOR ? 'CAM-M' : '')}${near ? ` (${near.badge})` : ''}`;
    const obj = {x: snap(p.x), y: snap(p.y), deg: (deg + 360) % 360, label};
    (floor.cameras ||= []).push(obj);
    Ed.meta.set(obj, {file: fileOfFloor(floor), floor, arr: 'cameras', added: true});
    Ed.added.add(obj);
    push({type: 'add', obj, floor, arr: 'cameras'});
    refreshBar();
    selectCam(idOf(floor, 'cameras', obj));
    status(`${label} posée${near ? `, tournée vers ${near.badge}` : ''}.`, 'ok');
  }
  function createCover(floor, p){
    const obj = {x: snap(p.x - 10), y: snap(p.y - 3), w: 20, h: 6};
    (floor.covers ||= []).push(obj);
    Ed.meta.set(obj, {file: fileOfFloor(floor), floor, arr: 'covers', added: true});
    Ed.added.add(obj);
    push({type: 'add', obj, floor, arr: 'covers'});
    refreshBar();
    selectCam(idOf(floor, 'covers', obj));
    status('Couverture posée : glisse-la, ou tire son coin pour la redimensionner.', 'ok');
  }
  function camDragMove(d, p){
    const dx = p.x - d.start.x, dy = p.y - d.start.y;
    if(!d.moved){ if(Math.hypot(dx, dy) < 3) return; d.moved = true; remember(d.obj); }
    const k = d.obj;
    if(d.kind === 'move'){ k.x = snap(d.orig.x + dx); k.y = snap(d.orig.y + dy); }
    else if(d.kind === 'size'){ k.w = Math.max(2, snap(d.orig.w + dx)); k.h = Math.max(2, snap(d.orig.h + dy)); }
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
      const u = unit(svg);
      let h = '';
      // portée réelle de la règle de validation, pour la caméra sélectionnée
      if(sel?.kind === 'cam' && sel.floor === floor){
        const k = sel.obj, R = CAM_RANGE, a1 = (k.deg - CAM_HALF) * Math.PI / 180, a2 = (k.deg + CAM_HALF) * Math.PI / 180;
        h += `<path class="ed-cam-range" d="M${k.x} ${k.y} L${k.x + R * Math.cos(a1)} ${k.y + R * Math.sin(a1)} A${R} ${R} 0 0 1 ${k.x + R * Math.cos(a2)} ${k.y + R * Math.sin(a2)} Z"/>`;
      }
      // checkpoints : vert = filmé, rouge = non filmé (seulement quand on s'occupe des caméras)
      if(sel?.kind === 'cam' || Ed.placingCam) for(const d of floor.doors || []){
        if(d.vehicule) continue;
        const ok = (floor.cameras || []).some(k => films(k, d));
        h += `<circle class="ed-cov ${ok ? 'ok' : 'ko'}" cx="${d.x}" cy="${d.y}" r="${Math.max(14, 11 * u)}"><title>${esc(d.badge)} : ${ok ? 'filmé' : 'non filmé'}</title></circle>`;
      }
      // portes des salles : poignée de glissement, au-dessus des bords de salle
      const RD = roomDoorsOf(floor);
      for(const r of floor.rooms) (RD[r.id] || []).forEach((d, i) => {
        const M = DOOR_MODELS[doorModelAt(r, d)], W = Math.max(M ? M.w : ROOM_DOOR.WIDTH, 8 * u), T = 9 * u, v = d.side === 'est' || d.side === 'ouest';
        h += `<rect class="ed-rdoor" data-rdoor="rdoor:${floor.level}:${r.id}:${i}" x="${d.x - (v ? T : W) / 2}" y="${d.y - (v ? W : T) / 2}" width="${v ? T : W}" height="${v ? W : T}"${rotAttr(r)}><title>Porte de ${esc(r.code || r.id)} : glisse-la le long du mur</title></rect>`;
      });
      for(const l of roomLinks(floor)) if(!l.err){
        const W = DOOR_MODELS[l.modele].w, T = 9 * u, v = l.side === 'est' || l.side === 'ouest';
        h += `<rect class="ed-rdoor" data-ed-rlink="rlink:${floor.level}:${l.a.id}:${l.i}" x="${l.x - (v ? T : W) / 2}" y="${l.y - (v ? W : T) / 2}" width="${v ? T : W}" height="${v ? W : T}"><title>Porte de liaison ${esc(l.a.code || l.a.id)} ↔ ${esc(l.b.code || l.b.id)} : glisse-la le long du mur</title></rect>`;
      }
      (floor.covers || []).forEach((c, i) => {
        const id = `cov:${floor.level}:${i}`, isSel = id === selectedRoomId;
        h += `<rect class="ed-cover ${isSel ? 'sel' : ''}" data-ed-cover="${id}" x="${c.x}" y="${c.y}" width="${c.w}" height="${c.h}" rx="${c.round ? 6 : 2}"><title>Couverture ${c.w} × ${c.h}</title></rect>`;
        if(isSel) h += `<rect class="ed-handle" data-ed-covrs="1" x="${c.x + c.w - 4.5 * u}" y="${c.y + c.h - 4.5 * u}" width="${9 * u}" height="${9 * u}" style="cursor:nwse-resize"/>`;
      });
      (floor.cameras || []).forEach((k, i) => {
        const id = `cam:${floor.level}:${i}`, isSel = id === selectedRoomId;
        h += `<g class="ed-cam ${isSel ? 'sel' : ''}" data-ed-cam="${id}"><title>${esc(k.label || 'Caméra')}</title><circle cx="${k.x}" cy="${k.y}" r="${8 * u}"/></g>`;
        if(isSel){
          const L = 46 * u, hx = k.x + L * Math.cos(k.deg * Math.PI / 180), hy = k.y + L * Math.sin(k.deg * Math.PI / 180);
          h += `<line class="ed-rot-line" x1="${k.x}" y1="${k.y}" x2="${hx}" y2="${hy}"/>
                <circle class="ed-rot" data-ed-rot="1" cx="${hx}" cy="${hy}" r="${7 * u}"/>`;
        }
      });
      layer(svg, 'ed-cam-layer', h);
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
    box.innerHTML = `<header><strong>Historique de la carte</strong><button class="ed-x" data-ed-hclose title="Fermer">✕</button></header>${scaleBox()}<div class="ed-hlist"><p class="ed-hint">Chargement…</p></div>`;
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
    if(Ed.on && changes()){ status('Enregistrez ou abandonnez le brouillon avant de restaurer une version.', 'err'); return; }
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

  // ---------------------------------------------------------------- Changer l'échelle de toute la carte (admins)
  // Part de la carte enregistrée sur le serveur, met tout à l'échelle (editor/scale.js), la fait vérifier,
  // et n'enregistre qu'après confirmation : une nouvelle version, qu'on peut annuler depuis l'historique.
  const scaleBox = () => Ed.on && Ed.me?.canRestore && window.FoxScale ? `<details class="ed-scale"><summary>Changer l’échelle de toute la carte</summary>
      <p class="ed-hint">Salles, couloirs, portes, caméras, couvertures, noyaux et textes, d’un coup, en nombres entiers. Les hauteurs et l’intérieur dessiné des salles gardent leur taille.</p>
      <label>Facteur (ex. 0,8 = 20 % plus petit, 1,25 = 25 % plus grand)<input type="number" step="0.05" min="0.2" max="5" value="1" data-ed-scale-k></label>
      <div class="ed-actions"><button class="ed-btn" data-ed-scale="check">Vérifier</button></div>
      <div class="ed-scale-out"></div></details>` : '';
  async function scaleCheck(box){
    const k = Number(String(box.querySelector('[data-ed-scale-k]').value).replace(',', '.')), out = box.querySelector('.ed-scale-out');
    Ed.scalePending = null;
    if(!(k >= 0.2 && k <= 5) || k === 1){ out.innerHTML = '<p class="ed-hint">Choisis un facteur entre 0,2 et 5 (autre que 1).</p>'; return; }
    const me = await (await fetch(`${BASE}api/me`, {cache: 'no-store'})).json().catch(() => ({}));
    if(Ed.history.length || Ed.touched.size || Ed.added.size || Ed.removed.size || me.draft){
      out.innerHTML = `<p class="ed-hint">✖ Il y a des modifications pas encore enregistrées${me.draft ? ` (${me.draft} dans le brouillon partagé)` : ''}. Enregistre-les ou abandonne-les d’abord : l’échelle part de la carte enregistrée.</p>`; return;
    }
    out.innerHTML = '<p class="ed-hint">Calcul et vérification…</p>';
    const cur = await (await fetch(`${BASE}api/map`, {cache: 'no-store'})).json();
    const r = FoxScale.scaleMapFiles(cur.files, k, FoxLiteral), files = {...cur.files, ...r.files};
    const {status: st, data} = await post('api/validate', {files}, 30000);
    const iss = data.issues || [], errs = iss.filter(i => i.kind === 'err'), warns = iss.filter(i => i.kind === 'warn').length;
    const before = Number(/const MAP_SCALE = ([\d.]+);/.exec(cur.files['common.js'])?.[1] || 1), after = +(before * k).toFixed(4);
    const total = Object.values(r.counts).reduce((a, b) => a + b, 0);
    if(st !== 200 || data.ok === false || errs.length){
      out.innerHTML = `<p class="ed-hint">✖ Refusé : ${errs.length} erreur(s) à cette échelle. Rien n’est changé.</p><ul class="ed-scale-errs">${errs.slice(0, 8).map(i => `<li>${esc(i.text)}</li>`).join('')}</ul>`; return;
    }
    Ed.scalePending = {base: cur.version, files, k};
    out.innerHTML = `<p class="ed-hint">✔ ${total} valeurs recalculées · échelle ${before} → ${after} · aucune erreur${warns ? `, ${warns} avertissement(s)` : ''}.</p>
      <div class="ed-actions"><button class="ed-btn ed-primary" data-ed-scale="save">Enregistrer à l’échelle ×${k}</button></div>
      <p class="ed-hint">Crée une nouvelle version (v${cur.version + 1}). Pour revenir en arrière : « Restaurer » sur la v${cur.version}.</p>`;
  }
  async function scaleSave(box, btn){
    const P = Ed.scalePending, out = box.querySelector('.ed-scale-out'); if(!P) return;
    btn.disabled = true; btn.textContent = 'Enregistrement…';
    await Co.flush?.();
    const {status: st, data} = await post('api/map', {base: P.base, seq: Co.seq(), message: `Mise à l’échelle ×${P.k} de la carte`, files: P.files, uids: Co.layout()}, 30000);
    if(st === 200){ out.innerHTML = `<p class="ed-hint">✔ Enregistré : version ${data.version}. Rechargement…</p>`; setTimeout(() => location.reload(), 800); return; }
    Ed.scalePending = null;
    out.innerHTML = `<p class="ed-hint">✖ ${st === 409 ? 'La carte a changé entre-temps : refais « Vérifier ».' : esc(data.error || `Erreur ${st}`)}</p>`;
  }

  document.addEventListener('click', e => {
    if(e.target.closest?.('[data-ed-hclose]')) return document.querySelector('.ed-history')?.remove();
    const sb = e.target.closest?.('[data-ed-scale]');
    if(sb){ const box = sb.closest('.ed-scale'); return sb.dataset.edScale === 'check' ? scaleCheck(box) : scaleSave(box, sb); }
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
  const SIDES = [['', 'Automatique'], ['nord', 'Nord'], ['sud', 'Sud'], ['est', 'Est'], ['ouest', 'Ouest']];
  // modèles de portes (data/common.js) : vide = celui du type
  const MODELS = def => [['', `Selon le type${def ? ' (' + DOOR_MODELS[def].label + ')' : ''}`], ...Object.entries(DOOR_MODELS).map(([k, m]) => [k, `${m.label} · ${m.w} × ${m.h}`])];
  const POS = [['top', 'Au-dessus'], ['bottom', 'En dessous'], ['left', 'À gauche'], ['right', 'À droite']];
  const CATS = {admin: 'Administration', cdc: 'Zone carcérale (CDC)', sec: 'Sécurité / MTF', log: 'Logistique', med: 'Médical', lab: 'Laboratoires',
    light: 'Confinement léger', medium: 'Confinement moyen', heavy: 'Confinement lourd', tech: 'Technique / Ingénierie', surf: 'Surface', hook: 'Futur (hooks)'};
  const CLR = {L1: 'Personnel', L2: 'Niveau 2', L3: 'Niveau 3', L4: 'Niveau 4', L5: 'Niveau 5 (O5)', CD: 'Classe-D', MED: 'Médical', LOG: 'Logistique', ING: 'Ingénierie',
    'MED-L3': 'Médical niveau 3', 'LOG-L3': 'Logistique niveau 3', 'ING-L3': 'Ingénierie niveau 3'};
  const height = o => /^\s*[\d.]+\s*×\s*[\d.]+\s*×\s*([\d.]+)\s*$/.exec(o.dim || '')?.[1];

  function field(label, key, value, type = 'text', opts = null){
    if(opts) return `<label>${label}<select data-ed-field="${key}">${opts.map(([o, t]) => `<option value="${esc(o)}" ${String(o) === String(value ?? '') ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;
    if(type === 'checkbox') return `<label class="ed-check"><input type="checkbox" data-ed-field="${key}" ${value ? 'checked' : ''}> ${label}</label>`;
    if(type === 'textarea') return `<label class="ed-wide">${label}<textarea rows="2" data-ed-field="${key}">${esc(value)}</textarea></label>`;
    return `<label>${label}<input type="${type}" data-ed-field="${key}" value="${esc(value)}" ${type === 'number' ? 'step="1"' : ''} ${key === 'clr' ? 'list="ed-clr"' : ''} autocomplete="off"></label>`;
  }

  // Ce que voient les membres (membre.html) : visibilité, et texte pour une salle
  function memberFields(o, room){
    const auto = {oui: 'visible', classe: 'classifiée', non: 'cachée'}[visibiliteMembres({...o, membres: undefined})];
    return field('Visibilité', 'membres', o.membres || '', null, [['', `Automatique (${auto})`], ['oui', 'Visible'], ['classe', 'Classifiée : emplacement seul'], ['non', 'Cachée']])
      + (room ? `<label class="ed-wide">Texte pour les membres<textarea rows="4" maxlength="1500" data-ed-field="public" placeholder="${esc(TEXTES_MEMBRES[o.id] || 'Aucun texte : la fiche dira « aucune note ».')}">${esc(o.public)}</textarea></label>
        <p class="ed-hint">${TEXTES_MEMBRES[o.id] && !o.public ? 'Vide : les membres lisent le texte proposé en gris.' : 'Écris ||mot|| pour le caviarder.'}</p>` : '');
  }

  function showForm(){
    const insp = document.getElementById('inspector');
    if(!insp) return;
    insp.querySelector('.ed-form')?.remove();
    const sel = selected(); if(!sel) return;
    const o = sel.obj, isNew = Ed.added.has(o);
    const what = {room: 'Salle', door: 'Porte', corr: 'Couloir', vent: 'Conduit', cam: 'Caméra', cover: 'Couverture'}[sel.kind];
    const title = {room: o.code && o.code !== o.id ? `${o.code} (${o.id})` : o.id, door: o.badge, cam: (o.label || '').split(' ')[0]}[sel.kind] || '';
    let main = '', adv = '', mem = '', fic = '';
    if(sel.kind === 'cover'){
      main = field('Largeur', 'w', o.w, 'number') + field('Profondeur', 'h', o.h, 'number')
        + field('Coins arrondis', 'round', !!o.round, 'checkbox')
        + '<p class="ed-hint ed-wide">Bloc tactique (caisses, barricade, véhicule garé…) derrière lequel on se met à couvert. Glisse-le sur la carte ; le carré du coin le redimensionne.</p>';
      adv = field('Position X', 'x', o.x, 'number') + field('Position Y', 'y', o.y, 'number');
    } else if(sel.kind === 'cam'){
      const seen = camTargets(sel.floor, o);
      main = field('Nom', 'label', o.label, 'textarea')
        + field('Orientation (°)', 'deg', o.deg, 'number')
        + `<p class="ed-hint">${seen.length ? `Filme ${seen.map(d => `<b>${esc(d.badge)}</b>`).join(', ')}.` : '<b>Ne filme aucun checkpoint.</b>'}
           Une caméra couvre ${CAM_RANGE} studs devant elle (zone jaune sur la carte).</p>`;
      adv = field('Position X', 'x', o.x, 'number') + field('Position Y', 'y', o.y, 'number');
    } else if(sel.kind === 'vent'){
      main = `<div class="ed-wide">${field('Nom', 'label', o.label, 'textarea')}</div>`
        + '<p class="ed-hint">Conduit d’aération ou passage de flanc (trait orange en pointillés sur la carte).</p>';
      adv = field('Tracé SVG (M, H, V, L)', 'd', o.d, 'textarea');
    } else if(sel.kind === 'corr'){
      main = field('Largeur (studs)', 'w', o.w, 'number')
        + field('Type', 'kind', o.kind || '', null, [['', 'Couloir piéton'], ['road', 'Route'], ['tunnel', 'Tunnel']]);
      adv = field('Tracé SVG (M, H, V, L)', 'd', o.d, 'textarea');
    } else if(sel.kind === 'room'){
      const high = height(o);
      main = (isNew ? field('Identifiant (unique)', 'id', o.id) + field('Code affiché', 'code', o.code) : '')
        + field('Nom', 'name', o.name, 'textarea')
        + field('Secteur', 'cat', o.cat, null, Object.keys(PALETTE).map(c => [c, CATS[c] || c]))
        + field('Accès requis', 'clr', o.clr)
        + (o.contour ? '' : field('Largeur', 'w', o.w, 'number') + field('Profondeur', 'h', o.h, 'number'))
        + (high ? field('Hauteur', 'haut', high, 'number') : '')
        + angleBlock(o)
        + shapeBlock(o)
        + linkBlock(sel.floor, o);
      adv = (isNew ? '' : field('Code affiché', 'code', o.code))
        + field('Position X', 'x', o.x, 'number') + field('Position Y', 'y', o.y, 'number')
        + field('Mur de la porte', 'porte', o.porte || '', null, SIDES)
        + field('Position de la porte (vide : centrée)', 'porteAt', o.porteAt ?? '', 'number')
        + `<div class="ed-wide">${field('Modèle des portes', 'porteModele', o.porteModele || '', null, o.passage && !o.sas ? [['', 'Aucune porte (passages ouverts)'], ...MODELS('POIGNEE').slice(1)] : MODELS(ROOM_DOOR_MODEL[roomDoorType({...o, porteModele: undefined})]))}</div>`
        + perDoorBlock(sel.floor, o, 'data-ed-pmod')
        + field('Nombre d’entrées max.', 'entrees', o.entrees ?? '', 'number')
        + (high ? '' : field('Dimensions (texte)', 'dim', o.dim))
        + field('Un couloir traverse la salle', 'passage', o.passage, 'checkbox')
        + field('Sas : une porte asservie sur chaque mur traversé', 'sas', o.sas, 'checkbox');
      mem = memberFields(o, true);
    } else {
      main = field('Nom court', 'badge', o.badge) + field('Accès requis', 'clr', o.clr)
        + `<div class="ed-wide">${field('Type', 'type', o.type, null, Object.entries(DOOR_TYPES).map(([k, t]) => [k, t.label]))}</div>`
        + `<div class="ed-wide">${field('Modèle', 'modele', o.modele || '', null, MODELS(CHECKPOINT_MODEL[o.type || 'KEYCARD']))}</div>`
        + field('Nom complet', 'name', o.name, 'textarea')
        + field('Note', 'note', o.note, 'textarea');
      adv = field('Position X', 'x', o.x, 'number') + field('Position Y', 'y', o.y, 'number')
        + field('Place de l’étiquette', 'pos', o.pos, null, POS)
        + field('En travers d’un couloir horizontal', 'v', o.v, 'checkbox');
      mem = memberFields(o);
    }
    const html = `<div class="ed-form" data-kind="${sel.kind}"><h4><span>${what}</span> ${esc(title)}</h4><div class="ed-grid2">${main}</div>
      <details ${Ed.adv ? 'open' : ''}><summary>Réglages avancés</summary><div class="ed-grid2">${adv}</div></details>
      ${fic ? `<details class="ed-fic" ${Ed.fic ? 'open' : ''}><summary>Fiche de construction</summary><div class="ed-grid2">${fic}</div></details>` : ''}
      ${mem ? `<details class="ed-mem" ${Ed.mem ? 'open' : ''}><summary>Vue des membres</summary><div class="ed-grid2">${mem}</div></details>` : ''}
      <datalist id="ed-clr">${Object.entries(CLR).map(([k, t]) => `<option value="${k}">${t}</option>`).join('')}</datalist>
      <div class="ed-actions">
      ${sel.kind === 'room' ? '<button class="ed-btn ed-primary" data-ed-act="room-ed" title="Plan intérieur, étages, type d’aménagement, rôle et consignes de la fiche de construction">Éditeur de salle</button>' : ''}
      <button class="ed-btn" data-ed-act="dup" title="Ctrl+D">Dupliquer</button>
      <button class="ed-btn ed-danger" data-ed-act="del" title="Suppr">Supprimer</button></div></div>`;
    insp.insertAdjacentHTML('afterbegin', html);
    refreshTool();
  }
  document.addEventListener('toggle', e => { if(e.target.matches?.('.ed-form details')) Ed[e.target.matches('.ed-mem') ? 'mem' : e.target.matches('.ed-fic') ? 'fic' : 'adv'] = e.target.open; }, true);

  // Met à jour les champs X/Y/L/P pendant un glisser, sans reconstruire le formulaire.
  function syncForm(all = false){
    const sel = selected(); if(!sel) return;
    if(all && !document.activeElement?.matches?.('[data-ed-field]')) return showForm();
    document.querySelectorAll('.ed-form [data-ed-field]').forEach(inp => {
      const k = inp.dataset.edField;
      if(['x', 'y', 'w', 'h', 'dim', 'd', 'deg'].includes(k) && document.activeElement !== inp) inp.value = sel.obj[k] ?? '';
    });
  }

  // Remet toute la fiche à jour après une saisie, sans perdre le champ où l'on vient d'arriver (Tab).
  function refreshPanel(){
    setTimeout(() => {
      const sel = selected(); if(!sel || !Ed.on) return;
      const key = document.activeElement?.dataset?.edField;
      select(selectedRoomId, sel.kind);
      if(key){ const i = document.querySelector(`#inspector [data-ed-field="${key}"]`); i?.focus(); if(i?.tagName === 'INPUT') i.select(); }
    }, 0);
  }

  // Modèle porte par porte (une par mur) : seulement quand la salle a plusieurs portes
  function perDoorBlock(floor, o, attr){
    const ds = doorSlots(floor, o, roomDoorsOf(floor)[o.id] || []), open = o.passage && !o.sas; if(ds.length < (open ? 1 : 2)) return '';
    const base = d => doorModelAt({...o, portesModeles: undefined}, d);
    return `<div class="ed-wide ed-links"><b>Porte par porte</b><span class="ed-hint" style="grid-column:1/-1">Clique une porte sur la carte pour aller à sa ligne.</span>${ds.map((d, i) => {
      const side = doorKey(d), cur = o.portesModeles?.[side] || '', name = doorName(o, ds, d, i);
      const opts = [['', d.opt ? (open ? 'Aucune porte (passage ouvert)' : 'Aucune porte') : `Comme la salle (${DOOR_MODELS[base(d)].label})`], ...Object.entries(DOOR_MODELS).map(([k, m]) => [k, `${m.label} · ${m.w} × ${m.h}`])];
      return `<label>${esc(name)}<select ${attr}="${side}">${opts.map(([k, t]) => `<option value="${k}" ${k === cur ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;
    }).join('')}</div>`;
  }
  // Nom lisible d'une porte : « Mur sud · route », numéroté si deux portes se ressemblent
  function doorName(o, ds, d, i){
    const lab = x => `Mur ${x.side} · ${x.road ? 'route' : 'couloir'}`, same = ds.filter(x => lab(x) === lab(d));
    return same.length > 1 ? `${lab(d)} ${same.indexOf(d) + 1}` : lab(d);
  }
  function setDoorModel(o, side, v){
    remember(o);
    if(v) (o.portesModeles ||= {})[side] = v;
    else if(o.portesModeles){ delete o.portesModeles[side]; if(!Object.keys(o.portesModeles).length) delete o.portesModeles; }
    touch(o); roomDoorsCache.clear(); rerender(); refreshPanel();
    status(`Porte ${side.split(':')[0]} : ${v ? DOOR_MODELS[v].label : doorSlots(selected().floor, o, []).some(d => d.opt && doorKey(d) === side) ? 'aucune' : 'comme le reste de la salle'}.`, 'ok');
  }
  document.addEventListener('change', e => {
    const inp = e.target.closest?.('[data-ed-pmod]'); if(!inp || !Ed.on) return;
    const sel = selected(); if(sel?.kind === 'room') setDoorModel(sel.obj, inp.getAttribute('data-ed-pmod'), inp.value);
  });
  // Portes de liaison : une ligne par salle collée (mur commun), modèle ou « aucune »
  function linkOf(floor, a, b){
    const i = (a.liens || []).findIndex(l => l.vers === b.id); if(i >= 0) return {owner: a, i};
    const j = (b.liens || []).findIndex(l => l.vers === a.id); return j >= 0 ? {owner: b, i: j} : null;
  }
  function linkBlock(floor, o){
    const near = floor.rooms.filter(q => q !== o && q.cat !== 'hook' && sharedWall(o, q));
    if(!near.length) return '';
    const opts = [['', 'Aucune porte'], ...Object.entries(DOOR_MODELS).map(([k, m]) => [k, `${m.label} · ${m.w} × ${m.h}`])];
    return `<div class="ed-wide ed-links"><b>Portes vers les salles collées</b>${near.map(q => {
      const L = linkOf(floor, o, q), cur = L ? (L.owner.liens[L.i].modele || 'RENFORCEE') : '';
      return `<label>${esc(q.code || q.id)}<select data-ed-link="${esc(q.id)}">${opts.map(([k, t]) => `<option value="${k}" ${k === cur ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;
    }).join('')}<p class="ed-hint">La porte se glisse sur la carte le long du mur commun.</p></div>`;
  }
  document.addEventListener('change', e => {
    const inp = e.target.closest?.('[data-ed-link]'); if(!inp || !Ed.on) return;
    const sel = selected(); if(sel?.kind !== 'room') return;
    const o = sel.obj, q = sel.floor.rooms.find(x => x.id === inp.dataset.edLink); if(!q) return;
    const L = linkOf(sel.floor, o, q), v = inp.value;
    const owner = L ? L.owner : o; remember(owner);
    if(!v){ owner.liens.splice(L.i, 1); if(!owner.liens.length) delete owner.liens; status(`Porte vers ${q.code || q.id} retirée.`, 'ok'); }
    else if(L) owner.liens[L.i].modele = v;
    else { (o.liens ||= []).push({vers: q.id, modele: v}); status(`Porte de liaison posée entre ${o.code || o.id} et ${q.code || q.id}.`, 'ok'); }
    touch(owner); rerender(); refreshPanel();
  });

  // Délégation : marche aussi pour la copie du formulaire dans l'inspecteur plein écran.
  document.addEventListener('change', e => {
    const inp = e.target.closest?.('[data-ed-field]'); if(!inp || !Ed.on) return;
    const sel = selected(); if(!sel) return;
    const o = sel.obj, k = inp.dataset.edField;
    let v = inp.type === 'checkbox' ? inp.checked : inp.value;
    if(inp.type === 'number') v = v === '' ? undefined : Number(v);
    // une taille ou une position ne peut pas être vide : on remet l'ancienne valeur
    if(['x', 'y', 'w', 'h', 'deg', 'haut'].includes(k) && (v === undefined || ((k === 'w' || k === 'h') && sel.kind === 'room' && v < 10) || (k === 'w' && v < 1) || (k === 'haut' && v < 1))){
      inp.value = k === 'haut' ? height(o) : o[k] ?? 0; status('Valeur trop petite ou vide : l’ancienne est gardée.', 'warn'); return;
    }
    if(k === 'haut'){ remember(o); o.dim = `${o.w} × ${o.h} × ${v}`; touch(o); refreshPanel(); return; }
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
    const links = k === 'd' && sel.kind === 'corr' ? doorsOn(sel.floor, parsePath(o.d)) : [], before = k === 'd' ? parsePath(o.d) : null;
    const net = sel.kind === 'room' && 'xywh'.includes(k) && v !== undefined ? linkRoom(sel.floor, o) : null, oldId = o.id;
    remember(o);
    if(net) rememberRoom(net);
    if(k === 'cat') Ed.lastCat = v;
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
    if(k === 'd' && sel.kind === 'corr'){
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
    if(k === 'id'){
      selectedRoomId = o.id;
      for(const it of insideOf(sel.floor, oldId)){ remember(it.obj); Ed.history[Ed.history.length - 1].chain = true; it.obj.salle = o.id; touch(it.obj); }
    }
    if(k === 'id' || k === 'name') fillFind();
    rerender(); syncForm();
    refreshPanel();
  });
  document.addEventListener('click', e => {
    const b = e.target.closest?.('[data-ed-act]'); if(!b || !Ed.on) return;
    if(b.dataset.edAct === 'room-ed'){ const sel = selected(); if(sel?.kind === 'room') window.FoxRoomEditor?.open(sel.floor, sel.obj); }
    if(b.dataset.edAct === 'rect'){ const sel = selected(); if(sel?.kind === 'room' && sel.obj.contour){ remember(sel.obj); delete sel.obj.contour; touch(sel.obj); roomDoorsCache.clear(); rerender(); refreshPanel(); status('La salle est redevenue un rectangle.', 'ok'); } }
    if(b.dataset.edAct === 'turn-l') rotateSelected(-90);
    if(b.dataset.edAct === 'turn-r') rotateSelected(90);
    if(b.dataset.edAct === 'dup') duplicateSelected();
    if(b.dataset.edAct === 'del') removeSelected();
  });

  // ---------------------------------------------------------------- Menu du clic droit
  const closeMenu = () => document.querySelector('.ed-menu')?.remove();
  area.addEventListener('contextmenu', e => {
    const svg = Ed.on && e.target.closest('svg.blueprint'); if(!svg) return;
    e.preventDefault(); closeMenu();
    if(Ed.finger){ if(Ed.drag?.moved) return; Ed.drag = null; Ed.tap = null; }   // appui long
    if(Ed.tool !== 'select'){ setTool('select'); return; }
    const floor = floorOf(svg.id.slice(4)), p = svgPoint(svg, e), on = q => e.target.closest(q);
    const cam = on('[data-ed-cam]'), door = on('.door-group'), room = on('.room-group'), corr = on('[data-ed-corr],[data-ed-seg],[data-ed-end],[data-ed-mid],[data-ed-pt]');
    const items = [];
    if(cam) selectCam(cam.getAttribute('data-ed-cam'));
    else if(door) selectItem(door.dataset.door, 'door');
    else if(room || on('[data-ed-handle]')){ if(room) selectItem(room.dataset.room, 'room'); }
    else if(corr){
      if(corr.hasAttribute('data-ed-corr')) selectCorr(corr.getAttribute('data-ed-corr'));
      const obj = selected().obj, subs = parsePath(obj.d), [si, k] = nearestSeg(subs, p), a = subs[si][k], b = subs[si][k+1], reach = 12 * unit(svg);
      const vent = selected().kind === 'vent';
      const pi = subs[si].findIndex((q, n) => n > 0 && n < subs[si].length - 1 && Math.hypot(q.x - p.x, q.y - p.y) < Math.max(reach, widthOf(obj) / 2));
      if(!vent) items.push(['Poser une porte ici', () => createDoor(floor, p)]);
      if(!vent) items.push(['Poser un sas ici (petit airlock)', () => createSas(floor, p)]);
      if(pi > 0) items.push(['Supprimer ce coude', () => editCorr(obj, s => s[si].splice(pi, 1))]);
      items.push(['Ajouter un coude ici', () => {
        remember(obj);
        const s = parsePath(obj.d); s[si].splice(k + 1, 0, a.y === b.y ? {x: snap(p.x), y: a.y} : a.x === b.x ? {x: a.x, y: snap(p.y)} : {x: snap(p.x), y: snap(p.y)});
        obj.d = pathText(s); touch(obj); rerender(); showForm();
      }]);
      if(subs.length > 1 || subs[si].length > 2) items.push([vent ? 'Retirer ce côté du conduit' : 'Retirer ce côté du couloir', () => {
        const sel = selected(); editCorr(obj, s => { const sub = s[si]; s.splice(si, 1, sub.slice(0, k + 1), sub.slice(k + 1)); }); detachParts(sel);
      }]);
    } else {
      deselect();
      items.push(['Nouvelle salle ici', () => createRoom(floor, {x: snap(p.x), y: snap(p.y), w: 120, h: 80})],
        ['Tracer un couloir d’ici', () => { startDrawing(); Ed.drawing.floor = floor; Ed.drawing.pts.push(nextPoint(p)); refreshTool(); rerender(); }],
        ['Tracer un conduit d’ici', () => { startDrawing('vents'); Ed.drawing.floor = floor; Ed.drawing.pts.push(nextPoint(p)); refreshTool(); rerender(); }],
        ['Poser une caméra ici', () => createCam(floor, p)]);
    }
    const sel = selected();
    if(sel){
      if(sel.kind !== 'corr' && sel.kind !== 'cover') items.push([sel.kind === 'vent' ? 'Renommer le conduit' : sel.kind === 'cam' ? 'Renommer la caméra' : sel.kind === 'door' ? 'Renommer la porte' : 'Renommer la salle', () => focusField({room: 'name', door: 'badge', vent: 'label', cam: 'label'}[sel.kind])]);
      items.push(['Dupliquer', duplicateSelected, 'Ctrl+D'], ['Supprimer', removeSelected, 'Suppr', true]);
    }
    const m = document.createElement('div'); m.className = 'ed-menu'; m.setAttribute('role', 'menu');
    for(const [label, run, key, danger] of items){
      const b = document.createElement('button'); b.setAttribute('role', 'menuitem'); b.className = danger ? 'danger' : '';
      b.innerHTML = `<span>${esc(label)}</span>${key ? `<kbd>${key}</kbd>` : ''}`;
      b.addEventListener('click', () => { closeMenu(); run(); });
      m.append(b);
    }
    document.body.append(m);
    m.style.left = `${Math.min(e.clientX, innerWidth - m.offsetWidth - 8)}px`;
    m.style.top = `${Math.min(e.clientY, innerHeight - m.offsetHeight - 8)}px`;
  });
  document.addEventListener('pointerdown', e => { if(!e.target.closest?.('.ed-menu')) closeMenu(); }, true);

  // ---------------------------------------------------------------- Écriture des fichiers
  function buildFiles(){
    const out = {};
    for(const file of [FILES.principal, FILES.mtf]){
      const src = Ed.src[file];
      const floorsNodes = file === FILES.mtf ? [L.locate(src, 'MTF_FLOOR')] : L.locate(src, 'FLOORS').items;
      const edits = [], inserts = new Map(), missing = new Map();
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
        if(!node){                               // liste absente de la version enregistrée (ajoutée depuis) : on la crée
          const fn = floorsNodes[m.floorIdx ?? (file === FILES.mtf ? 0 : FLOORS.indexOf(m.floor))], key = `${fn.start}:${m.arr}`;
          if(!missing.has(key)) missing.set(key, {fn, arr: m.arr, items: []});
          missing.get(key).items.push(L.serialize(obj));
          continue;
        }
        const e = L.insertionEdit(src, node, node.items.length - 1, L.serialize(obj));
        const prev = inserts.get(e.start);
        // liste vide : les éléments ajoutés sont écrits nus, il faut les séparer nous-mêmes
        if(prev) prev.text += (node.items.length ? '' : ', ') + e.text; else { inserts.set(e.start, e); edits.push(e); }
      }
      for(const {fn, arr, items} of missing.values()){
        const last = fn.props[fn.props.length - 1].value;
        edits.push({start: last.end, end: last.end, text: `,\n    ${arr}: [${items.join(', ')}]`});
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
  let analysisAt = 0;
  function scheduleAnalysis(delay = 300){
    const at = Date.now() + delay;
    if(!Ed.on || (analysisTimer && analysisAt <= at)) return;
    clearTimeout(analysisTimer); analysisAt = at;   // les gestes des autres attendent plus longtemps que les nôtres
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
    status('Enregistrement…');
    if(!await Co.flush()){ status('Connexion perdue : rien n’est enregistré pour l’instant. Réessaie au retour.', 'err'); return; }
    let files, uids;
    try { files = buildFiles(); uids = Co.layout(); } catch(e){ status(e.message, 'err'); return; }
    const {status: st, data} = await post('api/map', {base: Ed.base, seq: Co.seq(), message, files, uids}, 30000);
    if(st === 200){                             // la nouvelle base arrive par le flux, comme chez les autres
      $('.ed-save', Ed.bar).hidden = true; $('.ed-save input', Ed.bar).value = '';
      setAnalysis({...data, ok: true});
      if(Ed.quitAfter){ Ed.quitAfter = false; return toggle(true); }
      status(data.unchanged ? 'Rien de nouveau à enregistrer.' : `Enregistré : version ${data.version}.`, 'ok');
      return;
    }
    if(st === 422){ setAnalysis({...data, ok: false}); renderIssues(); status('Refusé : la validation a trouvé des erreurs (voir la liste).', 'err'); return; }
    if(st === 409){ status('Quelqu’un vient d’enregistrer au même moment. Rien n’est perdu : réessaie.', 'warn'); return; }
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
      const k = unit(svg) * 1.15, badges = new Map();
      let h = '';
      const badge = (x, y, it) => { const key = `${x}:${y}`, b = badges.get(key) || {x, y, its: []}; b.its.push(it); badges.set(key, b); };
      for(const it of list){
        for(const [x1, y1, x2, y2] of it.at.segs || []) h += `<line class="ed-iss ${it.kind}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
        for(const id of it.at.rooms || []){
          const r = floor.rooms.find(r => r.id === id); if(!r) continue;
          h += `<rect class="ed-iss ${it.kind}" x="${r.x - 2}" y="${r.y - 2}" width="${r.w + 4}" height="${r.h + 4}" rx="5"${rotAttr(r)}/>`;
          badge(...toWorld(r, r.x + r.w, r.y), it);
        }
        for(const n of it.at.doors || []){
          const d = floor.doors?.[n]; if(!d) continue;
          h += `<circle class="ed-iss ${it.kind}" cx="${d.x}" cy="${d.y}" r="${Math.max(15, 13 * k)}"/>`;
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
    showLevel(lvl);
    const room = floor.rooms.find(r => r.id === it.at.rooms?.[0]), door = floor.doors?.[it.at.doors?.[0]], seg = it.at.segs?.[0];
    if(room) selectItem(room.id, 'room'); else if(door) selectItem(idOf(floor, 'doors', door), 'door');
    const at = door ? [door.x, door.y] : seg ? [(seg[0] + seg[2]) / 2, (seg[1] + seg[3]) / 2] : room && [room.x + room.w / 2, room.y + room.h / 2];
    if(at) focusOn(floor, ...at);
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
