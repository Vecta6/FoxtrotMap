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

function computeRoomDoor(room, segs, all = false){
  if(room.passage || room.cat === 'hook') return all ? [] : null;
  const r = room, cands = [];
  for(const s of segs){
    const half = s.w / 2;
    if(s.y1 === s.y2){                       // couloir horizontal
      const a = Math.min(s.x1, s.x2) - half, b = Math.max(s.x1, s.x2) + half;
      const lo = Math.max(r.x, a), hi = Math.min(r.x + r.w, b);
      if(hi - lo < ROOM_DOOR.MIN_FACE) continue;
      const top = s.y1 - half, bottom = s.y1 + half, mid = (lo + hi) / 2;
      cands.push({side:'sud',  gap: top - (r.y + r.h), face: hi - lo, x: mid, y: r.y + r.h, corr: top});
      cands.push({side:'nord', gap: r.y - bottom,      face: hi - lo, x: mid, y: r.y,       corr: bottom});
    } else if(s.x1 === s.x2){                // couloir vertical
      const a = Math.min(s.y1, s.y2) - half, b = Math.max(s.y1, s.y2) + half;
      const lo = Math.max(r.y, a), hi = Math.min(r.y + r.h, b);
      if(hi - lo < ROOM_DOOR.MIN_FACE) continue;
      const left = s.x1 - half, right = s.x1 + half, mid = (lo + hi) / 2;
      cands.push({side:'est',   gap: left - (r.x + r.w), face: hi - lo, x: r.x + r.w, y: mid, corr: left});
      cands.push({side:'ouest', gap: r.x - right,        face: hi - lo, x: r.x,       y: mid, corr: right});
    }
  }
  // Couloirs perpendiculaires qui arrivent sur un mur (amorce dessinée jusqu'à la salle) :
  // c'est l'accès voulu par le dessin, il passe avant un couloir qui ne fait que longer la salle.
  for(const s of segs){
    for(const [ex, ey] of [[s.x1, s.y1], [s.x2, s.y2]]){
      if(s.x1 === s.x2 && ex > r.x + 4 && ex < r.x + r.w - 4){           // amorce verticale
        cands.push({side:'nord', gap: r.y - ey,           face: Infinity, x: ex, y: r.y,       corr: ey, stub: true});
        cands.push({side:'sud',  gap: ey - (r.y + r.h),   face: Infinity, x: ex, y: r.y + r.h, corr: ey, stub: true});
      } else if(s.y1 === s.y2 && ey > r.y + 4 && ey < r.y + r.h - 4){    // amorce horizontale
        cands.push({side:'ouest', gap: r.x - ex,          face: Infinity, x: r.x,       y: ey, corr: ex, stub: true});
        cands.push({side:'est',   gap: ex - (r.x + r.w),  face: Infinity, x: r.x + r.w, y: ey, corr: ex, stub: true});
      }
    }
  }
  // Salle en L, U… : la porte doit tomber sur un vrai mur, pas devant une zone retirée
  const cut = (Array.isArray(r.creux) ? r.creux : []);
  const inCut = (lx, lz) => cut.some(c => lx > c.x && lx < c.x + c.w && lz > c.z && lz < c.z + c.d);
  const onWall = c => {
    const lx = c.x - r.x, lz = c.y - r.y, h = ROOM_DOOR.WIDTH / 2;
    const probe = {nord: [[lx - h, 1], [lx + h, 1]], sud: [[lx - h, r.h - 1], [lx + h, r.h - 1]], ouest: [[1, lz - h], [1, lz + h]], est: [[r.w - 1, lz - h], [r.w - 1, lz + h]]}[c.side];
    return !probe.some(([a, b]) => inCut(a, b));
  };
  const ok = cands.filter(c => (!cut.length || onWall(c)) && c.gap >= ROOM_DOOR.MIN_GAP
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

if(typeof module !== 'undefined') module.exports = {ROOM_DOOR, parseCorridorSegments, computeRoomDoor, computeRoomDoors};
