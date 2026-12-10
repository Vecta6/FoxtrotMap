// Graphe d'accès d'un étage : quelles zones de couloir communiquent, et par où.
//
// Le sol des couloirs est rasterisé (grille de CELL px). Chaque checkpoint / porte du plan
// coupe le couloir sur toute sa largeur à sa position : on obtient des « zones » de couloir
// séparées par les checkpoints. Une salle relie toutes les zones où arrivent ses entrées
// (amorces de couloir sur ses murs) : c'est ce qui permet de détecter un contournement
// « en passant par une salle ».
//
// Utilisé par tools/validate.js et tools/access-report.js.
const { parseCorridorSegments, computeRoomDoor } = require('../room-doors.js');

const CELL = 2;          // résolution de la grille (px)
const STUB_GAP = 8;      // une amorce qui s'arrête à < 8 px d'un mur est une entrée de la salle
const CUT = 3;           // épaisseur de la coupure d'un checkpoint (px)

function buildGrid(floor){
  const W = Math.ceil(floor.w / CELL) + 1, H = Math.ceil(floor.h / CELL) + 1;
  const grid = new Int32Array(W * H).fill(-1);    // -1 = mur, -2 = sol de couloir, >=0 = zone
  const segs = parseCorridorSegments(floor);
  const fill = (x0, y0, x1, y1, v) => {
    for(let gy = Math.max(0, Math.floor(y0 / CELL)); gy <= Math.min(H - 1, Math.ceil(y1 / CELL)); gy++)
      for(let gx = Math.max(0, Math.floor(x0 / CELL)); gx <= Math.min(W - 1, Math.ceil(x1 / CELL)); gx++)
        grid[gy * W + gx] = v;
  };
  for(const s of segs){
    const h = s.w / 2;   // extrémités carrées (stroke-linecap: square), comme le rendu SVG
    fill(Math.min(s.x1, s.x2) - h, Math.min(s.y1, s.y2) - h, Math.max(s.x1, s.x2) + h, Math.max(s.y1, s.y2) + h, -2);
  }
  return {grid, W, H, segs};
}

// Segment qui porte la porte : celui dont l'axe est le plus proche (porte dans sa largeur).
function doorSegment(d, segs){
  let best = null, bestD = Infinity;
  for(const s of segs){
    const dx = s.x2 - s.x1, dy = s.y2 - s.y1, L = dx * dx + dy * dy;
    const t = L ? Math.max(0, Math.min(1, ((d.x - s.x1) * dx + (d.y - s.y1) * dy) / L)) : 0;
    const dist = Math.hypot(d.x - s.x1 - t * dx, d.y - s.y1 - t * dy);
    if(dist <= s.w / 2 + 6 && dist < bestD){ bestD = dist; best = s; }
  }
  return best;
}

function analyzeFloor(floor, cores = []){
  const {grid, W, H, segs} = buildGrid(floor);
  const cutCells = (x0, y0, x1, y1) => {
    for(let gy = Math.max(0, Math.floor(y0 / CELL)); gy <= Math.min(H - 1, Math.ceil(y1 / CELL)); gy++)
      for(let gx = Math.max(0, Math.floor(x0 / CELL)); gx <= Math.min(W - 1, Math.ceil(x1 / CELL)); gx++)
        if(grid[gy * W + gx] === -2) grid[gy * W + gx] = -1;
  };

  // 1. Couper chaque checkpoint perpendiculairement à son couloir
  const doors = (floor.doors || []).map((d, i) => {
    const s = doorSegment(d, segs);
    const pad = s ? s.w / 2 + 4 : 14;
    const horizontal = s ? s.y1 === s.y2 : !d.v;
    if(horizontal) cutCells(d.x - CUT / 2, d.y - pad, d.x + CUT / 2, d.y + pad);
    else           cutCells(d.x - pad, d.y - CUT / 2, d.x + pad, d.y + CUT / 2);
    return {i, d, horizontal};
  });

  // 2. Zones de couloir = composantes connexes du sol restant
  let zones = 0;
  for(let start = 0; start < grid.length; start++){
    if(grid[start] !== -2) continue;
    const stack = [start]; grid[start] = zones;
    while(stack.length){
      const c = stack.pop(), x = c % W, y = (c / W) | 0;
      for(const n of [x > 0 ? c - 1 : -1, x < W - 1 ? c + 1 : -1, y > 0 ? c - W : -1, y < H - 1 ? c + W : -1])
        if(n >= 0 && grid[n] === -2){ grid[n] = zones; stack.push(n); }
    }
    zones++;
  }
  const zoneAt = (x, y) => {
    for(let r = 0; r <= 4; r++)            // tolérance de quelques cellules autour du point
      for(let dy = -r; dy <= r; dy++) for(let dx = -r; dx <= r; dx++){
        const gx = Math.round(x / CELL) + dx, gy = Math.round(y / CELL) + dy;
        if(gx >= 0 && gy >= 0 && gx < W && gy < H && grid[gy * W + gx] >= 0) return grid[gy * W + gx];
      }
    return -1;
  };

  // 3. Entrées des salles : extrémités d'amorces de couloir posées sur un mur
  const rooms = floor.rooms.map(r => {
    const entrances = [];
    for(const s of segs){
      for(const [ex, ey] of [[s.x1, s.y1], [s.x2, s.y2]]){
        let side = null;
        if(s.x1 === s.x2 && ex > r.x + 2 && ex < r.x + r.w - 2){
          if(Math.abs(ey - r.y) <= STUB_GAP) side = 'nord';
          else if(Math.abs(ey - (r.y + r.h)) <= STUB_GAP) side = 'sud';
        } else if(s.y1 === s.y2 && ey > r.y + 2 && ey < r.y + r.h - 2){
          if(Math.abs(ex - r.x) <= STUB_GAP) side = 'ouest';
          else if(Math.abs(ex - (r.x + r.w)) <= STUB_GAP) side = 'est';
        }
        if(!side) continue;
        // point de sol juste à l'extérieur du mur, pour lire la zone
        const out = {nord:[ex, r.y - s.w / 2 - 2], sud:[ex, r.y + r.h + s.w / 2 + 2],
                     ouest:[r.x - s.w / 2 - 2, ey], est:[r.x + r.w + s.w / 2 + 2, ey]}[side];
        const zone = zoneAt(out[0], out[1]);
        if(!entrances.some(e => Math.hypot(e.x - ex, e.y - ey) < 4)) entrances.push({x: ex, y: ey, side, zone});
      }
    }
    // Sans amorce, l'entrée est la porte calculée face au couloir qui longe la salle (room-doors.js)
    if(!entrances.length){
      const d = computeRoomDoor(r, segs);
      if(d){
        const o = 8 + Math.max(d.gap, 0);
        const out = {nord:[d.x, r.y - o], sud:[d.x, r.y + r.h + o], ouest:[r.x - o, d.y], est:[r.x + r.w + o, d.y]}[d.side];
        entrances.push({x: d.x, y: d.y, side: d.side, zone: zoneAt(out[0], out[1])});
      }
    }
    // Salle-passage (portail, sas, barrage) : le couloir qui la traverse compte aussi comme accès
    if(r.passage){
      for(let y = r.y + 2; y < r.y + r.h - 1; y += 4) for(let x = r.x + 2; x < r.x + r.w - 1; x += 4){
        const gx = Math.round(x / CELL), gy = Math.round(y / CELL), z = grid[gy * W + gx];
        if(z >= 0 && !entrances.some(e => e.zone === z)) entrances.push({x, y, side: 'traversée', zone: z});
      }
    }
    return {room: r, entrances};
  });

  // 4. Graphe : nœuds = zones de couloir + noyaux ; les salles et les noyaux relient des zones.
  const ox = floor.coreOffset ? floor.coreOffset.x : 0, oy = floor.coreOffset ? floor.coreOffset.y : 0;
  const coreList = floor.hideCores ? [] : cores.map(c => ({c, x0: c.x + ox - 28, y0: c.y + oy - 28}));
  const nodes = zones + coreList.length;
  const adj = Array.from({length: nodes}, () => new Map());   // nœud -> (nœud voisin -> ce qu'on traverse)
  const link = (a, b, label) => { if(a !== b){ if(!adj[a].has(b)) adj[a].set(b, label); if(!adj[b].has(a)) adj[b].set(a, label); } };
  const through = [];   // salles et noyaux qui relient plusieurs nœuds
  for(const {room, entrances} of rooms){
    const zs = [...new Set(entrances.map(e => e.zone).filter(z => z >= 0))];
    if(zs.length > 1){   // y compris les salles-passage (portail, sas) : on les traverse
      through.push({room, zones: zs});
      for(const a of zs) for(const b of zs) link(a, b, room.id);
    }
  }
  // Les noyaux (escaliers / ascenseurs) touchent les couloirs qui arrivent sur leurs faces.
  // Lecture stricte (1 à 3 px du bord, sans tolérance) : un couloir qui passe à 6 px derrière
  // un mur ne communique pas avec le noyau.
  const at = (px, py) => { const gx = Math.round(px / CELL), gy = Math.round(py / CELL);
    return gx >= 0 && gy >= 0 && gx < W && gy < H ? grid[gy * W + gx] : -1; };
  coreList.forEach(({c, x0, y0}, k) => {
    const node = zones + k, x1 = x0 + 56, y1 = y0 + 56, zs = new Set();
    for(let t = 4; t <= 52; t += 2) for(const d of [-6, -4, -2, 1, 2, 3])   // négatif : bout de couloir qui mord sur le noyau
      for(const [px, py] of [[x0 + t, y0 - d], [x0 + t, y1 + d], [x0 - d, y0 + t], [x1 + d, y0 + t]]){
        const z = at(px, py); if(z >= 0) zs.add(z);
      }
    const label = 'Noyau ' + c.code;
    through.push({room: {id: label, core: true}, zones: [node, ...zs]});
    for(const z of zs) link(node, z, label);
  });
  // Côté d'un checkpoint : sa zone de couloir, ou le noyau s'il ouvre directement dessus
  const sideNode = (x, y) => {
    const z = zoneAt(x, y);
    if(z >= 0) return z;
    const k = coreList.findIndex(({x0, y0}) => x >= x0 - 6 && x <= x0 + 62 && y >= y0 - 6 && y <= y0 + 62);
    return k >= 0 ? zones + k : -1;
  };

  // Plus court chemin de a à b sans franchir de checkpoint : ce qu'on traverse, ou null
  const roomPath = (a, b) => {
    const prev = new Map([[a, null]]), q = [a];
    while(q.length){
      const z = q.shift();
      if(z === b){
        const out = [];
        for(let c = b; prev.get(c); c = prev.get(c).from) out.unshift(prev.get(c).room);
        return out.filter((x, i) => x !== out[i - 1]);
      }
      for(const [n, room] of adj[z]) if(!prev.has(n)){ prev.set(n, {from: z, room}); q.push(n); }
    }
    return null;
  };
  const checkpoints = doors.map(({i, d, horizontal}) => {
    const off = 14;   // de part et d'autre de la coupure
    const [a, b] = horizontal ? [sideNode(d.x - off, d.y), sideNode(d.x + off, d.y)] : [sideNode(d.x, d.y - off), sideNode(d.x, d.y + off)];
    let bypass = null;
    if(a < 0 || b < 0) bypass = null;              // porte en bout de couloir (accès à une salle) : pas de contournement possible
    else if(a === b) bypass = 'couloir';           // les deux côtés sont la même zone : on fait le tour
    else { const p = roomPath(a, b); if(p) bypass = 'salle' + ` (${p.join(' → ')})`; }
    return {i, d, a, b, bypass};
  });

  // Entrées « publiques » d'une salle : celles qui donnent sur une zone autre qu'une simple liaison
  // interne (zone qui ne dessert que des salles du même secteur, sans noyau ni checkpoint).
  const zoneRooms = new Map(), zoneCtl = new Set();
  for(const {room, entrances} of rooms) for(const e of entrances) if(e.zone >= 0){
    if(!zoneRooms.has(e.zone)) zoneRooms.set(e.zone, new Set());
    zoneRooms.get(e.zone).add(room);
  }
  for(const k of checkpoints){ if(k.a >= 0) zoneCtl.add(k.a); if(k.b >= 0) zoneCtl.add(k.b); }
  for(const t of through) if(t.room.core) t.zones.forEach(z => zoneCtl.add(z));
  const internalLink = (z, room) => {
    if(zoneCtl.has(z) || !room.secteur) return false;
    const rs = zoneRooms.get(z) || new Set();
    return [...rs].every(r => r.secteur === room.secteur) && rs.size >= 2;
  };
  for(const rr of rooms){
    const pub = new Map();
    for(const e of rr.entrances) if(!internalLink(e.zone, rr.room)) pub.set(`${e.side}@${e.x},${e.y}`, e);
    rr.publicEntrances = [...pub.values()];
  }

  const coreNodes = Object.fromEntries(coreList.map(({c}, k) => [c.code, zones + k]));
  return {zones: nodes, rooms, through, checkpoints, adj, coreNodes, zoneAt};
}

// Zone sensible : accès L3 et plus, chambres de confinement Moyen/Lourd, zone carcérale CD.
function isSensitive(r){
  if(r.passage || r.cat === 'hook') return false;
  return /L[345]/.test(r.clr || '') || ['medium', 'heavy', 'cdc'].includes(r.cat);
}

// Niveau d'accès d'un badge ou d'une salle : chiffre L1..L5 ; badges métier (ING, MED, LOG) = niveau 3.
function clearance(clr){
  const m = String(clr || '').match(/L(\d)/g);
  if(m) return Math.max(...m.map(x => +x[1]));
  return /ING|MED|LOG|CD/.test(String(clr || '')) ? 3 : 0;
}

// Graphe de tout un complexe : les étages sont reliés par les cages des noyaux (même code = même cage).
// Un checkpoint est contournable si l'on peut passer d'un de ses côtés à l'autre sans lui, en ne
// franchissant que des checkpoints de niveau inférieur au sien (autre couloir, salle traversée,
// ou détour par un autre étage via les noyaux).
function analyzeSite(floors, cores){
  const per = [], base = [];
  let total = 0;
  for(const fl of floors){ const A = analyzeFloor(fl, cores); per.push(A); base.push(total); total += A.zones; }
  const shafts = {};
  for(const c of cores) shafts[c.code] = total++;
  const edges = Array.from({length: total}, () => []);
  let eid = 0;
  const add = (a, b, w, via) => { const id = eid++; edges[a].push({to: b, w, via, id}); edges[b].push({to: a, w, via, id}); return id; };
  const cps = [];
  per.forEach((A, f) => {
    const o = base[f];
    A.adj.forEach((m, a) => m.forEach((via, b) => { if(a < b) add(o + a, o + b, 0, via); }));
    for(const [code, node] of Object.entries(A.coreNodes)) add(o + node, shafts[code], 0, 'Noyau ' + code);
    for(const k of A.checkpoints) if(k.a >= 0 && k.b >= 0){
      const lvl = Math.max(1, clearance(k.d.clr));
      cps.push({f, k, lvl, a: o + k.a, b: o + k.b, id: add(o + k.a, o + k.b, lvl, `porte ${k.d.badge} (${k.d.clr})`)});
    }
  });
  // Chemin « goulot » de a à b sans l'arête exclue : badge minimal nécessaire + ce qu'on traverse
  const bottleneck = (a, b, skip) => {
    const need = new Array(total).fill(Infinity), prev = new Array(total).fill(null), q = [a];
    need[a] = 0;
    while(q.length){
      q.sort((x, y) => need[x] - need[y]);
      const n = q.shift();
      if(n === b) break;
      for(const e of edges[n]) if(e.id !== skip){
        const v = Math.max(need[n], e.w);
        if(v < need[e.to]){ need[e.to] = v; prev[e.to] = {from: n, via: e.via}; q.push(e.to); }
      }
    }
    const via = [];
    for(let c = b; prev[c]; c = prev[c].from) via.unshift(prev[c].via);
    return {need: need[b], via: via.filter((x, i) => x !== via[i - 1])};
  };
  for(const c of cps){
    const r = bottleneck(c.a, c.b, c.id);
    c.k.bypass = r.need < c.lvl ? {need: r.need, text: `${r.need ? 'avec un badge L' + r.need : 'sans badge'} par ${r.via.join(' → ')}`} : null;
  }
  return per;
}

module.exports = {analyzeFloor, analyzeSite, isSensitive, clearance};
