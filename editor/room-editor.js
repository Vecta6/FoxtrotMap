// Éditeur de salle : la salle s'ouvre en plein écran, vue de dessus, à l'échelle (1 unité = 1 stud).
// On y dessine les cloisons, on pose portes et fenêtres dans les murs, des lumières et des éléments.
//
// Comme sur la carte, chaque élément est un objet à part, rangé à l'étage avec le code de sa salle :
//   floor.cloisons   : {salle, id, x1, z1, x2, z2, ep, h?, mat?, coul?}   (toujours horizontale ou verticale)
//   floor.ouvertures : {salle, id, mur, pos, l, h, type, acces?}          (portes)
//   floor.fenetres   : {salle, id, mur, pos, l, h, alt, type}             (alt : hauteur de l'allège)
//   floor.lumieres   : {salle, id, x, z, type, coul, int, portee, long?, larg?, rot?, pose?, haut?, etat?}   (x, z : centre ; voir LIGHT_MODELS)
//   floor.elements   : {salle, id, x, z, w, d, h, type, nom?, dir?}      (rectangle ; dir : sens de montée d'un escalier)
// Coordonnées depuis le coin nord-ouest de la salle (x vers l'est, z vers le sud). mur : id d'une cloison ou
// 'N' | 'S' | 'E' | 'O' ; pos = distance entre le début du mur (extrémité 1, ou coin ouest / nord) et le milieu.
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
  const DOOR_TYPES = {STD: 'Porte simple', BADGE: 'Porte à badge', SECURE: 'Porte sécurisée', MED: 'Porte médicale', CONT: 'Porte de confinement', CELL: 'Porte de cellule', TECH: 'Porte technique'};
  const WIN_TYPES = {vitre: 'Vitre simple', blindee: 'Vitre blindée', observation: 'Baie d’observation', meurtriere: 'Meurtrière'};
  const LIGHT_TYPES = Object.entries(LIGHT_MODELS).map(([k, m]) => [k, m.label]);
  const ROTS = [[0, 'Est-ouest'], [90, 'Nord-sud'], [45, 'Diagonale ↘'], [135, 'Diagonale ↙']];
  const EL_TYPES = {objet: 'Objet / mobilier', escalier: 'Escalier', plateforme: 'Plateforme / estrade', comptoir: 'Comptoir', pilier: 'Pilier', parking: 'Places de parking'};
  const EL_HEIGHT = {objet: 3, escalier: 10, plateforme: 1, comptoir: 3.5, pilier: 0, parking: 0.1};
  const SIDE = {nord: 'N', sud: 'S', est: 'E', ouest: 'O'};
  const SIDE_NAME = {N: 'mur nord', S: 'mur sud', E: 'mur est', O: 'mur ouest'};
  const DIRS = [['N', 'vers le nord'], ['S', 'vers le sud'], ['E', 'vers l’est'], ['O', 'vers l’ouest']];
  // nature de chaque liste de l'étage
  const ARR = {mur: 'cloisons', porte: 'ouvertures', fenetre: 'fenetres', lumiere: 'lumieres', element: 'elements'};
  const KIND = Object.fromEntries(Object.entries(ARR).map(([k, a]) => [a, k]));
  const PREFIX = {mur: 'm', porte: 'p', fenetre: 'f', lumiere: 'l', element: 'e'};

  const S = {open: false, floor: null, room: null, et: 0, tool: 'select', sel: null, grid: 1, lightGap: 12, view: null, drag: null, hover: null, root: null,
    pointer: {x: 0, z: 0, on: false}};
  const api = () => Ed.api;
  function say(text, kind = ''){
    api().status(text, kind);
    const m = S.root?.querySelector('.re-msg'); if(!m) return;
    m.textContent = text; m.dataset.kind = kind; clearTimeout(say.t);
    if(text) say.t = setTimeout(() => { m.textContent = ''; }, 5000);
  }

  // ---------------------------------------------------------------- Données de la salle
  // Étages : r.etages = hauteurs du bas vers le haut ; chaque élément porte et (absent = rez-de-chaussée).
  const levels = () => storeys(S.room, S.floor.level);
  const sky = () => isSky(S.room, S.floor.level);
  const list = (kind, et = S.et) => (S.floor[ARR[kind]] || []).filter(o => o.salle === S.room.id && (o.et || 0) === et);
  const stamp = o => { if(S.et) o.et = S.et; return o; };
  const STNAME = i => i === 0 ? 'Rez-de-chaussée' : i < 0 ? `Sous-sol ${-i}` : `Étage ${i}`;
  const lows = () => lowers(S.room, S.floor.level);
  const hOf = et => et < 0 ? lows()[-et - 1] : levels()[et];
  const belowFloor = () => { const b = LEVEL_BELOW[String(S.floor.level)]; return b ? ALL_FLOORS.find(f => String(f.level) === b) : null; };
  const murs = () => list('mur'), portes = () => list('porte'), fenetres = () => list('fenetre');
  const height = () => hOf(S.et) ?? levels()[0];
  const kindOf = o => { for(const [k, a] of Object.entries(ARR)) if((S.floor[a] || []).includes(o)) return k; return null; };
  // objets sortis de la salle après un changement de forme (point de référence de chacun)
  const ref0 = o => o.x1 !== undefined ? [(o.x1 + o.x2) / 2, (o.z1 + o.z2) / 2] : o.w !== undefined ? [o.x + o.w / 2, o.z + o.d / 2] : o.x !== undefined ? [o.x, o.z] : null;
  const isOut = o => { const c = ref0(o); return !!c && isShaped(S.room) && !insideRoom(S.room, c[0], c[1]); };
  // dans la vraie forme (le contour compte comme dedans, à un demi-mur près)
  const inPt = (x, z) => !isShaped(S.room) || insideRoom(S.room, x, z) || roomWalls({...S.room, x: 0, y: 0}).some(w => {
    const vx = w.x2 - w.x1, vy = w.y2 - w.y1, L = vx * vx + vy * vy, t = L ? Math.max(0, Math.min(1, ((x - w.x1) * vx + (z - w.y1) * vy) / L)) : 0;
    return Math.hypot(x - w.x1 - t * vx, z - w.y1 - t * vy) <= OUTER_EP / 2 + 1e-6; });
  function fits(o){
    if(!isShaped(S.room)) return true;
    if(o.x1 !== undefined){ const n = Math.max(1, Math.ceil(Math.hypot(o.x2 - o.x1, o.z2 - o.z1))); for(let i = 0; i <= n; i++) if(!inPt(o.x1 + (o.x2 - o.x1) * i / n, o.z1 + (o.z2 - o.z1) * i / n)) return false; return true; }
    if(o.w !== undefined){
      const c = [[o.x, o.z], [o.x + o.w, o.z], [o.x, o.z + o.d], [o.x + o.w, o.z + o.d], [o.x + o.w / 2, o.z + o.d / 2]];
      if(!c.every(([x, z]) => inPt(x, z))) return false;
      // un coin rentrant de la salle à l'intérieur de l'élément : il déborde dans la partie retirée
      return !roomPoly(S.room).some(([x, z]) => x > o.x + 0.01 && x < o.x + o.w - 0.01 && z > o.z + 0.01 && z < o.z + o.d - 0.01);
    }
    if(kindOf(o) === 'lumiere' || LIGHT_MODELS[o.type]) return [[o.x, o.z], ...lightEnds(o)].every(([x, z]) => inPt(x, z));
    return o.x === undefined || inPt(o.x, o.z);
  }
  // Lampes : axe de la longueur, les deux bouts, et maintien entre les murs
  const lightAxis = o => { const t = lightOf(o).rot * Math.PI / 180; return [round(Math.cos(t) * 1e4) / 1e4, round(Math.sin(t) * 1e4) / 1e4]; };
  const lightEnds = o => { const [ux, uz] = lightAxis(o), h = lightOf(o).long / 2; return [[o.x - ux * h, o.z - uz * h], [o.x + ux * h, o.z + uz * h]]; };
  function lightIn(o){
    const r = S.room, half = () => { const a = lightOf(o), [ux, uz] = lightAxis(o).map(Math.abs); return a.rond ? [a.long / 2, a.long / 2] : [(a.long * ux + a.larg * uz) / 2, (a.long * uz + a.larg * ux) / 2]; };
    let [hx, hz] = half(); const k = Math.min(1, r.w / 2 / hx, r.h / 2 / hz);
    if(k < 1){ o.long = Math.max(0.5, Math.floor(lightOf(o).long * k * 2) / 2); [hx, hz] = half(); }   // plus longue que la salle : raccourcie
    o.x = round(Math.max(hx, Math.min(r.w - hx, o.x))); o.z = round(Math.max(hz, Math.min(r.h - hz, o.z)));
    return o;
  }
  // Réglages de la prochaine lampe posée
  const nextLight = () => S.light ||= lightDefaults(sky() ? 'projecteur' : 'reglette');
  const lightDefaults = t => { const m = LIGHT_MODELS[t]; return {type: t, long: m.long, larg: m.larg, rot: 0, coul: m.coul}; };
  // Les lampes que donne un tracé : un bandeau néon s'étire d'un bout à l'autre, les autres font une rangée
  function lightsFrom(s, e){
    const L = nextLight(), len = Math.hypot(e.x - s.x, e.z - s.z);
    const pts = LIGHT_MODELS[L.type].bande && len >= 1 ? [{x: (s.x + e.x) / 2, z: (s.z + e.z) / 2, long: round(len), rot: s.x === e.x ? 90 : 0}] : lightRow(s, e);
    return pts.map(p => { const o = {...L, ...p}; if(LIGHT_MODELS[o.type].rond){ delete o.larg; delete o.rot; } if(!o.rot) delete o.rot; return lightIn(o); });
  }
  // annule un geste qui ferait sortir l'objet de la salle (un objet déjà dehors peut toujours y revenir)
  function keepIn(o, prev){ if(fits(o) || !fits({...o, ...prev})) return true; Object.assign(o, prev); return false; }
  const outside = () => ['mur', 'lumiere', 'element'].flatMap(k => list(k)).filter(isOut);
  const alive = o => o && api().isHere(o) && o.salle === S.room.id;
  const add = (kind, o, chain = false) => api().addItem(S.floor, ARR[kind], o, chain);
  const del = (o, chain = false) => api().removeItem(S.floor, ARR[kindOf(o)], o, chain);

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
    if(S.et) return [];                                   // les couloirs arrivent au rez-de-chaussée
    const r = S.room, t = typeof roomDoorType === 'function' ? roomDoorType(r) : 'STD';
    return (roomDoorsOf(S.floor)[r.id] || []).map(d => {
      const ref = SIDE[d.side], hz = ref === 'N' || ref === 'S';
      // salle découpée : le mur peut être en retrait du bord de l'emprise (encoche)
      const line = hz ? d.y - r.y : d.x - r.x, edge = {N: 0, S: r.h, O: 0, E: r.w}[ref];
      const wall = line === edge ? null : {ref, m: null, x1: hz ? 0 : line, z1: hz ? line : 0, x2: hz ? r.w : line, z2: hz ? line : r.h, len: hz ? r.w : r.h, ep: OUTER_EP, horiz: hz, ux: hz ? 1 : 0, uz: hz ? 0 : 1};
      const M = typeof doorModelAt === 'function' ? DOOR_MODELS[doorModelAt(r, d)] : null;
      const o0 = hz ? r.x : r.y, slide = d.slide && {lo: d.slide.lo - o0, hi: d.slide.hi - o0};   // bornes du glissement, en local
      return {ref, wall, pos: hz ? d.x - r.x : d.y - r.y, l: M ? M.w : DOOR_W[t] || 6, type: t, slide, hz};
    }).concat(linkDoors(), passageDoors());
  }
  // Salle traversée par un couloir (sas…) : les passages ouverts là où le couloir entre et sort
  function passageDoors(){
    const r = S.room; if(!r.passage || typeof passageOpenings !== 'function') return [];
    const doors = roomDoorsOf(S.floor)[r.id] || [];   // passage fermé par une porte : elle est déjà dessinée
    return passageOpenings(r, parseCorridorSegments(S.floor)).filter(o => !doors.some(d => doorKey(d) === doorKey(o))).map(o => {
      const ref = SIDE[o.side], hz = ref === 'N' || ref === 'S';
      return {ref, wall: null, pos: hz ? o.x - r.x : o.y - r.y, l: o.w, type: 'passage', hz, passage: true};
    });
  }
  // Portes de liaison avec une salle collée : comme les portes de la carte, glissées le long du mur commun
  function linkDoors(){
    const r = S.room, OPP = {nord: 'sud', sud: 'nord', est: 'ouest', ouest: 'est'};
    return (typeof roomLinks === 'function' ? roomLinks(S.floor) : []).filter(l => !l.err && (l.a === r || l.b === r)).map(l => {
      const side = l.a === r ? l.side : OPP[l.side], ref = SIDE[side], hz = ref === 'N' || ref === 'S';
      const edge = {N: 0, S: r.h, O: 0, E: r.w}[ref], raw = hz ? l.y - r.y : l.x - r.x, line = Math.abs(raw - edge) <= 4 ? edge : raw;
      const wall = line === edge ? null : {ref, m: null, x1: hz ? 0 : line, z1: hz ? line : 0, x2: hz ? r.w : line, z2: hz ? line : r.h, len: hz ? r.w : r.h, ep: OUTER_EP, horiz: hz, ux: hz ? 1 : 0, uz: hz ? 0 : 1};
      const o0 = hz ? r.x : r.y;
      return {ref, wall, pos: (hz ? l.x : l.y) - o0, l: DOOR_MODELS[l.modele].w, type: 'liaison', hz, link: l, slide: {lo: l.slide.lo - o0, hi: l.slide.hi - o0}};
    });
  }
  const snapV = v => Math.round(v / S.grid) * S.grid;
  const clampIn = p => ({x: Math.max(0, Math.min(S.room.w, p.x)), z: Math.max(0, Math.min(S.room.h, p.z))});
  // identifiant court et unique dans la salle (deux personnes peuvent créer en même temps)
  function newId(kind){
    const all = list(kind); let id;
    do id = PREFIX[kind] + Math.random().toString(36).slice(2, 5); while(all.some(o => o.id === id));
    return id;
  }
  // Portes et fenêtres partagent les murs : pas de débordement, pas de chevauchement.
  function openingFits(w, pos, l, skip){
    if(pos - l / 2 < 0.5 || pos + l / 2 > w.len - 0.5) return 'Ça dépasse du mur.';
    const others = [...portes(), ...fenetres()].filter(o => o !== skip && o.mur === w.ref).concat(autoDoors().filter(d => d.ref === w.ref));
    if(others.some(d => Math.abs(d.pos - pos) < (d.l + l) / 2 + 0.5)) return 'Une porte ou une fenêtre est déjà là.';
    return '';
  }

  // ---------------------------------------------------------------- Modifications
  // edit(obj) avant de toucher un élément (une étape d'annulation) ; changed(...) après.
  function edit(obj, chain = false){ api().remember(obj); if(chain) api().chainLast(); }
  function changed(...objs){ for(const o of objs) api().touch(o); render(); api().rerender(); }
  function removeSel(){
    const o = S.sel?.obj; if(!alive(o)) return;
    del(o);
    if(S.sel.kind === 'mur') for(const x of [...portes(), ...fenetres()].filter(x => x.mur === o.id)) del(x, true);   // ses ouvertures partent avec elle
    S.sel = null; changed(); api().refresh();
  }

  // ---------------------------------------------------------------- Ouverture / fermeture
  function open(floor, room){
    if(!Ed.on) return;
    Object.assign(S, {open: true, floor, room, et: 0, sel: null, tool: 'select', drag: null, hover: null, briefText: null, brief: false});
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
  const TOOLS = [
    ['select', 'V', 'Sélection', '<path d="M6 3l12 10-6 .6 3.4 6.4-2.4 1.3-3.4-6.5L6 18.5z"/>'],
    ['mur', 'M', 'Cloison', '<path d="M4 6h16M12 6v13" stroke-width="3"/>'],
    ['porte', 'P', 'Porte', '<path d="M7 21V4h10v17M4 21h16M14 12v1.5"/>'],
    ['fenetre', 'F', 'Fenêtre', '<rect x="4" y="5" width="16" height="14" rx="1"/><path d="M12 5v14M4 12h16"/>'],
    ['lumiere', 'L', 'Lumière', '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>'],
    ['element', 'E', 'Élément', '<rect x="4" y="7" width="16" height="10" rx="1"/><path d="M8 7v10M12 7v10M16 7v10"/>'],
  ];
  function mount(){
    S.root.innerHTML = `
      <div class="re-top">
        <button class="ed-btn" data-re="close" title="Échap">← Retour à la carte</button>
        <div class="re-title"></div><div class="re-storeys"></div>
        <span class="re-msg"></span><span class="re-grow"></span>
        <span class="re-peers" aria-label="Autres personnes dans cette salle"></span>
        <label class="re-grid">Porte <select data-re-f="doorModel">${Object.entries(DOOR_MODELS).map(([k, m]) => `<option value="${k}" ${k === (S.doorModel || 'POIGNEE') ? 'selected' : ''}>${m.label} · ${m.w}</option>`).join('')}</select></label>
        <label class="re-grid">Grille <select data-re="grid"><option value="0.5">0,5</option><option value="1" selected>1</option><option value="2">2</option><option value="5">5</option></select> stud</label>
        <button class="ed-btn re-brief-btn" data-re="brief" title="Voir la fiche de construction pendant que tu dessines">📄 Fiche</button>
        <button class="ed-btn" data-re="fit" title="Recadrer (0)">Recadrer</button>
        <button class="ed-btn" data-re="undo" title="Annuler (Ctrl+Z)">↶</button>
        <button class="ed-btn" data-re="redo" title="Rétablir (Ctrl+Maj+Z)">↷</button>
        <button class="ed-btn ed-primary" data-re="save" title="Ctrl+S">Enregistrer…</button>
      </div>
      <div class="re-body">
        <div class="re-rail">${TOOLS.map(([t, k, label, icon]) => `<button data-re-tool="${t}" title="${label} (${k})"><svg viewBox="0 0 24 24">${icon}</svg><span>${label}</span></button>`).join('')}</div>
        <div class="re-stage"><svg class="re-svg" xmlns="${NS}"></svg><div class="re-cursors"></div><div class="re-hint"></div></div>
        <aside class="re-panel"></aside>
        <aside class="re-brief" hidden><header><b>Fiche de construction</b><span class="re-grow"></span><button class="ed-btn" data-re="brief-copy">Copier</button><button class="ed-btn" data-re="brief" title="Fermer">✕</button></header>
          <p class="ed-hint">Mise à jour pendant que tu dessines. Les lignes qui changent s’allument un instant.</p><pre class="re-brief-text"></pre></aside>
      </div>`;
    const svg = S.root.querySelector('.re-svg');
    S.root.addEventListener('click', e => {
      const b = e.target.closest('[data-re]'), t = e.target.closest('[data-re-tool]'), peer = e.target.closest('[data-re-peer]');
      if(t){ setTool(t.dataset.reTool); return; }
      if(peer){ goToPeer(peer.dataset.rePeer); return; }
      if(!b) return;
      const k = b.dataset.re;
      if(k === 'close') close();
      if(k === 'brief'){ S.brief = !S.brief; S.briefText = null; render(); requestAnimationFrame(() => { fit(); render(); }); }
      if(k === 'brief-copy'){ navigator.clipboard?.writeText(S.briefText || '').then(() => { b.textContent = 'Copié ✓'; setTimeout(() => b.textContent = 'Copier', 1500); }); }
      if(k === 'fit'){ fit(); render(); }
      if(k === 'rect'){ api().shape.rect(S.room); render(); say('La salle est redevenue un rectangle.', 'ok'); }
      if(k === 'undo') api().undo();
      if(k === 'redo') api().redo();
      if(k === 'save'){ close(); api().save(); }
      if(k === 'del') removeSel();
      if(k === 'tpl-apply') applyTpl();
      if(k === 'tpl-save') saveTpl();
      if(k === 'tpl-del') delTpl();
      if(k === 'light-copy') copyLight();
      if(k.startsWith('align-')) align(k.slice(6));
      if(k === 'amb-reset') resetAmb();
      if(k === 'addst') addStorey();
      if(k === 'delst') removeStorey();
      if(k === 'addlow') addLower();
      if(k === 'dellow') removeLower();
      if(k === 'st'){ S.et = +b.dataset.et; S.sel = null; S.drag = null; render(); }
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

  function setTool(t){ if(t === 'lumiere') S.sel = null; S.tool = t; S.drag = null; S.hover = null; render(); }

  function hint(){
    const k = (key, what) => `<span><kbd>${key}</kbd> ${what}</span>`, esc_ = k('Échap', 'sélection');
    if(S.tool === 'mur') return '<b>Clique-glisse pour tracer une cloison</b> (droite, alignée sur la grille)' + esc_;
    if(S.tool === 'porte') return '<b>Clique sur un mur pour y poser une porte</b>' + esc_;
    if(S.tool === 'fenetre') return '<b>Clique sur un mur pour y poser une fenêtre</b>' + esc_;
    if(S.tool === 'lumiere') return (LIGHT_MODELS[nextLight().type].bande ? '<b>Glisse pour tracer un bandeau néon de la longueur voulue</b> (simple clic : longueur réglée à droite)' : `<b>Clique pour poser une lampe, ou glisse pour une rangée</b> (une tous les ${S.lightGap} studs)`) + '<span>Modèle et taille : à droite</span>' + k('R', 'tourner') + esc_;
    if(S.tool === 'element') return '<b>Clique-glisse un rectangle pour poser un élément</b> (escalier, plateforme, comptoir, objet…)' + esc_;
    const kind = S.sel?.kind, sup = k('Flèches', 'déplacer (Maj : ×5)') + k('Suppr', 'supprimer');
    if(kind === 'mur') return '<b>Glisse la cloison pour la déplacer, ses bouts pour l’allonger</b>' + sup;
    if(kind === 'porte' || kind === 'fenetre') return '<b>Glisse-la le long de son mur</b>' + sup;
    if(kind === 'lumiere') return '<b>Glisse la lampe pour la déplacer, ses bouts pour changer sa taille</b>' + k('R', 'tourner') + sup;
    if(kind === 'element') return '<b>Glisse pour déplacer, tire un coin pour redimensionner</b>' + sup;
    return '<b>Clique un élément pour le régler</b>' + TOOLS.slice(1).map(([, key, label]) => k(key, label.toLowerCase())).join('') + k('Molette', 'zoom');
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
  const svgEl = () => S.root.querySelector('.re-svg');
  function point(e){
    const v = viewBox(svgEl());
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
  const HIT = '[data-re-obj],[data-re-end],[data-re-corner],[data-re-swall],[data-re-splus],[data-re-auto],[data-re-lend]';
  const objAt = el => { const [arr, id] = el.dataset.reObj.split(':'); return (S.floor[arr] || []).find(o => o.salle === S.room.id && o.id === id); };
  function onDown(e){
    const svg = e.currentTarget;
    if(e.button === 1 || e.button === 2 || (e.button === 0 && S.tool === 'select' && !e.target.closest(HIT))){
      S.drag = {type: 'pan', sx: e.clientX, sy: e.clientY, view: {...S.view}, moved: false};
      svg.setPointerCapture(e.pointerId); return;
    }
    if(e.button !== 0) return;
    svg.setPointerCapture(e.pointerId);
    const p = point(e), q = clampIn({x: snapV(p.x), z: snapV(p.z)});
    if(S.tool === 'mur'){ S.drag = {type: 'newwall', s: q, e: q}; render(); return; }
    if(S.tool === 'porte' || S.tool === 'fenetre'){ placeOpening(S.tool, p); return; }
    if(S.tool === 'lumiere'){ S.drag = {type: 'newlights', s: q, e: q}; render(); return; }
    if(S.tool === 'element'){ S.drag = {type: 'newel', s: q, e: q}; render(); return; }
    const sp = e.target.closest('[data-re-splus]'), sw = e.target.closest('[data-re-swall]');
    if(sp){ api().shape.plus(S.floor, S.room, +sp.dataset.reSplus, v => Math.round(v / S.grid) * S.grid); render(); return; }
    if(sw){
      const r = S.room;
      api().remember(r);
      S.drag = {type: 'shape', floor: S.floor, obj: r, mode: 'wall:' + sw.dataset.reSwall, origAbs: api().shape.absPoly(r), ax: p.x + r.x, az: p.z + r.y,
        snap: v => Math.round(v / S.grid) * S.grid, moved: false};
      return;
    }
    const auto = e.target.closest('[data-re-auto]');
    if(auto && S.tool === 'select'){
      const d = autoDoors()[+auto.dataset.reAuto];
      if(!d?.slide){ say('Cette porte est au bout d’un couloir qui arrive sur la salle : déplace le couloir sur la carte.', 'warn'); return; }
      S.drag = {type: 'auto', d, p, moved: false}; return;
    }
    const end = e.target.closest('[data-re-end]'), corner = e.target.closest('[data-re-corner]'), hit = e.target.closest('[data-re-obj]');
    if(end && S.sel?.kind === 'mur'){ S.drag = {type: 'end', obj: S.sel.obj, n: +end.dataset.reEnd, p, moved: false}; return; }
    if(corner && S.sel?.kind === 'element'){ S.drag = {type: 'corner', obj: S.sel.obj, c: corner.dataset.reCorner, p, orig: {...S.sel.obj}, moved: false}; return; }
    const lend = e.target.closest('[data-re-lend]');
    if(lend && S.sel?.kind === 'lumiere'){ S.drag = {type: 'lend', obj: S.sel.obj, n: +lend.dataset.reLend, p, orig: {...S.sel.obj}, moved: false}; return; }
    if(!hit) return;
    const o = objAt(hit); if(!o) return;
    const kind = kindOf(o);
    S.sel = {kind, obj: o};
    S.drag = {type: kind === 'porte' || kind === 'fenetre' ? 'opening' : 'move', obj: o, p, orig: {...o}, moved: false};
    render();
  }
  function onMove(e){
    const p = point(e), d = S.drag;
    S.pointer = {x: p.x, z: p.z, on: true};
    if(!d){ if(S.tool === 'porte' || S.tool === 'fenetre'){ S.hover = openingPreview(S.tool, p); render(); } return; }
    if(d.type === 'pan'){
      const v = viewBox(svgEl());
      if(Math.hypot(e.clientX - d.sx, e.clientY - d.sy) > 3) d.moved = true;
      S.view = {...d.view, x: d.view.x - (e.clientX - d.sx) * v.unit, y: d.view.y - (e.clientY - d.sy) * v.unit};
      render(); return;
    }
    if(d.type === 'shape'){
      const r = S.room, x0 = r.x, y0 = r.y;
      if(api().shape.drag(d, p.x + r.x - d.ax, p.z + r.y - d.az)){
        d.moved = true;
        // l'emprise peut changer d'origine : la vue suit pour que rien ne saute à l'écran
        S.view = {...S.view, x: S.view.x - (r.x - x0), y: S.view.y - (r.y - y0)};
        api().shape.moved(); api().touch(r); render(); api().rerender();
      }
      return;
    }
    const q = clampIn({x: snapV(p.x), z: snapV(p.z)});
    if(d.type === 'newwall' || d.type === 'newlights'){
      d.e = Math.abs(q.x - d.s.x) >= Math.abs(q.z - d.s.z) ? {x: q.x, z: d.s.z} : {x: d.s.x, z: q.z};
      render(); return;
    }
    if(d.type === 'newel'){ d.e = q; render(); return; }
    if(d.type === 'auto'){
      const r = S.room, k = d.d.hz ? 'x' : 'z', v = Math.max(d.d.slide.lo, Math.min(d.d.slide.hi, snapV(d.d.pos + p[k] - d.p[k])));
      const L = d.d.link, owner = L ? L.a : r;
      if(!d.moved){ if(Math.abs(p[k] - d.p[k]) < 0.5) return; d.moved = true; edit(owner); }
      if(L) L.L.at = round(v + (k === 'x' ? r.x : r.y) - (k === 'x' ? owner.x : owner.y));
      else r.porteAt = round(v);
      changed(owner); api().refresh(); render(); return;
    }
    if(!alive(d.obj)){ S.drag = null; render(); return; }      // supprimé par quelqu'un d'autre
    if(!d.moved){
      if(Math.hypot(p.x - d.p.x, p.z - d.p.z) < 0.5) return;
      d.moved = true; edit(d.obj);
      // les ouvertures d'une cloison qu'on raccourcit peuvent devoir glisser : elles sont mémorisées avec elle
      if(d.type === 'end'){ d.ops = [...portes(), ...fenetres()].filter(x => x.mur === d.obj.id); for(const x of d.ops) edit(x, true); }
    }
    const o = d.obj, r = S.room, g = d.orig;
    const prev = {x: o.x, z: o.z, w: o.w, d: o.d, x1: o.x1, z1: o.z1, x2: o.x2, z2: o.z2};
    for(const k in prev) if(prev[k] === undefined) delete prev[k];
    if(d.type === 'move'){
      let dx = snapV(p.x - d.p.x), dz = snapV(p.z - d.p.z);
      if(S.sel.kind === 'mur'){
        dx = Math.max(-Math.min(g.x1, g.x2), Math.min(r.w - Math.max(g.x1, g.x2), dx));
        dz = Math.max(-Math.min(g.z1, g.z2), Math.min(r.h - Math.max(g.z1, g.z2), dz));
        Object.assign(o, {x1: g.x1 + dx, x2: g.x2 + dx, z1: g.z1 + dz, z2: g.z2 + dz});
      } else {
        const w = g.w || 0, dd = g.d || 0;
        o.x = Math.max(0, Math.min(r.w - w, g.x + dx)); o.z = Math.max(0, Math.min(r.h - dd, g.z + dz));
        if(S.sel.kind === 'lumiere') lightIn(o);
      }
      if(!keepIn(o, prev)) say('Hors de la salle : l’objet reste à l’intérieur des murs.', 'warn');
      changed(o); return;
    }
    if(d.type === 'end'){
      if(o.z1 === o.z2) o['x' + d.n] = q.x; else o['z' + d.n] = q.z;
      if(!keepIn(o, prev)) say('Hors de la salle : la cloison s’arrête au mur.', 'warn');
      const w = wallOf(o.id);
      for(const x of d.ops) x.pos = Math.max(x.l / 2 + 0.5, Math.min(w.len - x.l / 2 - 0.5, x.pos));
      changed(o, ...d.ops); return;
    }
    if(d.type === 'lend'){                                   // bout d'une lampe : l'autre bout ne bouge pas (rond : diamètre)
      const a = lightOf(g), [ux, uz] = lightAxis(g), s = d.n ? 1 : -1, grid = v => Math.max(0.5, Math.round(v / Math.min(S.grid, 1)) * Math.min(S.grid, 1)), was = {x: o.x, z: o.z, long: lightOf(o).long};
      const pull = ((p.x - d.p.x) * ux + (p.z - d.p.z) * uz) * s;   // distance tirée vers l'extérieur
      if(a.rond) o.long = Math.min(S.room.w, S.room.h, grid(a.long + 2 * pull));
      else {
        const F = lightEnds(g)[d.n ? 0 : 1], hit = (c, f, max) => Math.abs(c) < 1e-6 ? Infinity : ((c > 0 ? max : 0) - f) / c;
        const room = Math.min(hit(ux * s, F[0], r.w), hit(uz * s, F[1], r.h));
        o.long = round(Math.max(0.5, Math.min(room, grid(a.long + pull))));
        o.x = round(F[0] + ux * s * o.long / 2); o.z = round(F[1] + uz * s * o.long / 2);
      }
      if(a.rond) lightIn(o);
      if(!keepIn(o, was)) say('Hors de la salle : la lampe s’arrête au mur.', 'warn');
      changed(o); return;
    }
    if(d.type === 'corner'){
      const W = d.c.includes('w') ? Math.min(q.x, g.x + g.w - 1) : g.x, E = d.c.includes('e') ? Math.max(q.x, g.x + 1) : g.x + g.w;
      const N = d.c.includes('n') ? Math.min(q.z, g.z + g.d - 1) : g.z, Sz = d.c.includes('s') ? Math.max(q.z, g.z + 1) : g.z + g.d;
      Object.assign(o, {x: W, z: N, w: round(E - W), d: round(Sz - N)});
      if(!keepIn(o, prev)) say('Hors de la salle : l’élément reste à l’intérieur des murs.', 'warn');
      changed(o); return;
    }
    if(d.type === 'opening'){
      const w = wallOf(o.mur); if(!w) return;
      const pos = snapV(project(w, p).pos);
      if(!openingFits(w, pos, o.l, o)) o.pos = pos;
      changed(o);
    }
  }
  function onUp(){
    const d = S.drag; S.drag = null;
    if(!d) return;
    if(d.type === 'pan'){ if(!d.moved) S.sel = null; render(); return; }
    if(d.type === 'shape'){ if(d.moved){ const X = d.origAbs.map(q => q[0]), Y = d.origAbs.map(q => q[1]); api().shape.finish(S.room, (Math.min(...X) + Math.max(...X)) / 2, (Math.min(...Y) + Math.max(...Y)) / 2); } render(); return; }
    if(d.type === 'auto'){ if(d.moved) say(d.d.link ? 'Porte de liaison déplacée le long du mur commun.' : `Porte de la carte à ${S.room.porteAt} studs du coin. Elle reste face au couloir.`, 'ok'); render(); return; }
    if(d.type === 'newwall'){
      const len = Math.hypot(d.e.x - d.s.x, d.e.z - d.s.z);
      if(len < 2){ render(); say('Cloison trop courte : clique-glisse sur au moins 2 studs.', 'warn'); return; }
      const [s, t] = (d.s.x + d.s.z <= d.e.x + d.e.z) ? [d.s, d.e] : [d.e, d.s];   // début à l'ouest ou au nord
      if(!fits({x1: s.x, z1: s.z, x2: t.x, z2: t.z})){ render(); say('Cloison hors de la salle : dessine-la entre les murs.', 'warn'); return; }
      const m = stamp({salle: S.room.id, id: newId('mur'), x1: round(s.x), z1: round(s.z), x2: round(t.x), z2: round(t.z), ep: 1});
      add('mur', m); S.sel = {kind: 'mur', obj: m};
      changed(); api().refresh(); say(`Cloison ${m.id} : ${round(len)} studs.`, 'ok'); return;
    }
    if(d.type === 'newlights'){
      const pts = lightsFrom(d.s, d.e).filter(fits), made = [];
      if(!pts.length){ render(); say('Lumière hors de la salle : pose-la entre les murs.', 'warn'); return; }
      pts.forEach((pt, i) => {
        const l = stamp({salle: S.room.id, id: newId('lumiere'), ...pt, int: 1.5, portee: Math.max(14, height() + 4)});
        add('lumiere', l, i > 0); made.push(l);
      });
      S.sel = {kind: 'lumiere', obj: made[made.length - 1]}; S.tool = 'select';
      changed(); api().refresh(); say(made.length > 1 ? `${made.length} lumières posées (une seule annulation).` : 'Lumière posée.', 'ok'); return;
    }
    if(d.type === 'newel'){
      let x = Math.min(d.s.x, d.e.x), z = Math.min(d.s.z, d.e.z), w = Math.abs(d.e.x - d.s.x), dd = Math.abs(d.e.z - d.s.z);
      if(w < 1 || dd < 1){ w = Math.max(w, 4); dd = Math.max(dd, 4); x = Math.min(x, S.room.w - w); z = Math.min(z, S.room.h - dd); }   // simple clic : 4 × 4
      if(!fits({x, z, w, d: dd})){ render(); say('Élément hors de la salle : dessine-le entre les murs.', 'warn'); return; }
      const el = stamp({salle: S.room.id, id: newId('element'), x: round(x), z: round(z), w: round(w), d: round(dd), h: EL_HEIGHT.objet, type: 'objet'});
      add('element', el); S.sel = {kind: 'element', obj: el}; S.tool = 'select';
      changed(); api().refresh(); say(`Élément ${el.id} : ${round(w)} × ${round(dd)} studs. Choisis son type à droite.`, 'ok'); return;
    }
    if(d.moved && d.type === 'end' && d.obj.x1 === d.obj.x2 && d.obj.z1 === d.obj.z2){ S.sel = {kind: 'mur', obj: d.obj}; removeSel(); return; }
    if(d.moved) api().refresh();
  }
  // Rangée de lumières entre deux points, espacées de S.lightGap (au moins une)
  function lightRow(s, e){
    const len = Math.hypot(e.x - s.x, e.z - s.z);
    if(len < S.lightGap / 2) return [s];
    const n = Math.max(1, Math.round(len / S.lightGap));
    return Array.from({length: n + 1}, (_, i) => ({x: s.x + (e.x - s.x) * i / n, z: s.z + (e.z - s.z) * i / n}));
  }

  function openingPreview(kind, p){
    const near = nearestWall(p, Math.max(3, 14 * viewBox(svgEl()).unit));
    if(!near) return null;
    const l = kind === 'porte' ? DOOR_MODELS[S.doorModel || 'POIGNEE'].w : 8, pos = Math.max(l / 2 + 0.5, Math.min(near.w.len - l / 2 - 0.5, snapV(near.pos)));
    return {kind, w: near.w, pos, l, err: openingFits(near.w, pos, l)};
  }
  function placeOpening(kind, p){
    const h = openingPreview(kind, p);
    if(!h){ say('Clique sur un mur (le contour de la salle ou une cloison).', 'warn'); return; }
    if(h.err){ say(h.err, 'warn'); return; }
    const o = stamp(kind === 'porte'
      ? {salle: S.room.id, id: newId('porte'), mur: h.w.ref, pos: round(h.pos), l: h.l, h: DOOR_MODELS[S.doorModel || 'POIGNEE'].h, type: 'STD', modele: S.doorModel || 'POIGNEE'}
      : {salle: S.room.id, id: newId('fenetre'), mur: h.w.ref, pos: round(h.pos), l: h.l, h: 4, alt: 4, type: 'vitre'});
    add(kind, o);
    S.sel = {kind, obj: o}; S.tool = 'select'; S.hover = null;
    changed(); api().refresh(); say(`${kind === 'porte' ? 'Porte' : 'Fenêtre'} ${o.id} posée.`, 'ok');
  }

  // ---------------------------------------------------------------- Étages et ciel ouvert (réglages de la salle)
  const DRAWN = () => Object.values(ARR).some(a => (S.floor[a] || []).some(o => o.salle === S.room.id));
  const purposeOf = r => { const had = r.role; delete r.role; const t = typeof getRoomPurpose === 'function' ? getRoomPurpose(r, S.floor) : ''; if(had !== undefined) r.role = had; return t; };
  function setStoreys(list){ if(list.length > 1) S.room.etages = list; else delete S.room.etages; }
  // Ambiance : on ne garde que ce qui diffère des réglages de la catégorie
  function ambField(path, v){
    const r = S.room, D = ambianceDefaults({...r, amb: {}}), [a, b] = path.split('.');
    const amb = JSON.parse(JSON.stringify(r.amb || {}));
    if(b){
      const def = D[a]?.[b] ?? '', o = amb[a] || {};
      if(v === '' || v === def || (b === 'h' && !(v > 0))) delete o[b]; else o[b] = b === 'h' ? Math.min(20, Math.max(0.5, v)) : v;
      if(Object.keys(o).length) amb[a] = o; else delete amb[a];
    } else if(a === 'lum'){ if(v === D.lum) delete amb.lum; else amb.lum = v; }
    else { if(v) delete amb[a]; else amb[a] = false; }
    if(JSON.stringify(amb) === JSON.stringify(r.amb || {})) return;
    edit(r); if(Object.keys(amb).length) r.amb = amb; else delete r.amb;
    changed(r); api().refresh(); say('Ambiance mise à jour dans la fiche.', 'ok');
  }
  function resetAmb(){ const r = S.room; if(!r.amb) return; edit(r); delete r.amb; changed(r); api().refresh(); say('Ambiance remise aux réglages de la catégorie.', 'ok'); }
  // ---------------------------------------------------------------- Gabarits
  // « Sas » est fourni ; les autres sont créés par l'équipe à partir d'une salle dessinée, et partagés avec la carte.
  const sasHoriz = () => { const r = S.room, ops = typeof passageOpenings === 'function' ? passageOpenings(r, parseCorridorSegments(S.floor)) : [];
    return ops.length ? ops.some(o => o.side === 'est' || o.side === 'ouest') : r.w >= r.h; };
  const tplList = () => [{id: '@sas', nom: 'Sas (2 cloisons + 2 portes)', builtin: true}, ...api().templates()];
  const tplOf = id => id === '@sas' ? sasTemplate(S.room, sasHoriz(), 'AIRLOCK_S') : api().templates().find(t => t.id === id);
  function tplBox(){
    const L = tplList(), cur = L.find(t => t.id === S.tpl) || L[0], t = tplOf(cur.id);
    const count = t ? TEMPLATE_KINDS.reduce((n, k) => n + (t[k] || []).length, 0) : 0;
    return `<details class="re-texts" ${S.tplOpen !== false ? 'open' : ''} data-re-tplbox><summary>Gabarits</summary>
      <div class="ed-grid2"><div class="ed-wide">${field('Gabarit', 'tpl', cur.id, null, L.map(x => [x.id, x.nom + (x.builtin ? ' · fourni' : ` · ${x.w} × ${x.h}`)]))}</div></div>
      <p class="ed-hint">${count} objet(s)${cur.builtin ? ', placés selon le sens du couloir' : ''} ; adapté à la taille de cette salle, ajouté à ${STNAME(S.et).toLowerCase()}. Un seul Ctrl+Z l’enlève.</p>
      <div class="ed-actions"><button class="ed-btn ed-primary" data-re="tpl-apply">Appliquer à cette salle</button>${cur.builtin ? '' : '<button class="ed-btn ed-danger" data-re="tpl-del">Supprimer ce gabarit</button>'}</div>
      <label>Nom du nouveau gabarit<input type="text" maxlength="60" data-re-f="tplname" value="${esc(S.tplName || '')}" placeholder="ex. Bureau double, Sas à fouille…"></label>
      <div class="ed-actions"><button class="ed-btn" data-re="tpl-save">Enregistrer cette salle comme gabarit</button></div>
      <p class="ed-hint">Le gabarit garde les cloisons, portes, fenêtres, lumières et éléments de ${STNAME(S.et).toLowerCase()}. Il est partagé avec toute l’équipe une fois la carte enregistrée.</p></details>`;
  }
  function applyTpl(){
    const id = S.tpl || '@sas', t = tplOf(id); if(!t) return;
    const n = api().applyTemplate(S.floor, S.room, t, S.et);
    changed(); api().refresh(); render(); say(`Gabarit « ${t.nom} » appliqué : ${n} objet(s) ajouté(s).`, 'ok');
  }
  function saveTpl(){
    const nom = (S.tplName || '').trim();
    if(!nom){ say('Donne un nom au gabarit avant de l’enregistrer.', 'warn'); return; }
    if(!TEMPLATE_KINDS.some(k => list({cloisons: 'mur', ouvertures: 'porte', fenetres: 'fenetre', lumieres: 'lumiere', elements: 'element'}[k]).length)){ say('Rien de dessiné dans cette salle : le gabarit serait vide.', 'warn'); return; }
    const t = api().saveTemplate(S.floor, S.room, S.et, nom);
    S.tpl = t.id; S.tplName = ''; api().refresh(); render(); say(`Gabarit « ${nom} » créé. Enregistre la carte pour le partager.`, 'ok');
  }
  function delTpl(){
    const t = api().templates().find(x => x.id === S.tpl); if(!t) return;
    api().removeTemplate(t); S.tpl = '@sas'; api().refresh(); render(); say(`Gabarit « ${t.nom} » supprimé (Ctrl+Z pour le remettre).`, 'ok');
  }

  // ---------------------------------------------------------------- Flèches du clavier
  // Déplace l'objet choisi d'un pas de grille (Maj : 5 pas). Une porte ou une fenêtre glisse le long de son mur.
  // Garder la touche enfoncée ne crée qu'une seule étape d'annulation.
  function nudge(dx, dz, big, repeat){
    const o = S.sel?.obj, kind = S.sel?.kind; if(!alive(o)) return;
    const step = S.grid * (big ? 5 : 1);
    if(repeat && S.nudged === o) edit(o, true); else edit(o);
    S.nudged = o;
    if(kind === 'porte' || kind === 'fenetre'){
      const w = wallOf(o.mur), d = (w.horiz ? dx : dz) * step;
      if(!d){ say('Une porte ou une fenêtre glisse seulement le long de son mur.', 'warn'); return; }
      const pos = round(o.pos + d), err = openingFits(w, pos, o.l, o);
      if(err){ say(err, 'warn'); return; }
      o.pos = pos;
    } else {
      const prev = {x: o.x, z: o.z, x1: o.x1, z1: o.z1, x2: o.x2, z2: o.z2};
      for(const k in prev) if(prev[k] === undefined) delete prev[k];
      if('x1' in o){ o.x1 = round(o.x1 + dx * step); o.x2 = round(o.x2 + dx * step); o.z1 = round(o.z1 + dz * step); o.z2 = round(o.z2 + dz * step); }
      else { o.x = round(o.x + dx * step); o.z = round(o.z + dz * step); if(kind === 'lumiere') lightIn(o); }
      if(!keepIn(o, prev)){ say('Hors de la salle : l’objet reste à l’intérieur des murs.', 'warn'); return; }
    }
    changed(o); api().refresh(); render();
  }

  // ---------------------------------------------------------------- Alignement
  // Centre l'objet choisi : dans la salle, ou une porte / fenêtre au milieu de son mur (demi-stud permis pour les salles impaires)
  function align(how){
    const o = S.sel?.obj, kind = S.sel?.kind, r = S.room; if(!alive(o)) return;
    edit(o);
    if(kind === 'porte' || kind === 'fenetre'){
      const w = wallOf(o.mur), err = openingFits(w, w.len / 2, o.l, o);
      if(err){ say(`Impossible de centrer : ${err.toLowerCase()}`, 'warn'); return; }
      o.pos = w.len / 2;
    } else if(kind === 'mur'){
      if(how === 'x' && o.x1 === o.x2){ o.x1 = o.x2 = r.w / 2; }
      else if(how === 'z' && o.z1 === o.z2){ o.z1 = o.z2 = r.h / 2; }
      else if(how === 'x'){ const L = o.x2 - o.x1; o.x1 = (r.w - L) / 2; o.x2 = o.x1 + L; }
      else { const L = o.z2 - o.z1; o.z1 = (r.h - L) / 2; o.z2 = o.z1 + L; }
    } else if('x' in o){
      if(how === 'x') o.x = (r.w - (o.w || 0)) / 2; else o.z = (r.h - (o.d || 0)) / 2;
    }
    changed(o); api().refresh(); render(); say(how === 'wall' ? 'Centré sur son mur.' : `Centré ${how === 'x' ? 'est-ouest' : 'nord-sud'} dans la salle.`, 'ok');
  }
  // Lampes : quart de tour (touche R), et copie des réglages sur les lampes du même modèle
  function rotateLight(){
    const o = S.sel?.obj;
    if(S.tool === 'lumiere'){ const L = nextLight(); L.rot = L.rot === 90 ? 0 : 90; render(); say(`Prochaines lampes : ${L.rot ? 'nord-sud' : 'est-ouest'}.`, 'ok'); return; }
    if(S.sel?.kind !== 'lumiere' || !alive(o)) return;
    if(lightOf(o).rond){ say('Une lampe ronde n’a pas de sens.', 'warn'); return; }
    edit(o); const v = (lightOf(o).rot + 90) % 180; if(v) o.rot = v; else delete o.rot;
    lightIn(o); changed(o); api().refresh(); render();
  }
  const sameLights = o => list('lumiere').filter(x => x !== o && x.type === o.type);
  function copyLight(){
    const o = S.sel?.obj; if(S.sel?.kind !== 'lumiere' || !alive(o)) return;
    const L = sameLights(o);
    L.forEach((x, i) => { edit(x, i > 0); for(const k of ['long', 'larg', 'rot', 'pose', 'haut', 'etat', 'coul', 'int', 'portee']) if(o[k] === undefined) delete x[k]; else x[k] = o[k]; lightIn(x); });
    changed(...L); api().refresh(); say(`${L.length} lampe(s) réglée(s) pareil (une seule annulation).`, 'ok');
  }
  const alignBtns = kind => kind === 'porte' || kind === 'fenetre'
    ? '<div class="ed-actions"><button class="ed-btn" data-re="align-wall">⇹ Centrer sur le mur</button></div>'
    : '<div class="ed-actions"><button class="ed-btn" data-re="align-x">↔ Centrer est-ouest</button><button class="ed-btn" data-re="align-z">↕ Centrer nord-sud</button></div>';

  // Modèle des portes posées par la carte (là où un couloir arrive) : vide = celui du type de porte de la salle
  function autoModelField(){
    const r = S.room, def = ROOM_DOOR_MODEL[roomDoorType({...r, porteModele: undefined})];
    return `<div class="ed-grid2"><div class="ed-wide">${field('Modèle des portes de la carte', 'porteModele', r.porteModele || '', null,
      [['', r.passage && !r.sas ? 'Aucune porte (passages ouverts)' : `Selon le type (${DOOR_MODELS[def]?.label || '—'})`], ...Object.entries(DOOR_MODELS).map(([k, m]) => [k, `${m.label} · ${m.w} × ${m.h}`])])}</div></div>`
      + perDoorField();
  }
  // Une porte par mur : modèle propre à cette porte (salles à plusieurs portes)
  function perDoorField(){
    const r = S.room, ds = doorSlots(S.floor, r, roomDoorsOf(S.floor)[r.id] || []), open = r.passage && !r.sas; if(ds.length < (open ? 1 : 2)) return '';
    const lab = x => `Mur ${x.side} · ${x.road ? 'route' : 'couloir'}`;
    return `<div class="ed-links"><b>Porte par porte</b>${ds.map(d => {
      const side = doorKey(d), same = ds.filter(x => lab(x) === lab(d)), name = same.length > 1 ? `${lab(d)} ${same.indexOf(d) + 1}` : lab(d);
      const cur = r.portesModeles?.[side] || '', base = doorModelAt({...r, portesModeles: undefined}, d);
      const opts = [['', d.opt ? (open ? 'Aucune porte (passage ouvert)' : 'Aucune porte') : `Comme la salle (${DOOR_MODELS[base].label})`], ...Object.entries(DOOR_MODELS).map(([k, m]) => [k, `${m.label} · ${m.w} × ${m.h}`])];
      return `<label>${name}<select data-re-pmod="${side}">${opts.map(([k, t]) => `<option value="${k}" ${k === cur ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`;
    }).join('')}</div>`;
  }
  document.addEventListener('change', e => {
    const inp = e.target.closest?.('[data-re-pmod]'); if(!inp || !S.room) return;
    const r = S.room, side = inp.getAttribute('data-re-pmod'), v = inp.value;
    edit(r);
    if(v) (r.portesModeles ||= {})[side] = v;
    else if(r.portesModeles){ delete r.portesModeles[side]; if(!Object.keys(r.portesModeles).length) delete r.portesModeles; }
    changed(r); api().refresh(); render(); say(`Porte ${side.split(':')[0]} : ${v ? DOOR_MODELS[v].label : 'comme le reste de la salle'}.`, 'ok');
  });
  function roomField(k, v){
    const r = S.room;
    if(k === 'porteModele'){
      if((r.porteModele || '') === v) return;
      edit(r); if(v) r.porteModele = v; else delete r.porteModele;
      changed(r); api().refresh(); say('Modèle des portes de la salle changé (carte et fiche).', 'ok'); return;
    }
    if(k === 'interior'){
      if((r.interior || 'none') === v) return;
      edit(r); r.interior = v; changed(r); api().refresh(); say('Type d’aménagement changé : la proposition de la fiche suit.', 'ok'); return;
    }
    if(k === 'role' || k === 'fiche'){
      // rôle : le texte généré tant qu'on ne l'a pas réécrit ; vide = revenir au texte généré
      const val = v.trim(), gen = k === 'role' ? purposeOf(r) : '';
      if((r[k] || '') === (val === gen ? '' : val)) return;
      edit(r); if(!val || val === gen) delete r[k]; else r[k] = val;
      changed(r); api().refresh(); say(k === 'role' ? 'Rôle de la salle mis à jour dans la fiche.' : 'Consignes mises à jour dans la fiche.', 'ok'); return;
    }
    if(k === 'ciel'){
      const on = v === '1';
      const others = [...Array(levels().length).keys()].slice(1).concat(lows().map((_, i) => -i - 1));
      if(on && others.some(i => Object.keys(ARR).some(kd => list(kd, i).length))){
        say('Vide d’abord les étages : une salle à ciel ouvert n’en a qu’un.', 'warn'); render(); return;
      }
      edit(r);
      if(on){ r.ciel = true; delete r.etages; delete r.sous; S.et = 0; } else if(OPEN_AIR.has(r.interior)) r.ciel = false; else delete r.ciel;   // parking… couvert : à noter
      changed(r); api().refresh(); say(on ? 'Salle à ciel ouvert : pas de toit dans la fiche.' : 'Salle couverte.', 'ok'); return;
    }
    if(k === 'sh'){
      const h = Number(v);
      if(!(h >= 6)){ say('Un étage fait au moins 6 studs.', 'warn'); render(); return; }
      if(S.et < 0){
        const low = [...lows()]; low[-S.et - 1] = round(h);
        const depth = low.reduce((a, b) => a + b, 0), max = maxDepth(S.floor.level);
        if(depth > max){ say(`Trop profond : ${depth} studs, il n’y a que ${max} studs jusqu’au niveau suivant.`, 'warn'); render(); return; }
        edit(r); r.sous = low; changed(r); api().refresh(); return;
      }
      const list = [...levels()]; list[S.et] = round(h);
      edit(r); if(list.length === 1){ r.dim = `${r.w} × ${r.h} × ${list[0]}`; delete r.etages; } else setStoreys(list);
      changed(r); api().refresh();
    }
  }
  function addStorey(){
    if(sky()) return;
    const list = [...levels()], nh = Math.min(list[list.length - 1], 12);   // le niveau s'agrandit pour lui (room-brief.js, computeLevels)
    edit(S.room); setStoreys([...list, nh]); S.et = list.length; S.sel = null;
    changed(S.room); api().refresh(); say(`${STNAME(S.et)} ajouté (${nh} studs). Pose un escalier en bas pour y monter.`, 'ok');
  }
  function removeStorey(){
    const list = levels(), last = list.length - 1; if(last < 1) return;
    edit(S.room); setStoreys(list.slice(0, last));
    for(const kd of Object.keys(ARR)) for(const o of list_(kd, last)) del(o, true);   // son contenu part avec lui (une seule annulation)
    S.et = Math.min(S.et, last - 1); S.sel = null;
    changed(S.room); api().refresh(); say(`${STNAME(last)} supprimé (Ctrl+Z pour le rétablir).`, 'ok');
  }
  const list_ = (kd, et) => list(kd, et);
  function addLower(){
    if(sky()) return;
    const low = [...lows()], depth = low.reduce((a, b) => a + b, 0), max = maxDepth(S.floor.level);
    if(depth + 6 > max){ say(`Plus de place : ${max} studs au plus jusqu’au niveau suivant.`, 'warn'); return; }
    const block = blockersBelow(S.room, belowFloor());
    if(block.length){ say(`Impossible : sous la salle, le plan du niveau du dessous contient ${block.join(', ')}.`, 'warn'); return; }
    const h = Math.min(12, max - depth);
    edit(S.room); S.room.sous = [...low, h]; S.et = -(low.length + 1); S.sel = null;
    changed(S.room); api().refresh(); say(`${STNAME(S.et)} ajouté (${h} studs). Pose un escalier ${S.et === -1 ? 'au rez-de-chaussée' : 'au ' + STNAME(S.et + 1).toLowerCase()} pour y descendre.`, 'ok');
  }
  function removeLower(){
    const low = lows(), last = -low.length; if(!low.length) return;
    edit(S.room); if(low.length > 1) S.room.sous = low.slice(0, -1); else delete S.room.sous;
    for(const kd of Object.keys(ARR)) for(const o of list_(kd, last)) del(o, true);
    S.et = Math.max(S.et, last + 1); S.sel = null;
    changed(S.room); api().refresh(); say(`${STNAME(last)} supprimé (Ctrl+Z pour le rétablir).`, 'ok');
  }

  // ---------------------------------------------------------------- Réglages
  const NUM_MIN = {pl: 4, num: 1, a0: -720, a1: -720, ep: 0.2, h: 0, l: 0.5, pos: 0, alt: 0, int: 0, portee: 1, w: 0.5, d: 0.5, x: 0, z: 0, long: 0.5, larg: 0.2, haut: 0};
  function onField(e){
    const inp = e.target.closest('[data-re-f]'); if(!inp) return;
    const k = inp.dataset.reF;
    if(k === 'gap'){ S.lightGap = Math.max(2, +inp.value || 12); render(); return; }
    if(k.startsWith('nl.')){                                // réglages de la prochaine lampe
      const f = k.slice(3), L = nextLight();
      if(f === 'type') S.light = lightDefaults(inp.value);
      else if(f === 'coul') L.coul = inp.value;
      else if(f === 'rot') L.rot = +inp.value;
      else L[f] = Math.max(f === 'long' ? 0.5 : 0.2, +inp.value || LIGHT_MODELS[L.type][f]);
      inp.blur(); render(); return;
    }
    if(k === 'tpl'){ S.tpl = inp.value; render(); return; }
    if(k === 'tplname'){ S.tplName = inp.value; return; }
    if(k === 'doorModel'){ S.doorModel = inp.value; say(`Nouvelles portes : ${DOOR_MODELS[inp.value].label} (${DOOR_MODELS[inp.value].w} × ${DOOR_MODELS[inp.value].h}).`, 'ok'); return; }
    if(k === 'ciel' || k === 'sh' || k === 'role' || k === 'fiche' || k === 'interior' || k === 'porteModele'){ roomField(k, inp.value); return; }
    if(k.startsWith('amb.')){ ambField(k.slice(4), inp.type === 'checkbox' ? inp.checked : inp.type === 'number' ? Number(inp.value) : inp.value); return; }
    const o = S.sel?.obj; if(!alive(o)) return;
    const kind = S.sel.kind, wallOpen = kind === 'porte' || kind === 'fenetre';
    let v = inp.type === 'number' ? (inp.value === '' ? undefined : Number(inp.value)) : inp.value;
    const refuse = msg => { if(msg) say(msg, 'warn'); render(); };
    if(kind === 'porte' && k === 'modele'){
      const M = DOOR_MODELS[v];
      if(M){ const err = openingFits(wallOf(o.mur), o.pos, M.w, o); if(err) return refuse(`${M.label} (${M.w} studs de large) : ${err.toLowerCase()}`); }
      edit(o); if(M){ o.modele = v; o.l = M.w; o.h = M.h; S.doorModel = v; } else delete o.modele;
      changed(o); api().refresh(); return;
    }
    if(wallOpen && (k === 'l' || k === 'pos')){
      const err = v === undefined || v <= 0 ? 'Valeur invalide.' : openingFits(wallOf(o.mur), k === 'pos' ? v : o.pos, k === 'l' ? v : o.l, o);
      if(err) return refuse(err);
    }
    if(kind === 'mur' && k === 'len' && !(v >= 1)) return refuse('Longueur invalide.');
    if(['x1', 'z1', 'x2', 'z2', 'x', 'z', 'w', 'd'].includes(k) && v === undefined) return refuse();
    edit(o);
    if(kind === 'mur' && k === 'len'){ if(o.z1 === o.z2) o.x2 = Math.min(S.room.w, o.x1 + v); else o.z2 = Math.min(S.room.h, o.z1 + v); }
    else if(['x1', 'z1', 'x2', 'z2'].includes(k)){
      o[k] = Math.max(0, Math.min(k[0] === 'x' ? S.room.w : S.room.h, v));
      // reste droite : l'autre bout suit sur l'axe fixe
      if(o.x1 !== o.x2 && o.z1 !== o.z2){ if(k[0] === 'x') o[k === 'x1' ? 'z2' : 'z1'] = o[k === 'x1' ? 'z1' : 'z2']; else o[k === 'z1' ? 'x2' : 'x1'] = o[k === 'z1' ? 'x1' : 'x2']; }
    }
    else if(v === undefined || v === '') delete o[k];
    else if(typeof v === 'number') o[k] = Math.max(NUM_MIN[k] ?? 0, v);
    else o[k] = v;
    // nouveau type : réglages par défaut qui vont avec, tant qu'on n'y a pas touché
    if(kind === 'lumiere'){
      if(k === 'type'){
        const m = LIGHT_MODELS[v]; if(Object.values(LIGHT_MODELS).some(x => x.coul === inp.dataset.was)) o.coul = m.coul;
        o.long = m.long; if(m.rond){ delete o.larg; delete o.rot; } else o.larg = m.larg;
        delete o.pose; delete o.haut; delete o.etat;
      }
      if(k === 'rot'){ if(+v) o.rot = +v; else delete o.rot; }
      if(k === 'pose') delete o.haut;
      lightIn(o);
    }
    if(kind === 'element' && k === 'type' && v === 'escalier') delete o.forme;
    if(kind === 'element' && k === 'forme'){ if(v === 'rect') delete o.forme; if(v === 'arc'){ o.a0 ??= -90; o.a1 ??= 90; } else { delete o.a0; delete o.a1; delete o.ep; } }
    if(kind === 'element' && k === 'type'){ o.h = v === 'escalier' ? height() : (EL_HEIGHT[v] || o.h); if(v === 'escalier' && !o.dir) o.dir = 'N'; if(v !== 'escalier') delete o.dir; }
    if(kind === 'element'){ o.w = Math.min(o.w, S.room.w - o.x); o.d = Math.min(o.d, S.room.h - o.z); }
    changed(o); api().refresh();
  }
  function field(label, k, v, type = 'number', opts, extra = ''){
    if(opts) return `<label>${label}<select data-re-f="${k}" ${extra}>${opts.map(([x, t]) => `<option value="${esc(x)}" ${String(x) === String(v ?? '') ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;
    return `<label>${label}<input type="${type}" ${type === 'number' ? 'step="0.5"' : ''} data-re-f="${k}" value="${esc(v ?? '')}" ${extra}></label>`;
  }
  const delBtn = what => alignBtns(S.sel?.kind) + `<div class="ed-actions"><button class="ed-btn ed-danger" data-re="del" title="Suppr">Supprimer ${what}</button></div>`;
  const wallName = ref => ref.length === 1 ? SIDE_NAME[ref] : 'la cloison ' + esc(ref);
  // Un élément rond est l'ellipse inscrite dans son rectangle
  const elShape = (el, cls, extra = '') => el.forme === 'arc' ? `<path class="${cls}" ${extra} d="${arcPath(el)}"/>` + (cls.includes('sel') ? `<ellipse class="re-arc-guide" cx="${el.x + el.w / 2}" cy="${el.z + el.d / 2}" rx="${el.w / 2}" ry="${el.d / 2}"/>` : '')
    : el.forme === 'rond'
    ? `<ellipse class="${cls}" ${extra} cx="${el.x + el.w / 2}" cy="${el.z + el.d / 2}" rx="${el.w / 2}" ry="${el.d / 2}"/>`
    : `<rect class="${cls}" ${extra} x="${el.x}" y="${el.z}" width="${el.w}" height="${el.d}"/>`;
  function lightBox(){
    const L = nextLight(), m = LIGHT_MODELS[L.type];
    return `<div class="re-lightbox"><b>Lampe à poser</b><div class="ed-grid2">${field('Modèle', 'nl.type', L.type, null, LIGHT_TYPES)}
      <label>Couleur<input type="color" data-re-f="nl.coul" value="${esc(L.coul)}"></label>
      ${m.rond ? field('Diamètre (studs)', 'nl.long', L.long) : field('Longueur (studs)', 'nl.long', L.long) + field('Largeur (studs)', 'nl.larg', L.larg) + field('Sens (R pour tourner)', 'nl.rot', L.rot, null, ROTS)}
      ${m.bande ? '<span></span>' : field('Écart d’une rangée (studs)', 'gap', S.lightGap)}</div></div>`;
  }
  function panel(){
    const r = S.room, H = height(), o = S.sel?.obj, kind = S.sel?.kind;
    if(kind === 'mur'){
      const w = wallOf(o.id), n = [...portes(), ...fenetres()].filter(d => d.mur === o.id).length;
      return `<h3>Cloison ${esc(o.id)}</h3><p class="ed-hint">${w.horiz ? 'Est-ouest' : 'Nord-sud'} · ${round(w.len)} studs${n ? ` · ${n} ouverture(s)` : ''}</p>
        <div class="ed-grid2">${field('Longueur', 'len', round(w.len))}${field('Épaisseur', 'ep', o.ep ?? 1)}
        ${field(`Hauteur (vide : ${H})`, 'h', o.h)}${field('Matériau', 'mat', o.mat || 'Concrete', null, MATS.map(x => [x, x]))}
        <label>Couleur<input type="color" data-re-f="coul" value="${esc(o.coul || '#a39d91')}"></label><span></span>
        ${field('Début X', 'x1', o.x1)}${field('Début Z', 'z1', o.z1)}${field('Fin X', 'x2', o.x2)}${field('Fin Z', 'z2', o.z2)}</div>
        ${delBtn(`la cloison${n ? ' et ses ouvertures' : ''}`)}`;
    }
    if(kind === 'porte'){
      return `<h3>Porte ${esc(o.id)}</h3><p class="ed-hint">Dans ${wallName(o.mur)}</p>
        <div class="ed-grid2"><div class="ed-wide">${field('Modèle', 'modele', o.modele || '', null, [['', 'Sur mesure'], ...Object.entries(DOOR_MODELS).map(([k, m]) => [k, `${m.label} · ${m.w} × ${m.h}`])])}</div>
        ${o.modele ? `<p class="ed-hint ed-wide">${esc(DOOR_MODELS[o.modele]?.note || '')}</p>` : `${field('Largeur', 'l', o.l)}${field('Hauteur', 'h', o.h)}`}
        ${field('Type', 'type', o.type, null, Object.entries(DOOR_TYPES))}${field('Accès (badge)', 'acces', o.acces, 'text')}
        ${field('Position sur le mur', 'pos', o.pos)}</div>
        <p class="ed-hint">Position : distance entre le début du mur et le milieu de la porte.</p>${delBtn('la porte')}`;
    }
    if(kind === 'fenetre'){
      return `<h3>Fenêtre ${esc(o.id)}</h3><p class="ed-hint">Dans ${wallName(o.mur)}</p>
        <div class="ed-grid2">${field('Largeur', 'l', o.l)}${field('Hauteur', 'h', o.h)}
        ${field('Allège (depuis le sol)', 'alt', o.alt)}${field('Type', 'type', o.type, null, Object.entries(WIN_TYPES))}
        ${field('Position sur le mur', 'pos', o.pos)}</div>
        <p class="ed-hint">La vitre va de ${o.alt} à ${round(o.alt + o.h)} studs du sol${o.alt + o.h > H ? ` : <b>plus haut que le plafond (${H})</b>` : ''}.</p>${delBtn('la fenêtre')}`;
    }
    if(kind === 'lumiere'){
      const a = lightOf(o, H), same = sameLights(o).length;
      return `<h3>Lumière ${esc(o.id)}</h3>
        <div class="ed-grid2">${field('Type', 'type', o.type, null, LIGHT_TYPES, `data-was="${esc(a.coul)}"`)}
        <label>Couleur<input type="color" data-re-f="coul" value="${esc(a.coul)}"></label>
        ${a.rond ? `${field('Diamètre (studs)', 'long', a.long)}<span></span>` : `${field('Longueur (studs)', 'long', a.long)}${field('Largeur (studs)', 'larg', a.larg)}<div class="ed-wide">${field('Sens (R pour tourner)', 'rot', a.rot, null, ROTS)}</div>`}
        ${field('Pose', 'pose', a.pose, null, Object.entries(LIGHT_POSES))}${a.pose === 'plafond' ? `<label>Hauteur<input value="plafond (${H})" disabled></label>` : field('Hauteur depuis le sol', 'haut', a.haut)}
        <div class="ed-wide">${field('Allumage', 'etat', a.etat, null, Object.entries(LIGHT_STATES))}</div>
        ${field('Intensité', 'int', o.int)}${field('Portée (studs)', 'portee', o.portee)}
        ${field('X', 'x', o.x)}${field('Z', 'z', o.z)}</div>
        <p class="ed-hint">La zone pâle montre la portée.${a.haut > H ? ` <b>Plus haut que le plafond (${H}).</b>` : ''}</p>
        ${same ? `<div class="ed-actions"><button class="ed-btn" data-re="light-copy" title="Copie taille, sens, pose, couleur et réglages sur les lampes du même modèle de cet étage">Régler pareil les ${same} autres</button></div>` : ''}${delBtn('la lumière')}`;
    }
    if(kind === 'element'){
      return `<h3>Élément ${esc(o.id)}</h3>
        <div class="ed-grid2">${field('Type', 'type', o.type, null, Object.entries(EL_TYPES))}${field('Nom', 'nom', o.nom, 'text', null, 'placeholder="ex. bureau, casier…"')}
        ${field('Largeur (X)', 'w', o.w)}${field('Profondeur (Z)', 'd', o.d)}
        ${field(o.type === 'escalier' ? 'Hauteur montée' : o.type === 'pilier' ? 'Hauteur (vide : plafond)' : 'Hauteur', 'h', o.h)}
        ${o.type === 'parking' ? (() => { const g = (o.forme === 'rond' || o.forme === 'arc') ? null : parkingGeom(o), hz = o.w >= o.d;
            return `${field('Largeur d’une place', 'pl', o.pl ?? 10)}${field('Rangées', 'rang', o.rang ?? '1', null, [['1', 'Une rangée'], ['2', 'Deux, dos à dos']])}
            ${field('Places', 'ang', o.ang ?? '90', null, [['90', 'Droites'], ['60', 'En épi 60°'], ['45', 'En épi 45°']])}
            ${String(o.rang) === '2' ? '<span></span>' : field('Entrée', 'ent', o.ent ?? (hz ? 'S' : 'E'), null, hz ? [['S', 'Côté sud'], ['N', 'Côté nord']] : [['E', 'Côté est'], ['O', 'Côté ouest']])}
            ${field('N° de la 1re place (vide : sans)', 'num', o.num)}${field('Places réservées', 'res', o.res, 'text', null, 'placeholder="ex. 1-2 blindés, 5 officier"')}
            ${g ? `<p class="ed-hint ed-wide">${g.total} place(s) de ${round(g.pl)} × ${round(g.depth)} studs.</p>` : ''}`; })() : ''}
        ${o.type === 'escalier' ? field('Monte', 'dir', o.dir, null, DIRS) : field('Forme', 'forme', o.forme || 'rect', null, [['rect', 'Rectangle'], ['rond', 'Rond / ovale'], ['arc', 'Arc de cercle']])}
        ${o.forme === 'arc' ? `${field('Début (°)', 'a0', o.a0 ?? -90)}${field('Fin (°)', 'a1', o.a1 ?? 90)}${field('Épaisseur (vide : plein)', 'ep', o.ep)}<span></span>` : ''}
        ${field('X', 'x', o.x)}${field('Z', 'z', o.z)}</div>${o.forme === 'arc' ? '<p class="ed-hint">L’arc suit l’ovale du rectangle. 0° = nord, 90° = est. Ex. : −90 à 90 = moitié nord ; 90 à 270 = moitié sud ; 0 à 360 = anneau complet.</p>' : ''}${delBtn('l’élément')}`;
    }
    const n = k => list(k).length, LV = levels(), LO = lows(), canSky = canOpenSky(S.floor.level);
    const roomBox = `<div class="ed-grid2">
        ${canSky ? field('Type de salle', 'ciel', sky() ? '1' : '0', null, [['0', 'Couverte'], ['1', 'À ciel ouvert']]) : '<label>Type de salle<input value="Couverte (souterrain)" disabled></label>'}
        ${sky() ? '<span></span>' : field(`Hauteur ${LV.length > 1 || LO.length ? (S.et > 0 ? 'de l’' : 'du ') + STNAME(S.et).toLowerCase() : 'sous plafond'}`, 'sh', height())}</div>
      ${sky() ? '<p class="ed-hint">Pas de toit ni d’étages : une cour, un terrain, une zone extérieure.</p>'
        : `<div class="ed-actions"><button class="ed-btn" data-re="addst">+ Étage au-dessus</button><button class="ed-btn" data-re="addlow">+ Sous-sol</button></div>
          ${LV.length > 1 || LO.length ? `<div class="ed-actions">${LV.length > 1 ? `<button class="ed-btn ed-danger" data-re="delst">Supprimer l’${STNAME(LV.length - 1).toLowerCase()}</button>` : ''}${LO.length ? `<button class="ed-btn ed-danger" data-re="dellow">Supprimer le ${STNAME(-LO.length).toLowerCase()}</button>` : ''}</div>` : ''}
          ${autoModelField()}
          ${LO.length ? `<p class="ed-hint">Les sous-sols descendent dans l’espace du niveau du dessous (${LO.reduce((a, b) => a + b, 0)} studs${Number.isFinite(maxDepth(S.floor.level)) ? ' / ' + maxDepth(S.floor.level) : ''}) : sur sa carte, l’emprise est réservée, et ce niveau descend s’il le faut pour leur laisser la place.</p>` : ''}`}`;
    const texts = `<details class="re-texts" ${S.textsOpen ? 'open' : ''}><summary>Fiche de construction</summary>
        ${api().interiors ? field('Type d’aménagement', 'interior', r.interior || 'none', null, Object.entries(api().interiors)) : ''}
        <label>À quoi sert la salle (rôle)<textarea rows="5" maxlength="800" data-re-f="role">${esc(r.role || purposeOf(r))}</textarea></label>
        <label>Consignes de l’équipe<textarea rows="4" maxlength="3000" data-re-f="fiche" placeholder="Ce que la fiche doit dire en plus : ambiance, détails, ce qu’il ne faut pas faire…">${esc(r.fiche)}</textarea></label>
        <p class="ed-hint">${r.role ? 'Rôle réécrit par l’équipe. Efface le texte pour revenir au texte d’origine.' : 'Texte d’origine : modifie-le librement.'} ${DRAWN() ? 'L’agencement vient du plan dessiné.' : 'Tant que rien n’est dessiné, la fiche propose un agencement d’après le type d’aménagement ; dès qu’un élément est dessiné, elle suit le plan.'}</p></details>`;
    const D = ambianceDefaults(r), A = r.amb || {}, matOpts = def => [...(def === '' ? [['', 'Selon la catégorie']] : []), ...MATERIALS.map(m => [m, m])];
    const surf = (key, label) => `<div class="re-amb-row"><span>${label}</span><select data-re-f="amb.${key}.m">${matOpts(D[key].m).map(([x, t]) => `<option value="${x}" ${x === (A[key]?.m ?? D[key].m) ? 'selected' : ''}>${t}${x && x === D[key].m ? ' (défaut)' : ''}</option>`).join('')}</select><input type="color" data-re-f="amb.${key}.c" value="${A[key]?.c || D[key].c || '#aaaaaa'}" title="Couleur"></div>`;
    const chk = (key, label) => `<label class="re-chk"><input type="checkbox" data-re-f="amb.${key}" ${A[key] === false ? '' : 'checked'}> ${label}</label>`;
    const amb = sky() || OPEN_AIR.has(r.interior) ? '' : `<details class="re-texts re-amb" ${S.ambOpen ? 'open' : ''}><summary>Ambiance et finitions</summary>
        ${surf('mur', 'Murs')}${surf('sol', 'Sol')}${surf('plafond', 'Plafond')}${surf('bande', 'Bande du secteur')}
        <div class="re-amb-row"><span>Hauteur de la bande</span><input type="number" step="0.5" min="0.5" max="20" data-re-f="amb.bande.h" value="${A.bande?.h ?? D.bande.h}"><span>Lumière</span><input type="color" data-re-f="amb.lum" value="${A.lum || D.lum}" title="Couleur des réglettes"></div>
        <div class="re-chks">${chk('pil', 'Pilastres')}${chk('soub', 'Soubassement')}${chk('corn', 'Corniche')}${chk('pout', 'Poutres au plafond')}</div>
        <p class="ed-hint">${r.amb ? 'Réglé par l’équipe : la fiche suit ces choix.' : 'Réglages de la catégorie de la salle. Modifie ce que tu veux : la fiche suit.'}${A.sol ? '' : ` Sol par défaut : ${esc(D.floorText)}.`}</p>
        ${r.amb ? '<div class="ed-actions"><button class="ed-btn" data-re="amb-reset">Revenir aux réglages de la catégorie</button></div>' : ''}</details>`;
    return `<h3>${esc(r.code || r.id)}</h3><p class="ed-hint">${esc(r.name.replace(/\n/g, ' '))}</p>${S.tool === 'lumiere' ? lightBox() : ''}${roomBox}${tplBox()}${texts}${amb}
      <ul class="re-facts"><li>${LV.length > 1 || LO.length ? `<b>${STNAME(S.et)}</b> : ` : ''}emprise <b>${r.w} × ${r.h}</b> studs · hauteur <b>${H}</b></li><li>Forme : <b>${esc(shapeName(r))}</b> <span class="ed-hint">(${S.et ? 'se modifie au rez-de-chaussée' : '<b>+</b> sur un mur pour le couper, puis tire un morceau de mur'})</span>${isShaped(r) ? ' <button class="ed-btn" data-re="rect">Redevenir un rectangle</button>' : ''}</li>${outside().length ? `<li class="re-warn">⚠ <b>${outside().length}</b> objet(s) hors de la salle (en rouge) : déplace-les ou supprime-les.</li>` : ''}
      <li>Cloisons : <b>${n('mur')}</b> · portes : <b>${n('porte')}</b> · fenêtres : <b>${n('fenetre')}</b></li>
      <li>Lumières : <b>${n('lumiere')}</b> · éléments : <b>${n('element')}</b></li>
      ${S.et ? '' : `<li>Portes de la carte : <b>${autoDoors().length}</b> <span class="ed-hint">(en gris, là où un couloir arrive ; glisse-les le long du mur)</span></li>`}</ul>
      <p class="ed-hint">Ce que tu dessines ici est ajouté à la fiche de construction de la salle, avec les coordonnées exactes.</p>`;
  }

  // ---------------------------------------------------------------- Fiche en direct
  // Le texte exact que la carte donnera pour cette salle, recalculé à chaque changement.
  function briefPanel(){
    const box = S.root.querySelector('.re-brief'), btn = S.root.querySelector('.re-brief-btn');
    box.hidden = !S.brief; btn.classList.toggle('active', !!S.brief);
    if(!S.brief) return;
    let text;
    try { text = typeof roomBriefOf === 'function' ? roomBriefOf(S.floor, S.room) : 'Fiche indisponible sur cette page.'; }
    catch(e){ text = 'Impossible de générer la fiche : ' + e.message; }
    if(text === S.briefText) return;
    const old = new Set((S.briefText ?? text).split('\n')), pre = box.querySelector('.re-brief-text'), y = pre.scrollTop;
    pre.innerHTML = text.split('\n').map(l => `<span${old.has(l) ? '' : ' class="new"'}>${esc(l) || ' '}</span>`).join('\n');
    pre.scrollTop = y;
    const first = pre.querySelector('.new'); if(first && S.briefText !== null) first.scrollIntoView({block: 'nearest'});
    S.briefText = text;
  }

  // ---------------------------------------------------------------- Les autres éditeurs
  // Ceux qui sont dans cette salle (éditeur de salle) ou dont le curseur la survole sur la carte.
  function peersHere(){
    const r = S.room, lvl = String(S.floor.level);
    return api().co().peers().filter(p => p.p && (p.p.r === r.id || (!p.p.r && p.p.l === lvl && p.p.on && (([x, y]) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h)(toLocal(r, p.p.x, p.p.y)))));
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
    const [px, py] = toLocal(S.room, p.p.x, p.p.y), x = px - S.room.x, z = py - S.room.y;
    S.view = {...S.view, x: x - S.view.w / 2, y: z - viewBox(svgEl()).h / 2};
    render();
  }
  // Curseurs lissés, posés par-dessus le plan
  const cursors = new Map();
  function animate(){
    if(!S.open){ for(const el of cursors.values()) el.remove(); cursors.clear(); return; }
    requestAnimationFrame(animate);
    const layer = S.root.querySelector('.re-cursors'), v = viewBox(svgEl()), live = new Set();
    for(const p of peersHere()){
      if(!p.p.on) continue;
      const [px, py] = toLocal(S.room, p.p.x, p.p.y), tx = px - S.room.x, tz = py - S.room.y;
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
    const r = S.room, svg = svgEl(), v = viewBox(svg), u = v.unit, others = peerSel(), sel = S.sel?.obj;
    svg.setAttribute('viewBox', `${v.x} ${v.y} ${v.w} ${v.h}`);
    const g = S.grid, big = g * (g < 1 ? 10 : 5);
    const ref = o => `data-re-obj="${ARR[kindOf(o)]}:${esc(o.id)}"`;
    const tag = (x, y, p) => `<g transform="translate(${x} ${y}) scale(${u})"><rect x="0" y="-17" width="${p.name.length * 6.6 + 12}" height="16" rx="3" fill="${p.color}"/><text class="re-tag" x="6" y="-5" font-size="11">${esc(p.name)}</text></g>`;
    let h = `<defs><pattern id="re-g" width="${g}" height="${g}" patternUnits="userSpaceOnUse"><path d="M ${g} 0 H 0 V ${g}" fill="none" stroke="rgba(255,255,255,.06)" stroke-width="${u}"/></pattern>
      <pattern id="re-G" width="${big}" height="${big}" patternUnits="userSpaceOnUse"><rect width="${big}" height="${big}" fill="url(#re-g)"/><path d="M ${big} 0 H 0 V ${big}" fill="none" stroke="rgba(255,255,255,.13)" stroke-width="${u}"/></pattern></defs>`;
    h += `<rect class="re-floor" x="0" y="0" width="${r.w}" height="${r.h}"/><rect x="0" y="0" width="${r.w}" height="${r.h}" fill="url(#re-G)"/>`;

    // l'étage du dessous, en transparence, pour caler escaliers et cloisons
    const nb = S.et > 0 ? S.et - 1 : S.et + 1;
    if(S.et) for(const m of list('mur', nb)) h += `<line class="re-below" x1="${m.x1}" y1="${m.z1}" x2="${m.x2}" y2="${m.z2}" stroke-width="${m.ep || 1}"/>`;
    if(S.et) for(const el of list('element', nb)) h += elShape(el, 're-below-el');
    // éléments (sous les murs)
    for(const el of list('element')){
      const peer = others.get(el), isSel = sel === el;
      if(peer) h += `<rect class="re-peer" x="${el.x - 2 * u}" y="${el.z - 2 * u}" width="${el.w + 4 * u}" height="${el.d + 4 * u}" fill="${peer.color}"/>` + tag(el.x, el.z - 2 * u, peer);
      h += elShape(el, `re-el ${el.type} ${isSel ? 'sel' : ''}`, ref(el));
      if(el.type === 'parking' && el.forme !== 'rond' && el.forme !== 'arc'){
        const g = parkingGeom(el), fs = Math.min(g.pl * 0.45, g.depth * 0.3);
        for(const [x1, z1, x2, z2] of g.lines) h += `<line class="re-park" x1="${x1}" y1="${z1}" x2="${x2}" y2="${z2}" stroke-width="0.5"/>`;
        for(const p of g.spots) if(p.num) h += `<text class="re-park-num" x="${p.x}" y="${p.z}" font-size="${fs}">${p.num}</text>`;
      }
      if(el.type === 'escalier'){
        const vert = el.dir === 'N' || el.dir === 'S', n = Math.max(2, Math.floor((vert ? el.d : el.w) / 1.5));
        for(let i = 1; i < n; i++){
          const t = i / n;
          h += vert ? `<line class="re-step" x1="${el.x}" x2="${el.x + el.w}" y1="${el.z + el.d * t}" y2="${el.z + el.d * t}" stroke-width="${0.15}"/>`
                    : `<line class="re-step" y1="${el.z}" y2="${el.z + el.d}" x1="${el.x + el.w * t}" x2="${el.x + el.w * t}" stroke-width="${0.15}"/>`;
        }
        const cx = el.x + el.w / 2, cz = el.z + el.d / 2, a = {N: [0, -1], S: [0, 1], E: [1, 0], O: [-1, 0]}[el.dir || 'N'], L = Math.min(el.w, el.d) * 0.35 + (vert ? el.d : el.w) * 0.15;
        h += `<line class="re-arrow" x1="${cx - a[0] * L}" y1="${cz - a[1] * L}" x2="${cx + a[0] * L}" y2="${cz + a[1] * L}" stroke-width="${2 * u}" marker-end="url(#re-arr)"/>`;
      }
      const label = el.nom || EL_TYPES[el.type] || el.type, fs = Math.min(11 * u, el.d * 0.4, el.w / Math.max(4, label.length) * 1.6);
      if(fs > 3 * u && (el.type !== 'parking' || el.nom)) h += `<text class="re-el-label" x="${el.x + el.w / 2}" y="${el.z + el.d / 2}" font-size="${fs}">${esc(label)}</text>`;
    }
    h = h.replace('</defs>', `<marker id="re-arr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#facc15"/></marker></defs>`);

    // murs : extérieurs puis cloisons, coupés aux portes
    const gaps = rf => [...autoDoors().filter(d => d.ref === rf), ...portes().filter(d => d.mur === rf)];
    const wallPath = (w, a = 0, b = w.len) => {
      const cuts = gaps(w.ref).map(d => [d.pos - d.l / 2, d.pos + d.l / 2]).sort((p, q) => p[0] - q[0]);
      let s = a, out = '';
      for(const [c0, c1] of [...cuts, [b, b]]){
        const e = Math.min(c0, b);
        if(e > s){ const A = at(w, s), B = at(w, e); out += `M ${A.x} ${A.z} L ${B.x} ${B.z} `; }
        s = Math.max(s, c1);
      }
      return out;
    };
    if(!isShaped(r)) for(const rf of ['N', 'S', 'O', 'E']){ const w = wallOf(rf); h += `<path class="re-outer" d="${wallPath(w)}" stroke-width="${w.ep}"/>`; }
    else {
      const poly = roomPoly(r).map(([x, z], i) => `${i ? 'L' : 'M'} ${x} ${z}`).join(' ') + ' Z';
      h += `<path class="re-creux" fill-rule="evenodd" d="M ${-OUTER_EP * 2} ${-OUTER_EP * 2} H ${r.w + OUTER_EP * 2} V ${r.h + OUTER_EP * 2} H ${-OUTER_EP * 2} Z ${poly}"/>`;
      // murs centrés sur le contour, comme ceux d'une salle rectangulaire : les portes tombent dedans et les angles se raccordent
      h += `<path class="re-outer-seg" d="${poly}" fill="none" stroke-width="${OUTER_EP}"/>`;
    }
    // forme de la salle (rez-de-chaussée, outil sélection) : chaque mur se tire, + pour le couper en deux
    const shapeOn = !S.et && S.tool === 'select' && !(S.drag && S.drag.type !== 'shape' && S.drag.type !== 'pan');
    let plusH = '';
    if(shapeOn){
      const P = api().shape.rawPoly(r), b = 10 * u;
      P.forEach((a, i) => {
        const c = P[(i + 1) % P.length], len = Math.abs(c[0] - a[0]) + Math.abs(c[1] - a[1]); if(!len) return;
        const hz = a[1] === c[1], x = Math.min(a[0], c[0]), y = Math.min(a[1], c[1]);
        h += `<rect class="re-swall ${hz ? 'h' : 'v'}" data-re-swall="${i}" x="${hz ? x : x - b / 2}" y="${hz ? y - b / 2 : y}" width="${hz ? len : b}" height="${hz ? b : len}"><title>Tirer ce mur pour changer la forme</title></rect>`;
        const mx = (a[0] + c[0]) / 2, my = (a[1] + c[1]) / 2, k = 18 * u;
        const out = hz ? (insideRoom(r, mx, my + 0.5) ? -1 : 1) : (insideRoom(r, mx + 0.5, my) ? -1 : 1);
        if(len > 30 * u) plusH += `<g class="re-splus" data-re-splus="${i}" transform="translate(${hz ? mx : mx + out * k} ${hz ? my + out * k : my}) scale(${u})"><title>Couper ce mur en deux</title><circle r="9"/><path d="M -4.5 0 H 4.5 M 0 -4.5 V 4.5"/></g>`;
      });
    }
    // une cloison qui arrive sur un mur extérieur s'arrête contre sa face intérieure (sans entrer dedans)
    const outerW = roomWalls({...r, x: 0, y: 0}), half = OUTER_EP / 2;
    const trim = (w, end) => {
      const E = end ? at(w, w.len) : at(w, 0), dir = end ? -1 : 1;
      for(const o of outerW){
        const vert = o.x1 === o.x2;
        if(vert === !w.horiz) continue;                       // seulement un mur perpendiculaire
        const d = vert ? E.x - o.x1 : E.z - o.y1, along = vert ? E.z : E.x, lo = vert ? o.y1 : o.x1, hi = vert ? o.y2 : o.x2;
        if(Math.abs(d) <= half + 1e-6 && along >= lo - 1e-6 && along <= hi + 1e-6){
          const v = Math.sign((w.horiz ? w.ux : w.uz) * dir);   // sens vers l'intérieur de la cloison
          return Math.max(0, Math.min(w.len / 2, half + w.ep / 2 - d * v));   // + demi-épaisseur : le bout carré du trait
        }
      }
      return 0;
    };
    for(const m of murs()){
      const w = wallOf(m.id), peer = others.get(m);
      if(peer) h += `<line class="re-peer" x1="${m.x1}" y1="${m.z1}" x2="${m.x2}" y2="${m.z2}" stroke="${peer.color}" stroke-width="${w.ep + 6 * u}"/>` + tag(m.x1, m.z1, peer);
      h += `<line class="re-hit" ${ref(m)} x1="${m.x1}" y1="${m.z1}" x2="${m.x2}" y2="${m.z2}" stroke-width="${Math.max(w.ep, 12 * u)}"/>`;
      h += `<path class="re-wall ${sel === m ? 'sel' : ''} ${isOut(m) ? 're-out' : ''}" d="${wallPath(w, trim(w, false), w.len - trim(w, true))}" stroke-width="${w.ep}" style="--c:${esc(m.coul || '#a39d91')}"/>`;
      const mid = at(w, w.len / 2), off = 9 * u + w.ep / 2;
      h += `<text class="re-dim" x="${mid.x + (w.horiz ? 0 : off)}" y="${mid.z + (w.horiz ? -off : 0)}" font-size="${11 * u}" ${w.horiz ? '' : `transform="rotate(-90 ${mid.x + off} ${mid.z})"`}>${round(w.len)}</text>`;
    }

    // portes et fenêtres
    const shape = (w, o, cls, attrs = '', grow = 0) => {
      const c = at(w, o.pos), t = w.ep + 1.2 + grow, len = o.l + grow, [rw, rh] = w.horiz ? [len, t] : [t, len];
      return {c, svg: `<rect class="${cls}" ${attrs} x="${c.x - rw / 2}" y="${c.z - rh / 2}" width="${rw}" height="${rh}" rx="0.3"/>`, rw, rh};
    };
    autoDoors().forEach((d, i) => { h += shape(d.wall || wallOf(d.ref), d, `re-door auto${d.slide ? ' slide' : ''}${d.link ? ' link' : ''}${d.passage ? ' passage' : ''}`, `data-re-auto="${i}"`).svg; });
    for(const [kind, items] of [['porte', portes()], ['fenetre', fenetres()]]){
      for(const o of items){
        const w = wallOf(o.mur); if(!w) continue;
        const peer = others.get(o);
        if(peer){ const s = shape(w, o, 're-peer', `fill="${peer.color}"`, 4 * u); h += s.svg + tag(s.c.x + s.rw / 2, s.c.z - s.rh / 2, peer); }
        const s = shape(w, o, `${kind === 'porte' ? 're-door' : 're-win'} ${sel === o ? 'sel' : ''}`, ref(o));
        h += s.svg + `<text class="re-label" x="${s.c.x}" y="${s.c.z + (w.horiz ? -(w.ep / 2 + 7 * u) : 0)}" dx="${w.horiz ? 0 : (w.ep / 2 + 8 * u)}" font-size="${10 * u}" text-anchor="${w.horiz ? 'middle' : 'start'}">${esc(o.id)} · ${o.l}</text>`;
      }
    }

    // lumières
    for(const l of list('lumiere')){
      const peer = others.get(l), isSel = sel === l;
      const col = `style="--c:${esc(lightOf(l).coul)}"`;
      if(isSel) h += lightShape(l, `class="re-range" ${col}`, 0, 0, l.portee);
      if(peer) h += `<circle class="re-peer" cx="${l.x}" cy="${l.z}" r="${Math.max(2, 9 * u)}" fill="${peer.color}"/>` + tag(l.x + 6 * u, l.z, peer);
      h += lightShape(l, `class="re-light ${lightOf(l).etat} ${isSel ? 'sel' : ''}" ${col}`) + lightShape(l, `class="re-light-hit" ${ref(l)}`, 0, 0, 5 * u);
    }

    // objets restés hors de la salle après un changement de forme
    for(const o of outside()){
      if(o.x1 !== undefined) continue;                       // les cloisons sont déjà en rouge
      if(o.w !== undefined) h += `<rect class="re-outmark" x="${o.x}" y="${o.z}" width="${o.w}" height="${o.d}"/>`;
      else h += `<circle class="re-outmark" cx="${o.x}" cy="${o.z}" r="${Math.max(1.5, 9 * u)}"/>`;
    }
    h += plusH;
    // poignées de l'élément sélectionné
    if(S.sel?.kind === 'mur') for(const n of [1, 2]) h += `<circle class="re-end" data-re-end="${n}" cx="${sel['x' + n]}" cy="${sel['z' + n]}" r="${6 * u}"/>`;
    if(S.sel?.kind === 'lumiere'){
      const E = lightEnds(sel), [ux, uz] = lightAxis(sel), off = 7 * u;   // un peu après le bout, pour ne pas cacher une petite lampe
      E.forEach(([x, z], n) => { const s = n ? off : -off; h += `<circle class="re-end" data-re-lend="${n}" cx="${x + ux * s}" cy="${z + uz * s}" r="${5 * u}"/>`; });
      const a = lightOf(sel); h += `<text class="re-dim on" x="${sel.x}" y="${sel.z - (a.rot ? a.long / 2 : a.larg / 2) - 14 * u}" font-size="${11 * u}">${a.rond ? `⌀ ${a.long}` : `${a.long} × ${a.larg}`}</text>`;
    }
    if(S.sel?.kind === 'element') for(const [c, x, z] of [['nw', sel.x, sel.z], ['ne', sel.x + sel.w, sel.z], ['sw', sel.x, sel.z + sel.d], ['se', sel.x + sel.w, sel.z + sel.d]])
      h += `<rect class="re-corner" data-re-corner="${c}" x="${x - 4 * u}" y="${z - 4 * u}" width="${8 * u}" height="${8 * u}" style="cursor:${c === 'nw' || c === 'se' ? 'nwse' : 'nesw'}-resize"/>`;

    // aperçus pendant un geste
    const d = S.drag;
    if(d?.type === 'newwall'){
      h += `<line class="re-preview" x1="${d.s.x}" y1="${d.s.z}" x2="${d.e.x}" y2="${d.e.z}" stroke-width="1"/>`;
      h += `<text class="re-dim on" x="${(d.s.x + d.e.x) / 2}" y="${(d.s.z + d.e.z) / 2 - 8 * u}" font-size="${12 * u}">${round(Math.hypot(d.e.x - d.s.x, d.e.z - d.s.z))}</text>`;
    }
    if(d?.type === 'newlights'){
      const pts = lightsFrom(d.s, d.e), strip = pts.length === 1 && LIGHT_MODELS[pts[0].type].bande;
      h += `<line class="re-preview" x1="${d.s.x}" y1="${d.s.z}" x2="${d.e.x}" y2="${d.e.z}" stroke-width="${u}"/>` + pts.map(p => lightShape(p, 'class="re-light ghost"')).join('');
      h += `<text class="re-dim on" x="${(d.s.x + d.e.x) / 2}" y="${(d.s.z + d.e.z) / 2 - 10 * u}" font-size="${12 * u}">${strip ? `${pts[0].long} studs` : `${pts.length} lampe${pts.length > 1 ? 's' : ''}`}</text>`;
    }
    if(d?.type === 'newel'){
      const x = Math.min(d.s.x, d.e.x), z = Math.min(d.s.z, d.e.z), w = Math.abs(d.e.x - d.s.x), dd = Math.abs(d.e.z - d.s.z);
      h += `<rect class="re-preview-box" x="${x}" y="${z}" width="${w}" height="${dd}"/><text class="re-dim on" x="${x + w / 2}" y="${z - 8 * u}" font-size="${12 * u}">${round(w)} × ${round(dd)}</text>`;
    }
    if((S.tool === 'porte' || S.tool === 'fenetre') && S.hover) h += shape(S.hover.w, S.hover, `${S.hover.kind === 'porte' ? 're-door' : 're-win'} ghost ${S.hover.err ? 'bad' : ''}`).svg;

    h += `<text class="re-dim big" x="${r.w / 2}" y="${-OUTER_EP - 8 * u}" font-size="${12 * u}">${r.w} studs</text>`;
    h += `<text class="re-dim big" x="${-OUTER_EP - 8 * u}" y="${r.h / 2}" font-size="${12 * u}" transform="rotate(-90 ${-OUTER_EP - 8 * u} ${r.h / 2})">${r.h} studs</text>`;
    h += `<text class="re-compass" x="${r.w / 2}" y="${r.h + OUTER_EP + 16 * u}" font-size="${10 * u}">${r.angle ? `salle dessinée droite · tournée de ${r.angle}° sur la carte` : '↑ nord en haut'}</text>`;
    svg.innerHTML = h;
    svg.dataset.tool = S.tool;

    S.root.querySelector('.re-title').innerHTML = `<b>${esc(r.code || r.id)}</b> ${esc(r.name.replace(/\n/g, ' '))} <span>${S.floor.level === 'mtf' ? 'Complexe MTF' : 'Niveau ' + S.floor.level} · ${r.w} × ${r.h} × ${sky() ? 'ciel ouvert' : briefHeight(r, S.floor.level) + ' studs' + (lows().length ? ` + ${lows().reduce((a, b) => a + b, 0)} en sous-sol` : '')}</span>`;
    const LV = levels(), LO = lows();
    S.et = Math.max(-LO.length, Math.min(LV.length - 1, S.et));   // étage supprimé par quelqu'un d'autre
    const all = [...LO.map((hh, i) => [-(LO.length - i), LO[LO.length - 1 - i]]), ...LV.map((hh, i) => [i, hh])];
    S.root.querySelector('.re-storeys').innerHTML = all.length < 2 ? '' : all.map(([i, hh]) => `<button class="${i === S.et ? 'active' : ''}" data-re="st" data-et="${i}" title="${hh} studs de haut">${STNAME(i)}</button>`).join('');
    S.root.querySelector('.re-peers').innerHTML = peersHere().map(p => `<button data-re-peer="${esc(p.c)}" style="--c:${p.color}" title="${esc(p.name)}${p.p.r === r.id ? ' (dans cette salle)' : ' (sur la carte)'}">${esc(p.name.slice(0, 2).toUpperCase())}</button>`).join('');
    S.root.querySelectorAll('[data-re-tool]').forEach(b => b.classList.toggle('active', b.dataset.reTool === S.tool));
    S.root.querySelector('.re-hint').innerHTML = hint();
    briefPanel();
    const pnl = S.root.querySelector('.re-panel');
    if(!pnl.contains(document.activeElement) || !document.activeElement.matches('input,select,textarea')){
      S.textsOpen = !!pnl.querySelector('.re-texts:not(.re-amb)')?.open || (S.textsOpen && !pnl.querySelector('.re-texts:not(.re-amb)'));
      S.ambOpen = !!pnl.querySelector('.re-amb')?.open || (S.ambOpen && !pnl.querySelector('.re-amb'));
      pnl.innerHTML = panel();
    }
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
    const arrow = {arrowleft: [-1, 0], arrowright: [1, 0], arrowup: [0, -1], arrowdown: [0, 1]}[key];
    if(arrow && S.sel){ e.preventDefault(); nudge(arrow[0], arrow[1], e.shiftKey, e.repeat); return; }
    if(!ctrl && key === 'r'){ rotateLight(); return; }
    const tool = !ctrl && TOOLS.find(t => t[1].toLowerCase() === key);
    if(tool){ setTool(tool[0]); return; }
    if(!ctrl && key === '0'){ fit(); render(); }
  }, true);

  window.FoxRoomEditor = {
    open,
    isOpen: () => S.open,
    // ce que les autres voient de nous : notre curseur en coordonnées de la carte et l'élément sélectionné
    presence(){
      if(!S.open) return null;
      const [wx, wy] = toWorld(S.room, S.room.x + S.pointer.x, S.room.y + S.pointer.z);
      return {l: String(S.floor.level), r: S.room.id, x: Math.round(wx), y: Math.round(wy), on: S.pointer.on, obj: S.sel?.obj || null};
    },
    // appelé à chaque nouveau rendu de la carte (annulation, changement reçu d'un autre éditeur…)
    changed(){ if(S.open && !S.drag) render(); },
  };
})();
