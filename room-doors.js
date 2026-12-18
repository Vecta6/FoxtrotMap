// Portes des salles, calculées depuis la géométrie (partagé entre le site et tools/validate.js).
//
// Pour chaque salle, on cherche le couloir dont un bord longe un de ses murs, et on place la
// porte au milieu de la partie du mur qui fait face au couloir. Le couloir le plus proche
// l'emporte ; à égalité, celui qui longe le mur sur la plus grande longueur.
//
// Forcer un côté dans les données : porte:'nord' | 'sud' | 'est' | 'ouest' sur la salle.
// Salles sans porte calculée : celles marquées passage:true (le couloir les traverse déjà)
// et les emplacements d'extension (cat:'hook').

// Échelle de la carte (MAP_SCALE de data/common.js) : les distances ci-dessous la suivent.
const mapScale = () => typeof MAP_SCALE !== 'undefined' ? MAP_SCALE : (globalThis.MAP_SCALE || 1);
const ROOM_DOOR_BASE = {
  WIDTH: 12,       // largeur dessinée de la porte (px)
  MIN_FACE: 16,    // longueur minimale de mur face au couloir pour y mettre une porte
  MAX_GAP: 30,     // distance maximale entre le mur et le bord du couloir
  MIN_GAP: -16,
  STUB_GAP: 8,     // une amorce perpendiculaire doit s'arrêter à moins de 8 px du mur    // un couloir peut mordre jusqu'à 16 px sur le mur (couloir collé à la salle)
};
const ROOM_DOOR = {};
for(const k of Object.keys(ROOM_DOOR_BASE)) Object.defineProperty(ROOM_DOOR, k, {enumerable: true, get: () => ROOM_DOOR_BASE[k] * mapScale()});

// Modèles de portes construits dans Roblox Studio (dimensions réelles en studs, ne suivent pas MAP_SCALE).
// w × h : encombrement total (encadrement compris) ; pw × ph : passage libre quand il diffère.
const DOOR_MODELS = {
  POIGNEE:   {label:'Porte à poignée', w:5, h:7.5, note:'porte classique battante (bureaux, locaux du personnel), lecteur de badge possible à côté'},
  RENFORCEE: {label:'Porte renforcée', w:6, h:8.2, note:'porte métallique coulissante renforcée à hublots, lecteur de badge à côté'},
  AIRLOCK_S: {label:'Airlock (petit)', w:20.4, h:10.8, note:'porte blindée coulissante avec encadrement, bandes d’alerte jaunes et noires'},
  OUVERTURE: {label:'Passage ouvert (sans porte)', w:8, h:10, ouvert:true, note:'simple ouverture dans le mur, sans porte : le passage reste libre'},
  PORTAIL_ROUTE: {label:'Portail grillagé (route)', w:20, h:12, grille:true, note:'grand portail coulissant en grillage pour les véhicules, sur rail, avec lecteur de badge côté route'},
  AIRLOCK_L: {label:'Airlock (grand)', w:47.5, h:16.3, note:'grande porte blindée à vantaux avec encadrement massif (chambres lourdes, bunker, hangar)'},
  GRILLE:    {label:'Grille de cellule', w:16, h:12.6, pw:5.4, ph:12, note:'grille à barreaux avec encadrement, porte coulissante et boîtier à code'},
};
// Modèle par défaut de chaque type de porte ; une salle peut le changer (porteModele), une porte aussi (modele)
const ROOM_DOOR_MODEL = {STD:'POIGNEE', BADGE:'POIGNEE', SECURE:'RENFORCEE', MED:'RENFORCEE', CONT:'RENFORCEE', CELL:'GRILLE', TECH:'RENFORCEE'};
const CHECKPOINT_MODEL = {CHK:'RENFORCEE', GATE:null, AIRLOCK:'AIRLOCK_S', BLAST:'AIRLOCK_S', FRET:'AIRLOCK_S', KEYCARD:'RENFORCEE'};   // le grand airlock se choisit à la main (couloir assez large)
// typeOf : roomDoorType de data/common.js (global dans le navigateur, à passer depuis les outils Node)
function roomDoorModel(r, typeOf){
  if(DOOR_MODELS[r.porteModele]) return r.porteModele;
  const t = (typeOf || (typeof roomDoorType === 'function' ? roomDoorType : null))?.(r) || 'STD';
  return ROOM_DOOR_MODEL[t] || 'POIGNEE';
}
// Modèle d'une porte précise : d'abord celui choisi pour son mur (r.portesModeles = {nord: 'AIRLOCK_S', …}),
// puis celui de la salle ; une porte sur une route prend le portail grillagé
// Clé d'une porte : son mur + le couloir sur lequel elle donne (deux portes d'un même mur restent distinctes)
function doorKey(d){ return `${d.side}:${d.ci ?? ''}`; }
function doorModelAt(r, d, typeOf){
  const own = d && r.portesModeles && r.portesModeles[doorKey(d)]; if(DOOR_MODELS[own]) return own;
  if(DOOR_MODELS[r.porteModele]) return r.porteModele;
  return d && d.road ? 'PORTAIL_ROUTE' : roomDoorModel(r, typeOf);
}
// Sas : l'airlock seulement s'il tient dans la largeur du couloir, sinon une porte renforcée
function sasModel(r, corrW){
  if(DOOR_MODELS[r.porteModele]) return r.porteModele;
  return !corrW || DOOR_MODELS.AIRLOCK_S.w <= corrW ? 'AIRLOCK_S' : 'RENFORCEE';
}
function checkpointModel(d){ const t = d.type || 'KEYCARD'; return DOOR_MODELS[d.modele] ? d.modele : t in CHECKPOINT_MODEL ? CHECKPOINT_MODEL[t] : 'RENFORCEE'; }   // null : portail routier, pas de modèle
function doorModelText(k){
  const m = DOOR_MODELS[k]; if(!m) return '';
  return `${m.label} : ${m.w} × ${m.h} studs (L × H)${m.pw ? `, passage ${m.pw} × ${m.ph}` : ''}`;
}

function parseCorridorSegments(floor){
  const segs = [];
  (floor.corridors || []).forEach((c, ci) => {
    const tok = c.d.match(/[A-Za-z]|-?[\d.]+/g) || [];
    let x = 0, y = 0, i = 0;
    while(i < tok.length){
      const cmd = tok[i++];
      const push = (nx, ny) => { segs.push({x1:x, y1:y, x2:nx, y2:ny, w:c.w || 0, kind:c.kind, ci}); x = nx; y = ny; };
      if(cmd === 'M'){ x = +tok[i++]; y = +tok[i++]; }
      else if(cmd === 'L') push(+tok[i++], +tok[i++]);
      else if(cmd === 'H') push(+tok[i++], y);
      else if(cmd === 'V') push(x, +tok[i++]);
      else break;
    }
  });
  return segs;
}

// ---------- Salles tournées ----------
// r.angle : degrés, sens horaire, autour du centre de l'emprise. x, y, w, h, contour et intérieur restent ceux de la
// salle « droite » (repère de la salle) ; la carte tourne le tout. Un quart de tour est appliqué aux données (turnRoom).
const roomCenter = r => [r.x + (r.w || 0) / 2, r.y + (r.h || 0) / 2];
function spin(x, y, cx, cy, deg){
  const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), dx = x - cx, dy = y - cy;
  return [cx + dx * c - dy * s, cy + dx * s + dy * c];
}
const toWorld = (r, x, y) => r.angle ? spin(x, y, ...roomCenter(r), r.angle) : [x, y];    // repère de la salle → plan
const toLocal = (r, x, y) => r.angle ? spin(x, y, ...roomCenter(r), -r.angle) : [x, y];   // plan → repère de la salle
const rotAttr = r => r.angle ? ` transform="rotate(${r.angle} ${roomCenter(r).join(' ')})"` : '';
// Emprise sur le plan (droite) d'une salle, tournée ou non
function roomBox(r){
  if(!r.angle) return {x: r.x, y: r.y, w: r.w, h: r.h};
  const p = [[r.x, r.y], [r.x + r.w, r.y], [r.x, r.y + r.h], [r.x + r.w, r.y + r.h]].map(q => toWorld(r, ...q)), X = p.map(q => q[0]), Y = p.map(q => q[1]);
  return {x: Math.min(...X), y: Math.min(...Y), w: Math.max(...X) - Math.min(...X), h: Math.max(...Y) - Math.min(...Y)};
}
// La taille d'une salle tournée a changé autour de l'ancien centre : on la replace pour que les murs non touchés ne bougent pas
function rebaseRoom(r, cx0, cy0){
  if(!r.angle) return;
  const [cx, cy] = roomCenter(r), [x, y] = spin(cx, cy, cx0, cy0, r.angle), q = v => Math.round(v * 100) / 100;
  r.x = q(r.x + x - cx); r.y = q(r.y + y - cy);
}
// Quart de tour (sens horaire) de la salle et de tout ce qui y est dessiné ; items = [{arr, obj}]
const TURN_WALL = {N: 'E', E: 'S', S: 'O', O: 'N'};
function turnRoom(r, items){
  const W = r.w, H = r.h, [cx, cy] = roomCenter(r), q = v => Math.round(v * 100) / 100;
  for(const {arr, obj: o} of items){
    if(arr === 'cloisons'){
      const a = [q(H - o.z1), o.x1], b = [q(H - o.z2), o.x2], swap = a[0] + a[1] > b[0] + b[1], [s, e] = swap ? [b, a] : [a, b];
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]);          // début toujours à l'ouest ou au nord : ses ouvertures suivent
      if(swap) for(const k of items) if((k.arr === 'ouvertures' || k.arr === 'fenetres') && k.obj.mur === o.id && (k.obj.et || 0) === (o.et || 0)) k.obj.pos = q(len - k.obj.pos);
      [o.x1, o.z1] = s; [o.x2, o.z2] = e;
    } else if(arr === 'ouvertures' || arr === 'fenetres'){
      if(TURN_WALL[o.mur]){ if(o.mur === 'E' || o.mur === 'O') o.pos = q(H - o.pos); o.mur = TURN_WALL[o.mur]; }
    } else if(arr === 'lumieres'){
      [o.x, o.z] = [q(H - o.z), o.x];
      const M = LIGHT_MODELS[o.type] || LIGHT_MODELS.reglette; if(!M.rond){ const v = ((Number(o.rot) || 0) + 90) % 180; if(v) o.rot = v; else delete o.rot; }
    } else if(arr === 'elements'){
      if(o.type === 'parking' && String(o.rang) !== '2') o.ent = TURN_WALL[o.ent ?? (o.w >= o.d ? 'S' : 'E')];
      [o.x, o.z, o.w, o.d] = [q(H - o.z - o.d), o.x, o.d, o.w];
      if(o.dir) o.dir = TURN_WALL[o.dir];
      if(o.forme === 'arc'){ o.a0 = (o.a0 ?? -90) + 90; o.a1 = (o.a1 ?? 90) + 90; if(o.a0 >= 360 && o.a1 >= 360){ o.a0 -= 360; o.a1 -= 360; } }
    }
  }
  if(Array.isArray(r.contour)) r.contour = r.contour.map(([x, z]) => [q(H - z), x]);
  r.w = H; r.h = W; r.x = cx - H / 2; r.y = cy - W / 2;
  if(typeof r.dim === 'string') r.dim = r.dim.replace(/^\s*[\d.]+\s*×\s*[\d.]+/, `${r.w} × ${r.h}`);
}

// Murs extérieurs d'une salle, en coordonnées du plan : ses 4 côtés, ou les pans de son contour (salle en L, U…).
// side : vers où le mur regarde (nord, sud, est, ouest).
function roomWalls(r){
  let p = Array.isArray(r.contour) && r.contour.length >= 4 ? r.contour.map(([x, z]) => [r.x + x, r.y + z]) : null;
  if(!p) return [
    {side:'nord', x1:r.x, y1:r.y, x2:r.x + r.w, y2:r.y}, {side:'sud', x1:r.x, y1:r.y + r.h, x2:r.x + r.w, y2:r.y + r.h},
    {side:'ouest', x1:r.x, y1:r.y, x2:r.x, y2:r.y + r.h}, {side:'est', x1:r.x + r.w, y1:r.y, x2:r.x + r.w, y2:r.y + r.h},
  ];
  const inside = (x, y) => { let k = false; for(let i = 0, j = p.length - 1; i < p.length; j = i++){ const [xi, yi] = p[i], [xj, yj] = p[j]; if((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) k = !k; } return k; };
  const out = [];
  for(let i = 0; i < p.length; i++){
    const [x1, y1] = p[i], [x2, y2] = p[(i + 1) % p.length];
    if(x1 === x2 && y1 === y2) continue;
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    if(y1 === y2) out.push({side: inside(mx, my + 0.25) ? 'nord' : 'sud', x1: Math.min(x1, x2), y1, x2: Math.max(x1, x2), y2});
    else out.push({side: inside(mx + 0.25, my) ? 'ouest' : 'est', x1, y1: Math.min(y1, y2), x2, y2: Math.max(y1, y2)});
  }
  return out;
}

// Porte le long d'un couloir qui longe la salle : au milieu de la partie du mur face au couloir, ou à
// r.porteAt studs du coin (nord-ouest) de la salle, sans sortir de cette partie. Une porte au bout
// d'une amorce reste là où le couloir arrive. Renvoie la porte avec ses bornes (slide) pour l'éditeur.
function slide(r, c){
  if(c.stub || c.lo === undefined) return c;
  const hz = c.side === 'nord' || c.side === 'sud', k = hz ? 'x' : 'y';
  const M = DOOR_MODELS[roomDoorModel(r)], half = (M ? M.w : ROOM_DOOR.WIDTH) / 2;
  const lo = Math.min(c.lo + half, (c.lo + c.hi) / 2), hi = Math.max(c.hi - half, (c.lo + c.hi) / 2);
  const out = {...c, slide: {axis: k, lo, hi}};
  if(typeof r.porteAt === 'number') out[k] = Math.max(lo, Math.min(hi, r[k] + r.porteAt));
  return out;
}

// Bout libre d'un couloir : aucun autre tronçon ne passe par ce point (ce n'est ni un virage ni un carrefour)
function freeEnd(s, x, y, segs){
  return !segs.some(t => t !== s && x >= Math.min(t.x1, t.x2) - 0.5 && x <= Math.max(t.x1, t.x2) + 0.5 && y >= Math.min(t.y1, t.y2) - 0.5 && y <= Math.max(t.y1, t.y2) + 0.5);
}
// Amorce acceptée : son bout est près du mur, ou bien c'est un bout libre que la carte dessine contre le mur
// (bout carré : le couloir dépasse de sa demi-largeur) ou qui s'arrête dans la salle.
const stubNear = c => c.gap >= ROOM_DOOR.MIN_GAP && c.gap <= ROOM_DOOR.STUB_GAP;
const stubFree = c => !!c.free && !stubNear(c) && c.gap <= c.w / 2 + 2;

// Portes d'une salle tournée, dans le repère de la salle : couloirs qui arrivent sur un mur (même de biais), sinon le mur le plus proche d'un couloir
const WALL_OUT = {nord: [0, -1], sud: [0, 1], ouest: [-1, 0], est: [1, 0]};
function angledDoors(r, segs, all){
  const walls = roomWalls(r), half = (DOOR_MODELS[roomDoorModel(r)]?.w || ROOM_DOOR.WIDTH) / 2, list = [];
  const L = segs.map(s => { const a = toLocal(r, s.x1, s.y1), b = toLocal(r, s.x2, s.y2); return {...s, x1: a[0], y1: a[1], x2: b[0], y2: b[1]}; });
  const make = (w, at, gap, s, more) => { const hz = w.y1 === w.y2, [nx, ny] = WALL_OUT[w.side], x = hz ? at : w.x1, y = hz ? w.y1 : at;
    return {side: w.side, gap, x, y, road: s.kind === 'road', ci: s.ci, corr: hz ? y + ny * gap : x + nx * gap, ...more}; };
  L.forEach((s, i) => { for(const [ex, ey, fx, fy, gx, gy] of [[s.x1, s.y1, s.x2, s.y2, segs[i].x1, segs[i].y1], [s.x2, s.y2, s.x1, s.y1, segs[i].x2, segs[i].y2]]){
    const len = Math.hypot(ex - fx, ey - fy); if(!len) continue;
    const ux = (ex - fx) / len, uy = (ey - fy) / len, free = freeEnd(segs[i], gx, gy, segs); let best = null;
    for(const w of walls){
      const [nx, ny] = WALL_OUT[w.side], k = -(ux * nx + uy * ny); if(k < 0.3) continue;      // il doit aller vers le mur
      const hz = w.y1 === w.y2, t = hz ? (w.y1 - ey) / uy : (w.x1 - ex) / ux, at = hz ? ex + ux * t : ey + uy * t;
      const lo = hz ? w.x1 : w.y1, hi = hz ? w.x2 : w.y2;
      if(at < lo + 1 || at > hi - 1 || t <= -len || t > s.w / 2 * (1 + Math.sqrt(1 - Math.min(1, k * k)) / k) + ROOM_DOOR.STUB_GAP) continue;
      if(!free && Math.abs(t) > ROOM_DOOR.STUB_GAP) continue;
      const m = Math.min(half, (hi - lo) / 2), c = make(w, Math.max(lo + m, Math.min(hi - m, at)), t * k, s, {stub: true, w: s.w, free});
      if(!best || Math.abs(t) < best.t) best = {t: Math.abs(t), c};
    }
    if(best) list.push(best.c);
  } });
  if(list.length){
    list.sort((p, q) => (q.side === r.porte) - (p.side === r.porte) || Math.max(p.gap, 0) - Math.max(q.gap, 0));
    const out = []; for(const c of list) if(!out.some(p => p.side === c.side && Math.hypot(p.x - c.x, p.y - c.y) < ROOM_DOOR.WIDTH)) out.push(c);
    return all ? out : out[0];
  }
  let best = null;
  for(const w of walls){
    if(r.porte && w.side !== r.porte) continue;
    const hz = w.y1 === w.y2, [nx, ny] = WALL_OUT[w.side], lo = (hz ? w.x1 : w.y1) + half, hi = (hz ? w.x2 : w.y2) - half; if(hi < lo) continue;
    const near = []; for(let i = 0, n = Math.max(1, Math.ceil(hi - lo)); i <= n; i++){
      const at = lo + (hi - lo) * i / n, px = hz ? at : w.x1, py = hz ? w.y1 : at;
      for(const s of L){
        const dx = s.x2 - s.x1, dy = s.y2 - s.y1, q = dx * dx + dy * dy, t = q ? Math.max(0, Math.min(1, ((px - s.x1) * dx + (py - s.y1) * dy) / q)) : 0;
        const vx = s.x1 + t * dx - px, vy = s.y1 + t * dy - py, gap = Math.hypot(vx, vy) - s.w / 2;
        if(vx * nx + vy * ny > 0 && gap <= ROOM_DOOR.MAX_GAP) near.push({at, gap, s});
      }
    }
    if(!near.length) continue;
    const A = near.map(q => q.at), range = {axis: hz ? 'x' : 'y', lo: Math.min(...A), hi: Math.max(...A)};
    let c = near.reduce((p, q) => q.gap < p.gap - 0.01 ? q : p);
    const score = c.gap;
    if(typeof r.porteAt === 'number'){ const want = (hz ? r.x : r.y) + r.porteAt; c = near.reduce((p, q) => Math.abs(q.at - want) < Math.abs(p.at - want) - 0.01 ? q : p); }
    if(!best || score < best.score) best = {score, d: make(w, c.at, Math.max(0, c.gap), c.s, {slide: range})};
  }
  return all ? (best ? [best.d] : []) : best && best.d;
}

function computeRoomDoor(room, segs, all = false, slots = false){
  if(room.cat === 'hook') return all ? [] : null;
  // salle traversée : passages ouverts, sauf là où l'équipe a choisi une porte
  if(room.passage) return all ? (room.sas ? [] : passageSlots(room, segs).filter(d => DOOR_MODELS[room.portesModeles?.[doorKey(d)]] || DOOR_MODELS[room.porteModele])) : null;
  if(room.angle) return angledDoors(room, segs, all);
  const r = room, cands = [], walls = roomWalls(r);
  for(const s of segs){
    const half = s.w / 2;
    if(s.y1 === s.y2){                       // couloir horizontal : murs nord et sud
      const a = Math.min(s.x1, s.x2) - half, b = Math.max(s.x1, s.x2) + half;
      const top = s.y1 - half, bottom = s.y1 + half;
      for(const w of walls) if(w.side === 'nord' || w.side === 'sud'){
        const lo = Math.max(w.x1, a), hi = Math.min(w.x2, b);
        if(hi - lo < ROOM_DOOR.MIN_FACE) continue;
        const mid = (lo + hi) / 2;
        if(w.side === 'sud') cands.push({side:'sud', gap: top - w.y1, face: hi - lo, x: mid, y: w.y1, road: s.kind === 'road', ci: s.ci, corr: top, lo, hi});
        else cands.push({side:'nord', gap: w.y1 - bottom, face: hi - lo, x: mid, y: w.y1, road: s.kind === 'road', ci: s.ci, corr: bottom, lo, hi});
      }
    } else if(s.x1 === s.x2){                // couloir vertical : murs est et ouest
      const a = Math.min(s.y1, s.y2) - half, b = Math.max(s.y1, s.y2) + half;
      const left = s.x1 - half, right = s.x1 + half;
      for(const w of walls) if(w.side === 'est' || w.side === 'ouest'){
        const lo = Math.max(w.y1, a), hi = Math.min(w.y2, b);
        if(hi - lo < ROOM_DOOR.MIN_FACE) continue;
        const mid = (lo + hi) / 2;
        if(w.side === 'est') cands.push({side:'est', gap: left - w.x1, face: hi - lo, x: w.x1, y: mid, road: s.kind === 'road', ci: s.ci, corr: left, lo, hi});
        else cands.push({side:'ouest', gap: w.x1 - right, face: hi - lo, x: w.x1, y: mid, road: s.kind === 'road', ci: s.ci, corr: right, lo, hi});
      }
    }
  }
  // Couloirs perpendiculaires qui arrivent sur un mur (amorce dessinée jusqu'à la salle) :
  // c'est l'accès voulu par le dessin, il passe avant un couloir qui ne fait que longer la salle.
  for(const s of segs){
    for(const [ex, ey, fx, fy] of [[s.x1, s.y1, s.x2, s.y2], [s.x2, s.y2, s.x1, s.y1]]){
      const end = freeEnd(s, ex, ey, segs), from = w => ({nord: w.y1 - fy, sud: fy - w.y1, ouest: w.x1 - fx, est: fx - w.x1})[w.side];   // l'autre bout est dehors
      for(const w of walls){
        if(s.x1 === s.x2 && (w.side === 'nord' || w.side === 'sud') && ex > w.x1 + 4 && ex < w.x2 - 4)          // amorce verticale
          cands.push({side: w.side, gap: w.side === 'nord' ? w.y1 - ey : ey - w.y1, face: Infinity, x: ex, y: w.y1, road: s.kind === 'road', ci: s.ci, corr: ey, stub: true, w: s.w, free: end && from(w) > s.w / 2});
        else if(s.y1 === s.y2 && (w.side === 'est' || w.side === 'ouest') && ey > w.y1 + 4 && ey < w.y2 - 4)   // amorce horizontale
          cands.push({side: w.side, gap: w.side === 'ouest' ? w.x1 - ex : ex - w.x1, face: Infinity, x: w.x1, y: ey, road: s.kind === 'road', ci: s.ci, corr: ex, stub: true, w: s.w, free: end && from(w) > s.w / 2});
      }
    }
  }
  const fits = near => cands.filter(c => (c.stub ? near(c) : c.gap >= ROOM_DOOR.MIN_GAP && c.gap <= ROOM_DOOR.MAX_GAP)
                            && (!room.porte || all && c.stub || c.side === room.porte));
  // Un couloir qui s'arrête un peu avant (ou dans) la salle donne une porte si la salle n'en a pas d'autre ;
  // sinon c'est un emplacement en plus (opt), sans porte tant que l'équipe n'en choisit pas une.
  let ok = fits(stubNear), extra = cands.filter(stubFree);
  if(!ok.length){ ok = extra.filter(c => !room.porte || all || c.side === room.porte); extra = []; }
  extra = all ? extra.filter(c => slots || DOOR_MODELS[room.portesModeles?.[doorKey(c)]]).map(c => ({...c, opt: true})) : [];
  if(!ok.length) return all ? [] : null;
  ok.sort((p, q) => (q.stub ? 1 : 0) - (p.stub ? 1 : 0)
                 || Math.max(p.gap, 0) - Math.max(q.gap, 0) || q.face - p.face);
  if(!all) return slide(r, ok[0]);
  // Toutes les portes : chaque amorce qui arrive sur un mur en est une ; sans amorce, la porte principale
  const stubs = ok.filter(c => c.stub);
  if(!stubs.length) return [slide(r, ok[0]), ...extra];
  if(room.porte) stubs.sort((p, q) => (q.side === room.porte) - (p.side === room.porte));   // porte forcée = principale
  const list = [];
  for(const c of [...stubs, ...extra]) if(!list.some(p => p.side === c.side && Math.hypot(p.x - c.x, p.y - c.y) < ROOM_DOOR.WIDTH)) list.push(c);
  return list;
}

// ---------- Salle traversée par un couloir (passage, sas) : ouvertures là où l'axe du couloir coupe un mur ----------
function passageOpenings(r, segs){
  const out = [], add = o => { if(!out.some(p => p.side === o.side && Math.hypot(p.x - o.x, p.y - o.y) < 2)) out.push(o); };
  if(r.angle){
    for(const s of segs){
      const a = toLocal(r, s.x1, s.y1), b = toLocal(r, s.x2, s.y2), dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy); if(!len) continue;
      for(const w of roomWalls(r)){
        const hz = w.y1 === w.y2, d = hz ? dy : dx; if(Math.abs(d) / len < 0.3) continue;
        const t = hz ? (w.y1 - a[1]) / d : (w.x1 - a[0]) / d; if(t <= 0 || t >= 1) continue;
        const x = a[0] + dx * t, y = a[1] + dy * t, at = hz ? x : y;
        if(at > (hz ? w.x1 : w.y1) && at < (hz ? w.x2 : w.y2)) add({side: w.side, x: hz ? x : w.x1, y: hz ? w.y1 : y, w: Math.round(s.w * len / Math.abs(d) * 10) / 10, ci: s.ci, road: s.kind === 'road'});
      }
    }
    return out;
  }
  for(const s of segs){
    if(s.y1 === s.y2 && s.y1 > r.y && s.y1 < r.y + r.h){            // horizontal : murs ouest et est
      const a = Math.min(s.x1, s.x2), b = Math.max(s.x1, s.x2);
      if(a < r.x && b > r.x) add({side: 'ouest', x: r.x, y: s.y1, w: s.w, ci: s.ci, road: s.kind === 'road'});
      if(a < r.x + r.w && b > r.x + r.w) add({side: 'est', x: r.x + r.w, y: s.y1, w: s.w, ci: s.ci, road: s.kind === 'road'});
    } else if(s.x1 === s.x2 && s.x1 > r.x && s.x1 < r.x + r.w){     // vertical : murs nord et sud
      const a = Math.min(s.y1, s.y2), b = Math.max(s.y1, s.y2);
      if(a < r.y && b > r.y) add({side: 'nord', x: s.x1, y: r.y, w: s.w, ci: s.ci, road: s.kind === 'road'});
      if(a < r.y + r.h && b > r.y + r.h) add({side: 'sud', x: s.x1, y: r.y + r.h, w: s.w, ci: s.ci, road: s.kind === 'road'});
    }
  }
  return out;
}
// Emplacements de porte d'une salle traversée : chaque ouverture, plus chaque couloir ou route qui s'arrête contre un mur
function passageSlots(r, segs){
  const out = passageOpenings(r, segs).map(o => ({...o, gap: 0, corr: o.side === 'est' || o.side === 'ouest' ? o.x : o.y, stub: true}));
  for(const c of computeRoomDoor({...r, passage: false, sas: false, porte: undefined}, segs, true, true))
    if(c.stub && !out.some(o => o.side === c.side && Math.hypot(o.x - c.x, o.y - c.y) < ROOM_DOOR.WIDTH)) out.push(c);
  return out;
}
// Portes réglables une par une : celles de la salle, plus les emplacements libres (opt : pas de porte par défaut)
function doorSlots(floor, r, doors){ const segs = parseCorridorSegments(floor); return r.sas ? doors : r.passage ? passageSlots(r, segs).map(d => ({...d, opt: !DOOR_MODELS[r.porteModele]})) : computeRoomDoor(r, segs, true, true); }
// ---------- Modèles de lampes (éditeur de salle, carte et fiche) ----------
// long × larg : taille de la lampe en studs (rond : long = diamètre) ; rot : 0 = longueur est-ouest, 90 = nord-sud ;
// pose : plafond | suspendu | mur | sol ; haut : hauteur depuis le sol (hors plafond) ; etat : oui | alerte | clignote
const LIGHT_MODELS = {
  reglette:   {label: 'Réglette encastrée', long: 5,   larg: 1,   pose: 'plafond',  coul: '#fff5e6'},
  neon:       {label: 'Bandeau néon',       long: 12,  larg: 0.5, pose: 'plafond',  coul: '#f2f8ff', bande: true},
  dalle:      {label: 'Dalle lumineuse',    long: 4,   larg: 4,   pose: 'plafond',  coul: '#f8fbff'},
  rond:       {label: 'Plafonnier rond',    long: 3,   larg: 3,   pose: 'plafond',  coul: '#fff5e6', rond: true},
  spot:       {label: 'Spot',               long: 1.5, larg: 1.5, pose: 'plafond',  coul: '#fff1d6', rond: true},
  suspension: {label: 'Suspension',         long: 2.5, larg: 2.5, pose: 'suspendu', coul: '#ffe2b8', rond: true},
  applique:   {label: 'Applique murale',    long: 2,   larg: 0.8, pose: 'mur',      coul: '#ffe9cc'},
  projecteur: {label: 'Projecteur',         long: 2,   larg: 1.5, pose: 'plafond',  coul: '#ffffff'},
  alerte:     {label: 'Néon d’alerte',      long: 4,   larg: 0.6, pose: 'plafond',  coul: '#ff3b30', etat: 'alerte'},
};
const LIGHT_POSES = {plafond: 'Encastrée au plafond', suspendu: 'Suspendue au plafond', mur: 'Fixée au mur', sol: 'Au sol'};
const LIGHT_STATES = {oui: 'Toujours allumée', alerte: 'Seulement en alerte', clignote: 'Clignote (défaillante)'};
// Réglages complets d'une lampe : ce qui n'est pas enregistré vient de son modèle (lampes posées avant les tailles)
function lightOf(l, H = 16){
  const M = LIGHT_MODELS[l.type] || LIGHT_MODELS.reglette, long = l.long || M.long, pose = l.pose || M.pose;
  return {M, long, larg: M.rond ? long : (l.larg || M.larg), rot: M.rond ? 0 : (Number(l.rot) || 0), rond: !!M.rond, pose, etat: l.etat || M.etat || 'oui',
    coul: l.coul || M.coul, haut: pose === 'plafond' ? H : l.haut ?? (pose === 'sol' ? 0 : pose === 'mur' ? Math.min(8, H) : Math.max(0, H - 4))};
}
// Forme vue de dessus, à l'échelle ; grow : marge tout autour (zone cliquable, portée)
function lightShape(l, attrs = '', ox = 0, oz = 0, grow = 0, rx = 0.15){
  const a = lightOf(l), x = ox + l.x, z = oz + l.z, w = a.long + 2 * grow, h = a.larg + 2 * grow;
  return a.rond ? `<circle ${attrs} cx="${x}" cy="${z}" r="${w / 2}"/>`
    : `<rect ${attrs} x="${x - w / 2}" y="${z - h / 2}" width="${w}" height="${h}" rx="${Math.max(rx, grow)}"${a.rot ? ` transform="rotate(${a.rot} ${x} ${z})"` : ''}/>`;
}

// Gabarit de sas autour d'un point d'un couloir : salle de SAS_LONG studs dans le sens du couloir, ouverte aux deux bouts
// (passages sans porte), avec deux cloisons intérieures qui portent chacune une porte : la chambre est entre les deux.
const SAS_LONG = 24;
function sasRect(x, y, horiz, modele = 'AIRLOCK_S', corrW = 0, long = SAS_LONG){
  const across = Math.ceil(Math.max(DOOR_MODELS[modele].w + 6, corrW + 8) / 2) * 2, h = long / 2, a = across / 2;
  return horiz ? {x: Math.round(x - h), y: Math.round(y - a), w: long, h: across} : {x: Math.round(x - a), y: Math.round(y - h), w: across, h: long};
}

// Contenu du gabarit « Sas » pour une salle (coordonnées locales) : deux cloisons en travers du passage, une porte au milieu de chacune
function sasTemplate(r, horiz, modele = 'AIRLOCK_S'){
  const M = DOOR_MODELS[modele] || DOOR_MODELS.RENFORCEE, L = horiz ? r.w : r.h, A = horiz ? r.h : r.w;
  const at = [Math.round(L / 4 * 2) / 2, Math.round(L * 3 / 4 * 2) / 2];
  const cloisons = at.map((p, i) => horiz ? {id: '#' + i, x1: p, z1: 0, x2: p, z2: r.h, ep: 1} : {id: '#' + i, x1: 0, z1: p, x2: r.w, z2: p, ep: 1});
  const ouvertures = at.map((p, i) => ({mur: '#' + i, pos: A / 2, l: M.w, h: M.h, type: 'SECURE', modele}));
  return {nom: 'Sas (2 cloisons + 2 portes)', w: r.w, h: r.h, cloisons, ouvertures, fenetres: [], lumieres: [], elements: []};
}
// Adapte un gabarit à une salle d'une autre taille : les positions suivent la taille, les objets gardent la leur
const TEMPLATE_KINDS = ['cloisons', 'ouvertures', 'fenetres', 'lumieres', 'elements'];
function fitTemplate(t, r){
  const kx = r.w / (t.w || r.w), kz = r.h / (t.h || r.h), half = v => Math.round(v * 2) / 2;
  const out = {};
  for(const k of TEMPLATE_KINDS) out[k] = (t[k] || []).map(o => {
    const c = {...o};
    if(k === 'cloisons'){ c.x1 = half(o.x1 * kx); c.x2 = half(o.x2 * kx); c.z1 = half(o.z1 * kz); c.z2 = half(o.z2 * kz); }
    else if(k === 'ouvertures' || k === 'fenetres'){
      const cl = (t.cloisons || []).find(w => w.id === o.mur), horizWall = cl ? cl.z1 === cl.z2 : o.mur === 'N' || o.mur === 'S';
      c.pos = half(o.pos * (horizWall ? kx : kz));
    } else if('x' in o){ c.x = half((o.x + (o.w || 0) / 2) * kx - (o.w || 0) / 2); c.z = half((o.z + (o.d || 0) / 2) * kz - (o.d || 0) / 2); }
    return c;
  });
  return out;
}

// ---------- Portes de liaison entre deux salles qui se touchent (sans couloir) ----------
// Sur la salle qui la porte : r.liens = [{vers: 'ID', at?: studs depuis le coin nord-ouest de r, modele?}]
const LINK_GAP = 4;   // deux murs à moins de 4 studs l'un de l'autre : un mur commun
const OPP = {nord: 'sud', sud: 'nord', est: 'ouest', ouest: 'est'};
function sharedWall(a, b){
  if(a.angle || b.angle) return null;       // une salle de biais n'a pas de mur commun
  let best = null;
  for(const wa of roomWalls(a)) for(const wb of roomWalls(b)){
    if(OPP[wa.side] !== wb.side) continue;
    const hz = wa.side === 'nord' || wa.side === 'sud';
    const la = hz ? wa.y1 : wa.x1, lb = hz ? wb.y1 : wb.x1;
    if(Math.abs(la - lb) > LINK_GAP) continue;
    const lo = Math.max(hz ? wa.x1 : wa.y1, hz ? wb.x1 : wb.y1), hi = Math.min(hz ? wa.x2 : wa.y2, hz ? wb.x2 : wb.y2);
    if(hi - lo > 0 && (!best || hi - lo > best.hi - best.lo)) best = {side: wa.side, hz, line: (la + lb) / 2, lo, hi};
  }
  return best;
}
function roomLinks(floor){
  const byId = new Map(floor.rooms.map(r => [r.id, r])), out = [];
  for(const a of floor.rooms) (a.liens || []).forEach((L, i) => {
    const b = byId.get(L.vers), base = {a, b, L, i};
    if(!b){ out.push({...base, err: `la salle ${L.vers} n'existe plus`}); return; }
    const w = sharedWall(a, b);
    if(!w){ out.push({...base, err: `${a.id} et ${b.id} ne se touchent pas`}); return; }
    const modele = DOOR_MODELS[L.modele] ? L.modele : 'RENFORCEE', M = DOOR_MODELS[modele], half = M.w / 2;
    if(w.hi - w.lo < M.w + 1){ out.push({...base, err: `le mur commun de ${a.id} et ${b.id} (${Math.round(w.hi - w.lo)} studs) est trop court pour « ${M.label} »`}); return; }
    const k = w.hz ? 'x' : 'y', lo = w.lo + half, hi = w.hi - half;
    const at = typeof L.at === 'number' ? Math.max(lo, Math.min(hi, a[k] + L.at)) : (w.lo + w.hi) / 2;
    out.push({...base, side: w.side, modele, x: w.hz ? at : w.line, y: w.hz ? w.line : at, slide: {axis: k, lo, hi}});
  });
  return out;
}

// Toutes les portes de chaque salle : {id: [porte, ...]} (la première est la porte principale)
function computeRoomDoors(floor){
  const segs = parseCorridorSegments(floor);
  const out = {};
  for(const r of floor.rooms) out[r.id] = computeRoomDoor(r, segs, true);
  return out;
}

if(typeof module !== 'undefined') module.exports = {roomCenter, toWorld, toLocal, rotAttr, roomBox, rebaseRoom, turnRoom, passageSlots, doorSlots, LIGHT_MODELS, lightOf, DOOR_MODELS, ROOM_DOOR_MODEL, CHECKPOINT_MODEL, roomDoorModel, checkpointModel, doorModelText, ROOM_DOOR, parseCorridorSegments, computeRoomDoor, computeRoomDoors, roomWalls, roomLinks, sharedWall, doorModelAt, doorKey, sasModel, passageOpenings, sasRect, sasTemplate, fitTemplate, TEMPLATE_KINDS};
