// Portes des salles, calculées depuis la géométrie (partagé entre le site et tools/validate.js).
//
// Pour chaque salle, on cherche le couloir dont un bord longe un de ses murs, et on place la
// porte au milieu de la partie du mur qui fait face au couloir. Le couloir le plus proche
// l'emporte ; à égalité, celui qui longe le mur sur la plus grande longueur.
//
// Forcer un côté dans les données : porte:'nord' | 'sud' | 'est' | 'ouest' sur la salle.
// Salles sans porte calculée : celles marquées passage:true (le couloir les traverse déjà)
// et les emplacements d'extension (cat:'hook').

const ROOM_DOOR = {
  WIDTH: 12,       // largeur dessinée de la porte (px)
  MIN_FACE: 16,    // longueur minimale de mur face au couloir pour y mettre une porte
  MAX_GAP: 30,     // distance maximale entre le mur et le bord du couloir
  MIN_GAP: -16,
  STUB_GAP: 8,     // une amorce perpendiculaire doit s'arrêter à moins de 8 px du mur    // un couloir peut mordre jusqu'à 16 px sur le mur (couloir collé à la salle)
};

function parseCorridorSegments(floor){
  const segs = [];
  for(const c of floor.corridors || []){
    const tok = c.d.match(/[A-Za-z]|-?[\d.]+/g) || [];
    let x = 0, y = 0, i = 0;
    while(i < tok.length){
      const cmd = tok[i++];
      const push = (nx, ny) => { segs.push({x1:x, y1:y, x2:nx, y2:ny, w:c.w || 0, kind:c.kind}); x = nx; y = ny; };
      if(cmd === 'M'){ x = +tok[i++]; y = +tok[i++]; }
      else if(cmd === 'L') push(+tok[i++], +tok[i++]);
      else if(cmd === 'H') push(+tok[i++], y);
      else if(cmd === 'V') push(x, +tok[i++]);
      else break;
    }
  }
  return segs;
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

function computeRoomDoor(room, segs, all = false){
  if(room.passage || room.cat === 'hook') return all ? [] : null;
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
        if(w.side === 'sud') cands.push({side:'sud', gap: top - w.y1, face: hi - lo, x: mid, y: w.y1, corr: top});
        else cands.push({side:'nord', gap: w.y1 - bottom, face: hi - lo, x: mid, y: w.y1, corr: bottom});
      }
    } else if(s.x1 === s.x2){                // couloir vertical : murs est et ouest
      const a = Math.min(s.y1, s.y2) - half, b = Math.max(s.y1, s.y2) + half;
      const left = s.x1 - half, right = s.x1 + half;
      for(const w of walls) if(w.side === 'est' || w.side === 'ouest'){
        const lo = Math.max(w.y1, a), hi = Math.min(w.y2, b);
        if(hi - lo < ROOM_DOOR.MIN_FACE) continue;
        const mid = (lo + hi) / 2;
        if(w.side === 'est') cands.push({side:'est', gap: left - w.x1, face: hi - lo, x: w.x1, y: mid, corr: left});
        else cands.push({side:'ouest', gap: w.x1 - right, face: hi - lo, x: w.x1, y: mid, corr: right});
      }
    }
  }
  // Couloirs perpendiculaires qui arrivent sur un mur (amorce dessinée jusqu'à la salle) :
  // c'est l'accès voulu par le dessin, il passe avant un couloir qui ne fait que longer la salle.
  for(const s of segs){
    for(const [ex, ey] of [[s.x1, s.y1], [s.x2, s.y2]]){
      for(const w of walls){
        if(s.x1 === s.x2 && (w.side === 'nord' || w.side === 'sud') && ex > w.x1 + 4 && ex < w.x2 - 4)          // amorce verticale
          cands.push({side: w.side, gap: w.side === 'nord' ? w.y1 - ey : ey - w.y1, face: Infinity, x: ex, y: w.y1, corr: ey, stub: true});
        else if(s.y1 === s.y2 && (w.side === 'est' || w.side === 'ouest') && ey > w.y1 + 4 && ey < w.y2 - 4)   // amorce horizontale
          cands.push({side: w.side, gap: w.side === 'ouest' ? w.x1 - ex : ex - w.x1, face: Infinity, x: w.x1, y: ey, corr: ex, stub: true});
      }
    }
  }
  const ok = cands.filter(c => c.gap >= ROOM_DOOR.MIN_GAP
                            && c.gap <= (c.stub ? ROOM_DOOR.STUB_GAP : ROOM_DOOR.MAX_GAP)
                            && (!room.porte || all && c.stub || c.side === room.porte));
  if(!ok.length) return all ? [] : null;
  ok.sort((p, q) => (q.stub ? 1 : 0) - (p.stub ? 1 : 0)
                 || Math.max(p.gap, 0) - Math.max(q.gap, 0) || q.face - p.face);
  if(!all) return ok[0];
  // Toutes les portes : chaque amorce qui arrive sur un mur en est une ; sans amorce, la porte principale
  const stubs = ok.filter(c => c.stub);
  if(!stubs.length) return [ok[0]];
  if(room.porte) stubs.sort((p, q) => (q.side === room.porte) - (p.side === room.porte));   // porte forcée = principale
  const list = [];
  for(const c of stubs) if(!list.some(p => p.side === c.side && Math.hypot(p.x - c.x, p.y - c.y) < ROOM_DOOR.WIDTH)) list.push(c);
  return list;
}

// Toutes les portes de chaque salle : {id: [porte, ...]} (la première est la porte principale)
function computeRoomDoors(floor){
  const segs = parseCorridorSegments(floor);
  const out = {};
  for(const r of floor.rooms) out[r.id] = computeRoomDoor(r, segs, true);
  return out;
}

if(typeof module !== 'undefined') module.exports = {ROOM_DOOR, parseCorridorSegments, computeRoomDoor, computeRoomDoors, roomWalls};
