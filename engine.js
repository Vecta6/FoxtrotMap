// Moteur de rendu — les données sont dans data/*.js (chargés avant ce fichier)
const ALL_FLOORS = [...FLOORS, MTF_FLOOR];

const layers = {rooms:true, roomDoors:true, tactical:true, vents:true, security:true, cores:true, hooks:true};

// Portes des salles calculées une fois par étage (voir room-doors.js)
const roomDoorsCache = new Map();
function roomDoorsOf(floor){
  if(!roomDoorsCache.has(floor)) roomDoorsCache.set(floor, computeRoomDoors(floor));
  return roomDoorsCache.get(floor);
}
let activeView = (typeof window !== 'undefined' && window.SITE_PAGE === 'mtf')
  ? 'mtf'
  : (typeof window !== 'undefined' && window.SITE_PAGE === 'studio-specs')
    ? 'studio-specs'
    : 'all';
let selectedRoomId = null;
let factionFilter = 'ALL';
let activeScenario = 'NONE';
let fullscreenLevel = null;
let fsInspectorOpen = false;
const zoomState = {0:{s:1,x:0,y:0}, '-1':{s:1,x:0,y:0}, '-2':{s:1,x:0,y:0}, '-3':{s:1,x:0,y:0}, 'mtf':{s:1,x:0,y:0}};

// Intérieur dessiné dans l'éditeur de salle : le vrai plan remplace le pictogramme.
function drawDrawnInterior(r, floor){
  const mine = k => (floor[k] || []).filter(o => o.salle === r.id && !o.et);   // la carte montre le rez-de-chaussée
  const murs = mine('cloisons'), portes = mine('ouvertures'), fens = mine('fenetres'), lums = mine('lumieres'), els = mine('elements');
  if(!murs.length && !portes.length && !fens.length && !lums.length && !els.length) return null;
  const wall = ref => {
    const o = {N: [0, 0, r.w, 0], S: [0, r.h, r.w, r.h], O: [0, 0, 0, r.h], E: [r.w, 0, r.w, r.h]}[ref];
    const m = !o && murs.find(w => w.id === ref); if(!o && !m) return null;
    const [x1, z1, x2, z2] = o || [m.x1, m.z1, m.x2, m.z2], len = Math.hypot(x2 - x1, z2 - z1) || 1;
    return {x1: r.x + x1, y1: r.y + z1, ux: (x2 - x1) / len, uy: (z2 - z1) / len, len, ep: o ? 2 : (m.ep || 1), outer: !!o};
  };
  const pt = (w, t) => [w.x1 + w.ux * t, w.y1 + w.uy * t];
  let g = '<g class="drawn-interior" pointer-events="none">';
  for(const e of els){
    const st = `fill="${e.type === 'escalier' ? '#6b5d44' : '#46505a'}" fill-opacity="0.55" stroke="#9aa3a8" stroke-width="0.4"`;
    g += e.forme === 'arc' && typeof arcPath === 'function' ? `<path d="${arcPath(e, r.x, r.y)}" ${st}/>` : e.forme === 'rond' ? `<ellipse cx="${r.x + e.x + e.w / 2}" cy="${r.y + e.z + e.d / 2}" rx="${e.w / 2}" ry="${e.d / 2}" ${st}/>` : `<rect x="${r.x + e.x}" y="${r.y + e.z}" width="${e.w}" height="${e.d}" ${st}/>`;
  }
  for(const m of murs){
    const w = wall(m.id), cuts = portes.filter(d => d.mur === m.id).map(d => [d.pos - d.l / 2, d.pos + d.l / 2]).sort((a, b) => a[0] - b[0]);
    let s = 0, d = '';
    for(const [c0, c1] of [...cuts, [w.len, w.len]]){ if(c0 > s){ const [ax, ay] = pt(w, s), [bx, by] = pt(w, c0); d += `M ${ax} ${ay} L ${bx} ${by} `; } s = Math.max(s, c1); }
    g += `<path d="${d}" stroke="${m.coul || '#cfc8b8'}" stroke-width="${Math.max(1.5, w.ep)}" stroke-linecap="square" fill="none" opacity="0.85"/>`;
  }
  for(const dr of portes){
    const w = wall(dr.mur); if(!w) continue;
    const [cx, cy] = pt(w, dr.pos), horiz = w.uy === 0, t = w.ep + 2.5;
    g += `<rect x="${cx - (horiz ? dr.l / 2 : t / 2)}" y="${cy - (horiz ? t / 2 : dr.l / 2)}" width="${horiz ? dr.l : t}" height="${horiz ? t : dr.l}" fill="#3b82f6" opacity="0.9"/>`;
  }
  for(const f of fens){
    const w = wall(f.mur); if(!w) continue;
    const [cx, cy] = pt(w, f.pos), horiz = w.uy === 0, t = w.ep + 1.5;
    g += `<rect x="${cx - (horiz ? f.l / 2 : t / 2)}" y="${cy - (horiz ? t / 2 : f.l / 2)}" width="${horiz ? f.l : t}" height="${horiz ? t : f.l}" fill="#7dd3fc" opacity="0.85"/>`;
  }
  for(const l of lums) g += lightShape(l, `fill="${escapeHtml(l.coul || lightOf(l).coul)}" opacity="0.9"`, r.x, r.y);
  return g + '</g>';
}

function drawInterior(r, floor){
  // Seul ce qui est dessiné dans l'éditeur de salle s'affiche : plus de pictogrammes automatiques.
  return (floor && drawDrawnInterior(r, floor)) || '';
}

// Dessin d'une porte vue de dessus, à sa vraie largeur, selon son modèle :
// battante (arc d'ouverture vers l'intérieur), airlock (deux vantaux), grille / portail (barreaux)
function doorGlyph(x, y, side, model, color, slide = false, width = 0){
  const M = DOOR_MODELS[model] || DOOR_MODELS.POIGNEE, W = width || M.w, U = typeof MAP_SCALE === 'number' ? MAP_SCALE : 1;
  const v = side === 'est' || side === 'ouest', inn = {nord: 1, sud: -1, ouest: 1, est: -1}[side] || 1;
  const P = (a, b) => v ? `${(x + b).toFixed(2)},${(y + a).toFixed(2)}` : `${(x + a).toFixed(2)},${(y + b).toFixed(2)}`;
  const R = (a, b, w, h) => { const [px, py] = (v ? [x + b, y + a] : [x + a, y + b]); return `x="${(v ? px : px).toFixed(2)}" y="${py.toFixed(2)}" width="${(v ? h : w).toFixed(2)}" height="${(v ? w : h).toFixed(2)}"`; };
  const T = Math.max(2, 4 * U), h = W / 2;
  let g = `<rect ${R(-h, -T / 2, W, T)} fill="#1f2729"/>`;                 // ouverture dans le mur
  if(M.ouvert){                                                      // passage sans porte : l'ouverture et ses deux tableaux
    const t = T * 1.3, sw = (0.5 + U * 0.4).toFixed(2);
    for(const a of [-h, h]) g += `<line x1="${P(a, -t / 2).split(',')[0]}" y1="${P(a, -t / 2).split(',')[1]}" x2="${P(a, t / 2).split(',')[0]}" y2="${P(a, t / 2).split(',')[1]}" stroke="${color}" stroke-width="${sw}"/>`;
  } else if(M.grille || model === 'GRILLE'){
    const t = T * 1.4, step = Math.max(1, W / Math.max(4, Math.round(W / 2)));
    g += `<rect ${R(-h, -t / 2, W, t)} fill="rgba(15,23,42,.7)" stroke="${color}" stroke-width="${(0.6 + U * 0.4).toFixed(2)}"/>`;
    for(let a = -h + step; a < h - 0.3; a += step) g += `<line x1="${P(a, -t / 2).split(',')[0]}" y1="${P(a, -t / 2).split(',')[1]}" x2="${P(a, t / 2).split(',')[0]}" y2="${P(a, t / 2).split(',')[1]}" stroke="${color}" stroke-width="${(0.35 + U * 0.25).toFixed(2)}"/>`;
    if(model === 'PORTAIL_ROUTE') g += `<line x1="${P(-h, t / 2 + 0.8).split(',')[0]}" y1="${P(-h, t / 2 + 0.8).split(',')[1]}" x2="${P(h + W * 0.6, t / 2 + 0.8).split(',')[0]}" y2="${P(h + W * 0.6, t / 2 + 0.8).split(',')[1]}" stroke="${color}" stroke-width="0.5" stroke-dasharray="1.5 1"/>`;   // rail de coulissement
  } else if(model.startsWith('AIRLOCK')){
    const t = T * 1.3, gap = Math.max(0.4, W * 0.02);
    g += `<rect ${R(-h, -t / 2, h - gap, t)} rx="0.6" fill="#422006" stroke="#facc15" stroke-width="${(0.5 + U * 0.5).toFixed(2)}"/>`
       + `<rect ${R(gap, -t / 2, h - gap, t)} rx="0.6" fill="#422006" stroke="#facc15" stroke-width="${(0.5 + U * 0.5).toFixed(2)}"/>`;
  } else if(slide){                                                  // porte coulissante (sas, liaison) : un vantail plein
    const t = T * 1.2;
    g += `<rect ${R(-h, -t / 2, W, t)} rx="0.5" fill="#1e1b4b" stroke="${color}" stroke-width="${(0.5 + U * 0.5).toFixed(2)}"/>`;
  } else {
    const sw = model === 'RENFORCEE' ? 0.9 + U * 0.6 : 0.5 + U * 0.4, [hx, hy] = P(-h, 0).split(','), [lx, ly] = P(-h, inn * W).split(','), [ex, ey] = P(h, 0).split(',');
    g += `<line x1="${hx}" y1="${hy}" x2="${lx}" y2="${ly}" stroke="${color}" stroke-width="${sw.toFixed(2)}" stroke-linecap="round"/>`
       + `<path d="M${lx},${ly} A${W},${W} 0 0 ${(v ? inn < 0 : inn > 0) ? 0 : 1} ${ex},${ey}" fill="none" stroke="${color}" stroke-width="${(sw * 0.5).toFixed(2)}" stroke-dasharray="1 0.8" opacity=".8"/>`;
  }
  return g;
}

// Checkpoint plus large que son couloir : on l'encadre de murs de chaque côté (place pour le lecteur de badge)
function frameText(d, floor){
  const k = typeof checkpointModel === 'function' ? checkpointModel(d) : null, M = k && DOOR_MODELS[k]; if(!M || !floor) return '';
  const near = parseCorridorSegments(floor).map(s => ({s, m: s.y1 === s.y2 ? Math.abs(d.y - s.y1) + Math.max(0, Math.min(s.x1, s.x2) - d.x, d.x - Math.max(s.x1, s.x2)) : Math.abs(d.x - s.x1) + Math.max(0, Math.min(s.y1, s.y2) - d.y, d.y - Math.max(s.y1, s.y2))})).sort((a, b) => a.m - b.m)[0]?.s;
  if(!near || M.w + 2 <= near.w) return '';
  const side = Math.ceil((M.w + 4 - near.w) / 2);
  return `<p style="margin:4px 0 0;font-size:12px;color:#d3d8d9"><strong>Encadrement :</strong> la porte (${M.w} st) est plus large que le couloir (${near.w} st). Le couloir s’élargit à ${near.w + 2 * side} studs sur la profondeur de la porte : un pan de mur de ${side} studs de chaque côté, qui porte le lecteur de badge / scanner.</p>`;
}

function renderSVG(floor){
  const W = floor.w, H = floor.h;
  let out = `<svg class="blueprint" id="svg-${floor.level}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="grid-${floor.level}" width="16" height="16" patternUnits="userSpaceOnUse">
        <path d="M 16 0 L 0 0 0 16" fill="none" stroke="#131a1c" stroke-width="0.6"/>
      </pattern>
      <pattern id="gridM-${floor.level}" width="64" height="64" patternUnits="userSpaceOnUse">
        <rect width="64" height="64" fill="url(#grid-${floor.level})"/>
        <path d="M 64 0 L 0 0 0 64" fill="none" stroke="#1b2426" stroke-width="1"/>
      </pattern>
      <marker id="arr-sc-${floor.level}" markerWidth="6" markerHeight="6" refX="4.5" refY="3" orient="auto">
        <path d="M0,0 L6,3 L0,6 Z" fill="#38bdf8"/>
      </marker>
    </defs>
    <rect width="${W}" height="${H}" fill="#0b0f10"/>
    <rect width="${W}" height="${H}" fill="url(#gridM-${floor.level})"/>
  `;

  if(floor.perimeter){
    const p = floor.perimeter;
    out += `<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="10" fill="none" stroke="#334155" stroke-width="3" stroke-dasharray="10 5"/>`;
  }

  const U = typeof MAP_SCALE !== 'undefined' ? MAP_SCALE : 1;   // échelle de la carte : textes et symboles suivent
  if(floor.yard){
    const y = floor.yard;
    out += `<rect x="${y.x}" y="${y.y}" width="${y.w}" height="${y.h}" rx="8" fill="#121819" stroke="#333d40" stroke-width="1.5" stroke-dasharray="6 4"/>
            <text x="${y.x+16*U}" y="${y.y+18*U}" text-anchor="start" fill="#64748b" font-size="${10*U}" font-weight="700" letter-spacing="1">COUR TACTIQUE CENTRALE</text>
            <text x="${y.x+y.w-16*U}" y="${y.y+18*U}" text-anchor="end" fill="#64748b" font-size="${10*U}" font-weight="700" letter-spacing="1">CONVOIS · BUNKER · COUVERTURES</text>`;
  }

  for(const c of floor.corridors){
    const wallColor = c.kind==='road' ? '#343d40' : '#3c474b';
    out += `<path d="${c.d}" fill="none" stroke="${wallColor}" stroke-width="${c.w+4}" stroke-linejoin="round" stroke-linecap="square"/>`;
  }
  for(const c of floor.corridors){
    const floorColor = c.kind==='road' ? '#191f21' : '#1f2729';
    out += `<path d="${c.d}" fill="none" stroke="${floorColor}" stroke-width="${c.w}" stroke-linejoin="round" stroke-linecap="square"/>`;
  }
  for(const c of floor.corridors){
    if(c.kind==='road' || c.w >= 20){
      const dashColor = c.kind==='road' ? 'rgba(250,204,21,0.18)' : 'rgba(148,163,184,0.14)';
      out += `<path d="${c.d}" fill="none" stroke="${dashColor}" stroke-width="1.2" stroke-dasharray="7 7" pointer-events="none"/>`;
    }
  }

  if(layers.tactical){
    out += `<g class="layer-tactical">`;
    if(floor.covers){
      for(const cv of floor.covers){
        out += `<rect x="${cv.x}" y="${cv.y}" width="${cv.w}" height="${cv.h}" rx="${cv.round?6:2}" fill="#475569" stroke="#94a3b8" stroke-width="1"/>`;
      }
    }
    out += `</g>`;
  }

  if(layers.vents){
    out += `<g class="layer-vents">`;
    for(const v of floor.vents){
      out += `<path d="${v.d}" fill="none" stroke="#f59e0b" stroke-width="4" stroke-dasharray="7 5" opacity="0.88"/>`;
    }
    out += `</g>`;
  }

  if(layers.rooms){
    // Sous-sols d'une salle du niveau du dessus : leur emprise est réservée sur ce plan
    const above = ALL_FLOORS.find(f => typeof LEVEL_BELOW !== 'undefined' && LEVEL_BELOW[String(f.level)] === String(floor.level));
    for(const r of above ? above.rooms.filter(q => lowers(q, above.level).length) : []){
      const n = lowers(r, above.level).length;
      out += `<g class="reserved-below" pointer-events="none"><rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" ${rotAttr(r)} rx="4" fill="rgba(216,179,90,0.06)" stroke="#d8b35a" stroke-width="1.4" stroke-dasharray="5 4"/>
        <text x="${r.x + r.w / 2}" y="${r.y + r.h / 2}" text-anchor="middle" dominant-baseline="middle" fill="#d8b35a" font-size="${9*U}" opacity="0.85">Réservé : ${n > 1 ? n + ' sous-sols' : 'sous-sol'} de ${r.code || r.id}</text></g>`;
    }
    for(const r of floor.rooms){
      if(r.cat==='hook' && !layers.hooks) continue;
      const pal = PALETTE[r.cat];
      const matchesFaction = factionFilter==='ALL' || r.factions.includes(factionFilter);
      const isSel = selectedRoomId === r.id;
      const lines = r.sas ? [] : r.name.split('\n');
      let cx = r.x + r.w/2, cy = r.y + r.h/2;
      if(typeof isShaped === 'function' && isShaped(r) && !insideRoom(r, r.w/2, r.h/2)){
        const g = roomGrid(r); let best = 0;
        for(let i = 0; i < g.xs.length - 1; i++) for(let j = 0; j < g.zs.length - 1; j++) if(g.inside(i, j)){
          const a = (g.xs[i+1] - g.xs[i]) * (g.zs[j+1] - g.zs[j]); if(a > best){ best = a; cx = r.x + (g.xs[i] + g.xs[i+1]) / 2; cy = r.y + (g.zs[j] + g.zs[j+1]) / 2; }
        }
      }
      // textes lisibles : au-delà d'un quart de tour, ils sont écrits dans l'autre sens
      const flip = Math.abs(r.angle || 0) > 90, textAngle = flip ? r.angle - Math.sign(r.angle) * 180 : r.angle;
      if(flip){ cx = 2 * (r.x + r.w/2) - cx; cy = 2 * (r.y + r.h/2) - cy; }
      const fontSize = (r.w < 75*U ? 8.2 : (r.w < 98*U ? 9 : 11)) * U;
      const dimmedClass = matchesFaction ? '' : 'dimmed';
      const selClass = isSel ? 'selected' : '';
      const dashAttr = pal.dashed ? 'stroke-dasharray="6 4"' : '';

      out += `<g class="room-group ${dimmedClass} ${selClass}" data-room="${r.id}">
        <g${rotAttr(r)}>${roomBoxSvg(r, pal, dashAttr)}
        ${drawInterior(r, floor)}</g><g${rotAttr({...r, angle: textAngle})}>
        ${r.sas ? `<text x="${cx}" y="${cy + 2.5*U}" text-anchor="middle" fill="${pal.stroke}" font-size="${6.5*U}" font-weight="700">SAS</text>` : `<rect x="${r.x+4*U}" y="${r.y+4*U}" width="${Math.min(50*U, r.w-8*U)}" height="${14*U}" rx="${3*U}" fill="rgba(0,0,0,0.55)"/>
        <text x="${r.x+8*U}" y="${r.y+13.5*U}" fill="${pal.stroke}" font-size="${(r.w<70*U?7.2:8.2)*U}" font-weight="700">${r.code}</text>
        ${r.w >= 70*U ? `<text x="${r.x+r.w-6*U}" y="${r.y+13.5*U}" text-anchor="end" fill="#e2e8f0" font-size="${7.8*U}" font-weight="700">${r.clr}</text>` : `<text x="${cx}" y="${r.y+r.h-5*U}" text-anchor="middle" fill="#e2e8f0" font-size="${7.2*U}" font-weight="700">${r.clr}</text>`}`}`;

      const startY = cy - ((lines.length-1)*6.5*U) + 3*U;
      lines.forEach((ln, idx)=>{
        out += `<text x="${cx}" y="${startY + idx*13*U}" text-anchor="middle" fill="${pal.text}" font-size="${fontSize}" font-weight="700" style="text-shadow:0 1px 3px rgba(0,0,0,0.85)">${ln}</text>`;
      });

      if(r.h >= 72*U && !r.sas){
        out += `<text x="${cx}" y="${r.y+r.h-7*U}" text-anchor="middle" fill="rgba(255,255,255,0.6)" font-size="${7.8*U}">${r.dim.split(' × ').slice(0,2).join('×')} st</text>`;
      }
      out += `</g></g>`;
    }
  }

  if(layers.rooms && layers.roomDoors){
    out += `<g class="layer-room-doors">`;
    const doors = roomDoorsOf(floor);
    for(const r of floor.rooms) for(const d of doors[r.id] || []){
      if(r.cat==='hook' && !layers.hooks) continue;
      const mk = typeof doorModelAt === 'function' ? doorModelAt(r, d) : null, M = mk ? DOOR_MODELS[mk] : null;
      const W = M ? M.w : ROOM_DOOR.WIDTH, T = Math.max(1.5, 5 * U), dt = ROOM_DOOR_TYPES[roomDoorType(r)];   // largeur réelle du modèle
      const vertical = d.side === 'est' || d.side === 'ouest';
      const rid = `rdoor:${floor.level}:${r.id}:${(doors[r.id] || []).indexOf(d)}`;
      // Petit seuil de sol entre le mur et le couloir quand ils ne se touchent pas
      out += `<g${rotAttr(r)}>`;
      if(d.gap > 0){
        const x = vertical ? Math.min(d.x, d.corr) : d.x - W/2, y = vertical ? d.y - W/2 : Math.min(d.y, d.corr);
        out += `<rect x="${x}" y="${y}" width="${vertical ? Math.abs(d.corr - d.x) : W}" height="${vertical ? W : Math.abs(d.corr - d.y)}" fill="#1f2729"/>`;
      }
      // battant de la couleur du type + trait central (fermeture), zone cliquable élargie
      out += `<g class="room-door-group ${selectedRoomId === rid ? 'selected' : ''}" data-rdoor="${rid}">
        <rect x="${vertical ? d.x - 7 : d.x - W/2 - 2}" y="${vertical ? d.y - W/2 - 2 : d.y - 7}" width="${vertical ? 14 : W + 4}" height="${vertical ? W + 4 : 14}" fill="transparent"/>
        ${doorGlyph(d.x, d.y, d.side, mk || 'POIGNEE', dt.color)}
      </g></g>`;
    }
    // sas : un airlock (ou le modèle choisi) sur chaque mur que traverse le couloir
    const segsAll = parseCorridorSegments(floor);
    for(const r of floor.rooms) if(r.sas){
      const M = DOOR_MODELS[DOOR_MODELS[r.porteModele] ? r.porteModele : 'AIRLOCK_S'], T = Math.max(1.5, 5 * U);
      for(const o of passageOpenings(r, segsAll)){
        const v = o.side === 'est' || o.side === 'ouest';
        out += `<g${rotAttr(r)}><title>Passage ouvert du sas ${r.code || r.id} (les portes sont sur les cloisons intérieures)</title>${doorGlyph(o.x, o.y, o.side, 'OUVERTURE', '#c084fc', false, o.w)}</g>`;
      }
    }
    // portes de liaison entre deux salles collées
    for(const l of typeof roomLinks === 'function' ? roomLinks(floor) : []) if(!l.err){
      const W = DOOR_MODELS[l.modele].w, T = Math.max(1.5, 5 * U), v = l.side === 'est' || l.side === 'ouest';
      out += `<g class="room-door-group room-link" data-rlink="rlink:${floor.level}:${l.a.id}:${l.i}"><title>Porte de liaison ${l.a.code || l.a.id} ↔ ${l.b.code || l.b.id} · ${DOOR_MODELS[l.modele].label}</title>
        ${doorGlyph(l.x, l.y, l.side, l.modele, '#c084fc', true)}</g>`;
    }
    out += `</g>`;
  }

  const sc = SCENARIOS[activeScenario];
  if(sc && sc.paths[String(floor.level)]){
    out += `<g class="layer-scenario">`;
    for(const p of sc.paths[String(floor.level)]){
      out += `<path d="${p.d}" fill="none" stroke="${p.color}" stroke-width="3.4" ${p.dash?'stroke-dasharray="7 5"':''} marker-end="url(#arr-sc-${floor.level})"/>`;
    }
    out += `</g>`;
  }

  if(layers.security){
    out += `<g class="layer-security">`;
    floor.doors.forEach((d, idx)=>{
      const dt = DOOR_TYPES[d.type || 'KEYCARD'] || DOOR_TYPES.KEYCARD;
      const doorId = `door:${floor.level}:${idx}`;
      const isSel = selectedRoomId === doorId;
      const rot = d.v ? 'rotate(90)' : '';
      const pos = d.pos || 'top';
      const bw = d.compact ? 34 : 40, bh = 15;
      let bx = -bw/2, by = -20;
      if(pos === 'bottom'){ bx = -bw/2; by = 6; }
      else if(pos === 'left'){ bx = -(bw + 10); by = -bh/2; }
      else if(pos === 'right'){ bx = 10; by = -bh/2; }

      let shape = '';
      if(dt.code === 'CHK'){
        shape = `<line x1="-9" y1="-2.6" x2="9" y2="-2.6" stroke="${dt.color}" stroke-width="2.2" stroke-linecap="round"/>
                 <line x1="-9" y1="2.6" x2="9" y2="2.6" stroke="${dt.color}" stroke-width="2.2" stroke-linecap="round"/>
                 <circle cx="0" cy="0" r="2.4" fill="${dt.color}" stroke="#090e14" stroke-width="0.8"/>`;
      } else if(dt.code === 'GATE'){
        shape = `<line x1="-11" y1="0" x2="11" y2="0" stroke="${dt.color}" stroke-width="4.5" stroke-linecap="butt"/>
                 <line x1="-11" y1="0" x2="11" y2="0" stroke="#fef3c7" stroke-width="1.3" stroke-dasharray="3 3"/>
                 <line x1="-11" y1="-4" x2="-11" y2="4" stroke="${dt.color}" stroke-width="1.6"/>
                 <line x1="11" y1="-4" x2="11" y2="4" stroke="${dt.color}" stroke-width="1.6"/>`;
      } else if(dt.code === 'AIRLOCK'){
        shape = `<line x1="-9" y1="-3" x2="9" y2="-3" stroke="${dt.color}" stroke-width="2.2" stroke-linecap="round"/>
                 <line x1="-9" y1="3" x2="9" y2="3" stroke="${dt.color}" stroke-width="2.2" stroke-linecap="round"/>
                 <path d="M-10 -4 V4 M10 -4 V4" stroke="#e9d5ff" stroke-width="1.2" fill="none"/>`;
      } else if(dt.code === 'BLAST'){
        shape = `<line x1="-10" y1="0" x2="10" y2="0" stroke="${dt.color}" stroke-width="5.6" stroke-linecap="butt"/>
                 <line x1="-10" y1="0" x2="10" y2="0" stroke="#090e14" stroke-width="1.4"/>
                 <line x1="-10" y1="-4.5" x2="-10" y2="4.5" stroke="#fecaca" stroke-width="1.6"/>
                 <line x1="10" y1="-4.5" x2="10" y2="4.5" stroke="#fecaca" stroke-width="1.6"/>`;
      } else if(dt.code === 'FRET'){
        shape = `<line x1="-12" y1="0" x2="12" y2="0" stroke="${dt.color}" stroke-width="4" stroke-linecap="butt"/>
                 <line x1="-12" y1="0" x2="12" y2="0" stroke="#ecfccb" stroke-width="1.2" stroke-dasharray="2.5 2.5"/>`;
      } else {
        shape = `<line x1="-9" y1="0" x2="9" y2="0" stroke="${dt.color}" stroke-width="3.2" stroke-linecap="round"/>
                 <rect x="4" y="-4.5" width="3" height="3" rx="0.6" fill="#e0f2fe" stroke="#090e14" stroke-width="0.6"/>`;
      }

      out += `<g class="door-group ${isSel?'selected':''}" data-door="${doorId}" transform="translate(${d.x},${d.y}) scale(${U})">
        <g transform="${rot}">${shape}</g>
        <rect class="door-badge" x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="3" fill="${dt.bg}" stroke="${isSel?'#ffffff':dt.color}" stroke-width="${isSel?1.8:1}"/>
        <text x="${bx+bw/2}" y="${by+5.8}" text-anchor="middle" fill="${dt.color}" font-size="${d.compact?4.8:5.2}" font-weight="700">${dt.short} · ${d.clr}</text>
        <text x="${bx+bw/2}" y="${by+12.6}" text-anchor="middle" fill="#f8fafc" font-size="${d.compact?6.6:7.1}" font-weight="800">${d.badge}</text>
      </g>`;
    });
    out += `</g>`;
  }

  if(layers.cores && !floor.hideCores){
    const ox = floor.coreOffset ? floor.coreOffset.x : 0;
    const oy = floor.coreOffset ? floor.coreOffset.y : 0;
    for(const c of CORES_DATA){
      const cx = c.x + ox, cy = c.y + oy;
      const isSel = selectedRoomId === c.id;
      const stroke = isSel ? '#ffffff' : '#2dd4bf';
      out += `<g class="core-group ${isSel?'selected':''}" data-core="${c.id}" transform="translate(${cx-(c.size||56)/2},${cy-(c.size||56)/2}) scale(${(c.size||56)/56})">
        <rect class="core-box" width="56" height="56" rx="6" fill="#0f3d38" stroke="${stroke}" stroke-width="${isSel?3:2}"/>
        <path d="M7 28 H22 M7 33 H22 M7 38 H22 M7 43 H22 M7 48 H22" stroke="#5eead4" stroke-width="1.5"/>
        ${c.code!=='D'
          ? `<rect x="30" y="27" width="19" height="21" rx="2" fill="#062825" stroke="#5eead4" stroke-width="1.2"/>
             <path d="M39.5 31 L36 36 H43 Z M39.5 44 L36 39 H43 Z" fill="#99f6e4"/>`
          : `<rect x="30" y="27" width="19" height="21" rx="2" fill="#2e1d08" stroke="#f59e0b" stroke-width="1.2"/>
             <text x="39.5" y="40" text-anchor="middle" fill="#fbbf24" font-size="7" font-weight="800">VENT</text>`
        }
        <text x="28" y="16" text-anchor="middle" fill="#ccfbf1" font-size="10.5" font-weight="800">NOYAU ${c.code}</text>
      </g>`;
    }
  }

  // caméras par-dessus tout le reste (salles, noyaux, portes)
  if(layers.tactical && floor.cameras){
    out += `<g class="layer-tactical layer-cameras">`;
    {
      for(const cam of floor.cameras){
        const r = 36*U, a1 = (cam.deg-16)*Math.PI/180, a2 = (cam.deg+16)*Math.PI/180;
        const x1 = cam.x + r*Math.cos(a1), y1 = cam.y + r*Math.sin(a1);
        const x2 = cam.x + r*Math.cos(a2), y2 = cam.y + r*Math.sin(a2);
        out += `<path d="M${cam.x} ${cam.y} L${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="rgba(56,189,248,0.14)" stroke="rgba(56,189,248,0.4)" stroke-width="0.8"/>`;
        out += `<circle cx="${cam.x}" cy="${cam.y}" r="${3.5*U}" fill="#38bdf8" stroke="#082f49" stroke-width="${U}"/>`;
      }
    }
    out += `</g>`;
  }

  out += `<g transform="translate(${18*U},${18*U}) scale(${U})">
    <rect width="208" height="22" rx="4" fill="rgba(9,14,20,0.85)" stroke="#2a3235"/>
    <text x="8" y="14.5" fill="#94a3b8" font-size="9.5" font-weight="700">N ↑ · GRILLE 16/64 STUDS · ${W}×${H}</text>
  </g></svg>`;
  return out;
}

// Chiffres de la page « Infos en plus », calculés depuis la carte (ils suivent l'éditeur et l'échelle)
function siteStats(){
  const LV = computeLevels(), num = n => Math.round(n).toLocaleString('fr-FR');
  const floors = [...FLOORS, MTF_FLOOR];
  const per = floors.map(f => {
    const rooms = f.rooms.filter(r => r.cat !== 'hook');
    const segs = parseCorridorSegments(f);
    const box = [];
    for(const r of rooms) box.push([r.x, r.y, r.x + r.w, r.y + r.h]);
    for(const s of segs) box.push([Math.min(s.x1, s.x2) - s.w / 2, Math.min(s.y1, s.y2) - s.w / 2, Math.max(s.x1, s.x2) + s.w / 2, Math.max(s.y1, s.y2) + s.w / 2]);
    if(!f.hideCores && f.level !== 'mtf'){
      const ox = f.coreOffset?.x || 0, oy = f.coreOffset?.y || 0;
      for(const c of CORES_DATA){ const h = (c.size || 56) / 2; box.push([c.x + ox - h, c.y + oy - h, c.x + ox + h, c.y + oy + h]); }
    }
    const x0 = Math.min(...box.map(b => b[0])), y0 = Math.min(...box.map(b => b[1]));
    const x1 = Math.max(...box.map(b => b[2])), y1 = Math.max(...box.map(b => b[3]));
    const walk = f.corridors.filter(c => c.kind !== 'road' && c.kind !== 'tunnel').map(c => c.w);
    const road = f.corridors.filter(c => c.kind === 'road').map(c => c.w);
    const range = a => !a.length ? '—' : Math.min(...a) === Math.max(...a) ? `${Math.min(...a)}` : `${Math.min(...a)}–${Math.max(...a)}`;
    return {f, lv: LV[String(f.level)], zones: f.rooms.length, w: Math.round(x1 - x0), h: Math.round(y1 - y0),
            walk: range(walk), road: road.length ? range(road) : null, walkMin: walk.length ? Math.min(...walk) : 0};
  });
  const core = id => CORES_DATA.find(c => c.code === id);
  const S = CORES_DATA[0]?.size || 56;
  const allWalk = floors.flatMap(f => f.corridors.filter(c => c.kind !== 'road' && c.kind !== 'tunnel').map(c => c.w));
  const allRoad = floors.flatMap(f => f.corridors.filter(c => c.kind === 'road').map(c => c.w));
  const room = code => { for(const f of floors){ const r = f.rooms.find(q => q.code === code || q.id === code); if(r) return {r, f}; } return null; };
  return {per, LV, num, S, AB: Math.abs(core('B').x - core('A').x), CD: Math.abs(core('D').y - core('C').y),
          walkMin: Math.min(...allWalk), walkMax: Math.max(...allWalk), roadMin: allRoad.length ? Math.min(...allRoad) : 0, roadMax: allRoad.length ? Math.max(...allRoad) : 0, room};
}

function renderVerticalGuide(){
  const T = siteStats(), {per, num, S} = T;
  const P = lvl => per.find(p => String(p.f.level) === String(lvl));
  const levelBox = (lvl, y, h, fill, stroke, tc, title, sub) => { const p = P(lvl); return `
        <rect x="40" y="${y}" width="1020" height="${h}" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>
        <text x="56" y="${y + 23}" fill="${tc}" font-size="12" font-weight="800">${title} (${p.w}×${p.h} st · sol Y = ${p.lv.floor} · ${p.lv.clear} st sous dalle)</text>
        <text x="56" y="${y + 43}" fill="#94a3b8" font-size="11">${sub}</text>`; };
  const key = (code, label, people) => {
    const q = T.room(code); if(!q) return '';
    const {r} = q, a = r.w * r.h;
    return `<div class="metric-row"><span>${label} (<code>${r.code || r.id}</code>${people ? ', ' + people + ' joueurs' : ''})</span><strong>${r.w} × ${r.h} st (${num(a)} st²${people ? ' · ~' + num(a / +String(people).split('–').pop()) + ' st²/joueur' : ''})</strong></div>`;
  };
  const stair = Math.round(S * 0.36), cabW = Math.round(S * 0.25), cabD = Math.round(S * 0.3);
  return `
  <div class="floor-card">
    <div class="floor-head">
      <h2>COUPE VERTICALE · ${per.filter(p => p.f.level !== 'mtf').map(p => `${p.f.level === 0 ? 'SURFACE' : 'NIV. ' + String(p.f.level).replace('-', '−')} (${p.w}×${p.h})`).join(' · ')} & ALIGNEMENT NOYAUX</h2>
      <span>Mêmes écarts entre noyaux (A↔B ${T.AB} · C↔D ${T.CD}) sur les 4 étages · dalles de ${SLAB} st</span>
    </div>
    <div class="svg-wrap">
      <svg class="blueprint" viewBox="0 0 1100 470" xmlns="http://www.w3.org/2000/svg">
        <rect width="1100" height="470" fill="#0b0f10"/>
        ${levelBox(0, 35, 78, '#13202e', '#38bdf8', '#7dd3fc', 'NIVEAU 0 · SURFACE FORTIFIÉE', 'Barrage · Gate A/B · 4 Miradors · Garnison+Armurerie+Médical · Aire Convois · Double Héliport · Bunker Évac · Hooks IC/MS')}
        ${levelBox(-1, 138, 86, '#15221d', '#52b788', '#6ee7b7', 'NIVEAU −1 · PERSONNEL, ADMIN, SUPPORT & CDC', '0 SCP libre ! Admin & O5 · Sécurité SD+MTF · Médical 3 salles · Grand Atrium & Labos · Logistique · Ingé · Grand CDC')}
        ${levelBox(-2, 246, 86, '#423315', '#fb923c', '#fed7aa', 'NIVEAU −2 · CONFINEMENT LÉGER & MOYEN', '6 Chambres Sûres (L-01..06) + 6 Chambres Moyennes/Euclides (M-01..06 dont 173, 035, 3008) + 2 Salles Tests + Réception CD')}
        ${levelBox(-3, 354, 86, '#23161b', '#f87171', '#fca5a5', 'NIVEAU −3 · CONFINEMENT LOURD & CŒUR PROFOND', '10 Chambres Keter dédiées (H-01..10 : 096, 049, 106, 682, 079, 939…) · Bastion MTF · Arène Cross-Test · Réacteur · Égouts [IC] · Ogive L5')}

        ${[
          {x:260, name:'NOYAU A (Principal)', sub:'Escalier + 2 Asc.', c:'#2dd4bf'},
          {x:470, name:'NOYAU C (Sécurité)', sub:'Escalier + Asc. MTF', c:'#60a5fa'},
          {x:680, name:'NOYAU D (Secours/Vent)', sub:'Escalier + Conduits', c:'#f59e0b'},
          {x:880, name:'NOYAU B (Fret/Logistique)', sub:'Escalier + Monte-charge', c:'#a3e635'},
        ].map(s=>`
          <rect x="${s.x-48}" y="25" width="96" height="425" rx="6" fill="rgba(9,14,20,0.85)" stroke="${s.c}" stroke-width="2" stroke-dasharray="${s.name.includes('D')?'6 3':'none'}"/>
          <text x="${s.x}" y="82" text-anchor="middle" fill="${s.c}" font-size="10" font-weight="800">${s.name}</text>
          <text x="${s.x}" y="97" text-anchor="middle" fill="#cbd5e1" font-size="9">${s.sub}</text>
          ${[[-1, 205], [-2, 313], [-3, 421]].map(([l, y]) => `<text x="${s.x}" y="${y}" text-anchor="middle" fill="${s.c}" font-size="10" font-weight="700">Niv. −${-l} · Y ${P(l).lv.floor}</text>`).join('')}
        `).join('')}
      </svg>
    </div>
  </div>

  <div class="guide-grid">
    <div class="floor-card">
      <div class="floor-head"><h2>Cotes & Standards Roblox Studio (50 Joueurs)</h2><span>Calculés depuis la carte</span></div>
      <div class="metric-row"><span>Couloirs à pied</span><strong>${T.walkMin} – ${T.walkMax} studs large</strong></div>
      ${T.roadMax ? `<div class="metric-row"><span>Routes &amp; convois</span><strong>${T.roadMin} – ${T.roadMax} studs large</strong></div>` : ''}
      <div class="metric-row"><span>Hauteur sous dalle (0 / −1 / −2 / −3)</span><strong>${per.filter(p => p.f.level !== 'mtf').map(p => p.lv.clear).join(' / ')} studs</strong></div>
      <div class="metric-row"><span>Épaisseur des murs</span><strong>2 – 3 studs</strong></div>
      <div class="metric-row"><span>Portes des salles</span><strong>6 – 8 × 9 – 10 studs</strong></div>
      <div class="metric-row"><span>Conduits d’aération (Vents)</span><strong>4 × 4,5 – 5 × 5 studs (accroupi / crouch)</strong></div>
    </div>

    <div class="floor-card">
      <div class="floor-head"><h2>Capacité 50 Joueurs (Répartition idéale)</h2><span>${P(0) ? FLOORS.reduce((n, f) => n + f.rooms.length, 0) : 0} zones (Complexe Principal) + ${MTF_FLOOR.rooms.length} zones sur la page Complexe MTF &amp; O5</span></div>
      <ul class="detail-list">
        <li><strong>15–20 Classe-D (−1) :</strong> Grande Cour / Espace de Vie CD + Bloc Cellules + Mitard compact + descente dédiée via Noyau D vers −2.</li>
        <li><strong>8–10 Scientifiques (−1 / −2 / −3) :</strong> Labos sûrs (−1), 2 Salles Tests + 12 chambres Sûr/Euclide (−2), 10 Keters + Arène (−3).</li>
        <li><strong>10–12 Sécurité / MTF / Alpha-1 :</strong> Sécurité SD à l’intérieur (0 / −1 / −2) + Base dédiée MTF & Commandement O5 à l’extérieur (FOB Est) + Bastion avancé <code>TAC-3</code> (−3).</li>
        <li><strong>8–10 Logistique / Conciergerie / Ingé / Médical :</strong> Bases principales en −1 (loin des SCPs), Conciergerie rattachée Logistique/Entretien, soutiens avancés en −2 et Cœur Réacteur/Égouts en −3.</li>
      </ul>
    </div>
  </div>

  <div class="floor-card" style="margin-top:14px">
    <div class="floor-head"><h2>Modèles de Portes Construits (Roblox Studio)</h2><span>Choisis-les dans l’éditeur : salle (portes de la carte), porte ou checkpoint, porte intérieure</span></div>
    <div class="guide-grid">
      ${Object.values(DOOR_MODELS).map(m => `
        <div class="metric-row" style="flex-direction:column;gap:3px;align-items:flex-start">
          <div><strong>${m.label}</strong> · ${m.w} × ${m.h} studs (L × H)${m.pw ? ` · passage ${m.pw} × ${m.ph}` : ''} · ${m.pw || m.w >= 8 ? Math.max(1, Math.floor((m.pw || m.w) / 4)) : 1} rig${(m.pw || m.w) >= 8 ? 's' : ''} de front</div>
          <span style="font-size:12px;color:#d3d8d9">${m.note}</span>
        </div>`).join('')}
    </div>
  </div>

  <div class="floor-card" style="margin-top:14px">
    <div class="floor-head"><h2>Types de Portes &amp; Checkpoints (Standards Roblox Studio)</h2><span>Clique sur n’importe quelle porte sur un plan pour voir ses cotes et mécaniques</span></div>
    <div class="guide-grid">
      ${Object.values(DOOR_TYPES).map(dt=>`
        <div class="metric-row" style="flex-direction:column;gap:3px;align-items:flex-start">
          <div><span class="pill" style="background:${dt.bg};color:${dt.color};border-color:${dt.color};margin-right:6px">${dt.short}</span><strong>${dt.label}</strong></div>
          <span style="font-size:12px;color:#d3d8d9">${dt.dim} — ${dt.spec}</span>
        </div>
      `).join('')}
    </div>
  </div>`;
}

function renderStudioSpecs(){
  const T = siteStats(), {per, num, S} = T;
  const P = lvl => per.find(p => String(p.f.level) === String(lvl));
  const RIG_W = 4, rigs = w => Math.max(1, Math.floor(w / RIG_W));
  const key = (code, label, people) => {
    const q = T.room(code); if(!q) return '';
    const {r} = q, a = r.w * r.h;
    return `<div class="metric-row"><span>${label} (<code>${r.code || r.id}</code>${people ? ', ' + people + ' joueurs' : ''})</span><strong>${r.w} × ${r.h} st (${num(a)} st²${people ? ' · ~' + num(a / +String(people).split('–').pop()) + ' st²/joueur' : ''})</strong></div>`;
  };
  const stair = Math.round(S * 0.36), cabW = Math.round(S * 0.25), cabD = Math.round(S * 0.3);
  return `
  <div class="floor-card">
    <div class="floor-head">
      <h2>AUDIT DIMENSIONS ROBLOX STUDIO · RIG 4 × 5.187 × 1 STUDS &amp; SERVEUR 50 JOUEURS</h2>
      <span>Chiffres calculés depuis la carte : ils suivent l’éditeur (salles, étages, couloirs)</span>
    </div>
    <p style="margin:4px 0 0;font-size:13px;color:#d3d8d9">
      Base de calcul (valable pour le <strong>Complexe Principal</strong> et le <strong>Complexe MTF &amp; O5</strong>) : un Rig Roblox standard mesure <strong>4 studs de large × 5.187 studs de haut × 1 stud de profondeur</strong>. Toutes les cotes ci-dessous sont des <strong>dimensions utiles intérieures</strong>. La hauteur de chaque niveau vient de sa salle la plus haute (étages compris) : ajouter un étage à une salle abaisse les niveaux du dessous.
    </p>
  </div>

  <div class="guide-grid">
    <div class="floor-card">
      <div class="floor-head"><h2>Gabarit Rig (4 × 5.187 × 1) &amp; Couloirs</h2><span>Largeurs utiles hors épaisseur de murs</span></div>
      <div class="metric-row"><span>Rig Roblox de base (L × H × P)</span><strong>4 × 5.187 × 1 studs</strong></div>
      <div class="metric-row"><span>Hauteur sous dalle des niveaux</span><strong>${per.filter(p => p.f.level !== 'mtf').map(p => p.lv.clear).join(' / ')} studs (0 / −1 / −2 / −3)</strong></div>
      <div class="metric-row"><span>Couloirs à pied (${T.walkMin} – ${T.walkMax} st)</span><strong>${rigs(T.walkMin)} – ${rigs(T.walkMax)} rigs de front</strong></div>
      ${T.roadMax ? `<div class="metric-row"><span>Routes &amp; voie convois (${T.roadMin} – ${T.roadMax} st)</span><strong>${T.roadMin >= 20 ? '2 véhicules se croisent' : '1 véhicule à la fois'} (8–10 st/véhicule)</strong></div>` : ''}
      <div class="metric-row"><span>Portes des salles</span><strong>6 – 8 × 9 – 10 studs (6 st : 1 rig à la fois · 8 st : 2 rigs de front)</strong></div>
      <div class="metric-row"><span>Conduits d’aération (Vents)</span><strong>4 × 4,5 – 5 × 5 st (script crouch obligatoire)</strong></div>
    </div>

    <div class="floor-card">
      <div class="floor-head"><h2>Capacité des Zones Clés (50 Joueurs)</h2><span>Surfaces utiles &amp; densité</span></div>
      ${key('CDC-VIE', 'Espace de Vie &amp; Cour CD', '15–20')}
      ${key('CDC-1', 'Bloc Cellules', '15–20')}
      ${key('EVAC', 'Bunker Évacuation', '50')}
      ${key('ACC-1', 'Grand Hall Accueil')}
      ${key('VIE-1', 'Grand Atrium &amp; Cafétéria', '30')}
      ${key('TST-2A', 'Salle de Tests')}
      ${key('TST-3', 'Arène de Tests')}
      ${key('MTF-CAS', 'Caserne MTF FOB')}
      ${key('MIR-NO', 'Mirador', '1–3')}
    </div>
  </div>

  <div class="guide-grid">
    <div class="floor-card">
      <div class="floor-head"><h2>Règles de Build Roblox Studio (À respecter)</h2><span>Éviter collisions caméra &amp; goulots</span></div>
      <ul class="detail-list">
        <li><strong>Murs (2–3 studs) à l’extérieur :</strong> pose les murs à l’extérieur des largeurs de couloirs (<code>${T.walkMin}–${T.walkMax}</code> st libres) et des ouvertures de portes pour ne pas rétrécir les passages.</li>
        <li><strong>Vents en crouch (<code>4 × 4,5</code> à <code>5 × 5</code> st) :</strong> comme un rig debout mesure <code>5.187</code> st, les vents bloquent naturellement la marche debout et imposent un script accroupi réduisant la hitbox sous <code>4</code> st (avec angles propres pour éviter le blocage caméra).</li>
        <li><strong>Noyaux Verticaux (<code>${S} × ${S}</code> st) :</strong> garde des cloisons fines pour laisser ~<code>${stair}</code> st libres sur l’escalier et ~<code>${cabW} × ${cabD}</code> st utiles par cabine d’ascenseur (surtout sur <code>NOYAU A</code>).</li>
        ${T.roadMax ? `<li><strong>Virages convois Surface (<code>${T.roadMin}–${T.roadMax}</code> st) :</strong> prévois des angles chanfreinés ou arrondis pour les châssis longs de camions/blindés.</li>` : ''}
      </ul>
    </div>

    <div class="floor-card">
      <div class="floor-head"><h2>Synthèse Dimensions par Étage</h2><span>Emprise construite (salles, couloirs, noyaux) · noyaux A↔B ${T.AB} st · C↔D ${T.CD} st</span></div>
      ${per.map(p => `<div class="metric-row"><span>${p.f.level === 'mtf' ? 'Complexe Externe MTF &amp; O5 (FOB)' : p.lv.label}</span><strong>${p.w} × ${p.h} st · ${p.zones} zones · couloirs ${p.walk} st${p.road ? ' · routes ' + p.road + ' st' : ''} · sol Y = ${p.lv.floor}</strong></div>`).join('')}
    </div>
  </div>
  ${renderColorTable()}
  ${renderBriefLibrary()}`;
}

// Tableau des couleurs et ambiances attendues par secteur (source : CAT_STYLE de room-brief.js)
function renderColorTable(){
  const rows = Object.entries(CAT_STYLE).filter(([k]) => k !== 'hook').map(([k, st]) => `
    <tr>
      <td><span class="swatch" style="background:${st.hex}"></span></td>
      <td><strong>${escapeHtml(CAT_LABEL[k] || k)}</strong></td>
      <td>${escapeHtml(st.color)}<br><code>${st.hex}</code></td>
      <td>${escapeHtml(st.walls)}</td>
      <td>${escapeHtml(st.floor)}</td>
      <td>${escapeHtml(st.ceiling)}</td>
      <td>${escapeHtml(st.light)}</td>
    </tr>`).join('');
  const cores = [['A','Principal','vert sapin','#52B788'],['B','Logistique','vert olive','#A3E635'],['C','Sécurité','bleu','#60A5FA'],['D','Secours & Conduits','turquoise','#2DD4BF']]
    .map(([c, n, col, hex]) => `<span class="core-chip"><span class="swatch" style="background:${hex}"></span>Noyau ${c} · ${n} : ${col} <code>${hex}</code></span>`).join('');
  return `
  <div class="floor-card color-table-card">
    <div class="floor-head"><h2>Couleurs &amp; Ambiances par Secteur</h2><span>La couleur du secteur est celle du plan : bandeau mural, contour des portes et signalétique</span></div>
    <div class="color-table-wrap"><table class="color-table">
      <thead><tr><th></th><th>Secteur</th><th>Couleur</th><th>Murs</th><th>Sol</th><th>Plafond</th><th>Éclairage</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    <div class="core-chips">${cores}</div>
  </div>`;
}

// Bibliothèque des fiches de construction (toutes les salles + noyaux), filtrable
function renderBriefLibrary(){
  const item = (key, title, meta, color, text) => `
    <details class="brief-item" data-brief-key="${escapeHtml(key.toLowerCase())}">
      <summary><span class="brief-dot" style="background:${color}"></span><strong>${escapeHtml(title)}</strong><span class="brief-meta">${escapeHtml(meta)}</span></summary>
      <div class="brief-box">
        <div class="brief-head"><h4>Fiche de construction</h4><button type="button" class="brief-copy">Copier</button></div>
        <pre class="brief-text">${escapeHtml(text)}</pre>
      </div>
    </details>`;
  const groups = [...FLOORS, MTF_FLOOR].map(fl => {
    const name = fl.level === 'mtf' ? 'Complexe MTF & O5' : (fl.level === 0 ? 'Niveau 0 · Surface' : 'Niveau ' + fl.level);
    const rooms = fl.rooms.map(r => item(`${r.id} ${r.code} ${r.name} ${name}`, `${r.code || r.id} — ${r.name.replace(/\n/g, ' ')}`,
      `${CAT_LABEL[r.cat] || r.cat} · ${r.clr || 'libre'} · ${r.w}×${r.h} st`, (PALETTE[r.cat] || PALETTE.tech).stroke, roomBriefOf(fl, r))).join('');
    return `<div class="brief-group" data-brief-group><h3>${name} <span>${fl.rooms.length} salles</span></h3>${rooms}</div>`;
  });
  const cores = CORES_DATA.map(c => item(`${c.id} noyau ${c.code} ${c.label}`, c.label, `Cage ${c.size||56}×${c.size||56} st · tous niveaux`, '#2dd4bf',
    buildCoreBrief(c, FLOORS, parseCorridorSegments))).join('');
  return `
  <div class="floor-card brief-library">
    <div class="floor-head"><h2>Fiches de Construction (salles &amp; noyaux)</h2><span>Rôle, pièces intérieures, style &amp; couleurs du secteur, dimensions, ouvertures · sans mobilier</span></div>
    <div class="brief-tools">
      <input type="search" id="brief-filter" placeholder="Filtrer : code, nom, niveau, catégorie…" autocomplete="off">
      <button type="button" class="brief-copy-all">Tout copier</button>
      <button type="button" class="brief-dl" title="Toutes les fiches à jour, nouvelles salles comprises, dans un fichier à donner à l’IA">Télécharger (.md)</button>
    </div>
    <div class="brief-group" data-brief-group><h3>Noyaux verticaux <span>4 noyaux</span></h3>${cores}</div>
    ${groups.join('')}
  </div>`;
}
document.addEventListener('input', e => {
  if(e.target.id !== 'brief-filter') return;
  const q = e.target.value.trim().toLowerCase();
  document.querySelectorAll('.brief-item').forEach(el => { el.hidden = q && !el.dataset.briefKey.includes(q); });
  document.querySelectorAll('[data-brief-group]').forEach(g => { g.hidden = !g.querySelector('.brief-item:not([hidden])'); });
});
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('.brief-copy-all');
  if(!b) return;
  const txt = [...document.querySelectorAll('.brief-item:not([hidden]) .brief-text')].map(p => p.textContent).join('\n\n────────\n\n');
  navigator.clipboard?.writeText(txt).then(() => { b.textContent = 'Copié ✓'; setTimeout(() => b.textContent = 'Tout copier', 1500); });
});
// Téléchargement : recalculé depuis la carte telle qu'elle est maintenant (modifications de l'éditeur comprises)
document.addEventListener('click', e => {
  if(!e.target.closest?.('.brief-dl')) return;
  const out = ['# Fiches de construction — Site Foxtrot', '', `Générées le ${new Date().toLocaleString('fr-FR')} depuis la carte.`, ''];
  for(const fl of [...FLOORS, MTF_FLOOR]){
    out.push(`## ${fl.level === 'mtf' ? 'Complexe MTF' : 'Niveau ' + fl.level}`, '');
    for(const r of fl.rooms) out.push('```text', roomBriefOf(fl, r), '```', '');
  }
  out.push('## Noyaux verticaux', '');
  for(const c of CORES_DATA) out.push('```text', buildCoreBrief(c, FLOORS, parseCorridorSegments), '```', '');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([out.join('\n')], {type: 'text/markdown'}));
  a.download = 'fiches-construction.md'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});

function renderMtfGuide(){
  return `
  <div class="guide-grid">
    <div class="floor-card">
      <div class="floor-head"><h2>Chaîne de Déploiement &amp; Lore (FOB → Site Foxtrot)</h2><span>15–20 sec en véhicule blindé</span></div>
      <div class="metric-row"><span>1. Alerte sur Site Foxtrot</span><strong>MTF-RAD / O5-SYS (Écrans Portcam)</strong></div>
      <div class="metric-row"><span>2. Briefing &amp; Équipement</span><strong>MTF-CAS → MTF-ARM2 → MTF-CMD</strong></div>
      <div class="metric-row"><span>3. Sortie Convoi / Hélico</span><strong>MTF-GAR / HELI-MTF → Gate B (150 st)</strong></div>
      <div class="metric-row"><span>4. Entrée &amp; Descente Keter</span><strong>Gate B → Noyau B / C → TAC-3 (−3)</strong></div>
      <div class="metric-row"><span>5. Visite VIP Conseil O5</span><strong>HELI-VIP + Alpha-1 → Gate B → ADM-DIR (−1)</strong></div>
    </div>

    <div class="floor-card">
      <div class="floor-head"><h2>Répartition des Rôles (MTF vs SD vs O5)</h2><span>Complémentarité RP &amp; Combat</span></div>
      <ul class="detail-list">
        <li><strong>Sécurité (SD — Complexe Principal) :</strong> Gère les Classe-D (CDC), escortes de tests (−2), fouilles et garde permanente de la Surface (<code>CMD-0</code> / <code>Gate A</code>).</li>
        <li><strong>MTF (FOB Extérieur) :</strong> Entraînement CQB (<code>MTF-CQB</code>), contrôle convois Est et intervention lourde lors des Code Rouge, brèches Keter (−3) et raids.</li>
        <li><strong>Alpha-1 &amp; Conseil O5 (Aile L5 isolée) :</strong> Supervisent tout le complexe à distance sans subir les émeutes CD, et descendent sous escorte lourde pour les inspections.</li>
        <li><strong>Autonomie énergétique :</strong> <code>FOB-GEN</code> reste alimenté même si le Réacteur central <code>REAC-3</code> subit un Blackout.</li>
      </ul>
    </div>
  </div>`;
}

function applyZoom(lvl){
  const svg = document.getElementById(`svg-${lvl}`);
  const st = zoomState[lvl];
  if(!svg || !st) return;
  clampPan(lvl);
  svg.style.transform = `translate(${st.x}px, ${st.y}px) scale(${st.s})`;
  svg.closest('.svg-wrap')?.classList.toggle('zoomed', st.s > 1);
}

const ZOOM_MIN = 1, ZOOM_MAX = 3.5;

function getWrap(lvl){ return document.querySelector(`.svg-wrap[data-wrap="${lvl}"]`); }

// Empêche le plan de sortir du cadre : le contenu couvre toujours la zone visible.
function clampPan(lvl){
  const st = zoomState[lvl], wrap = getWrap(lvl);
  if(!wrap) return;
  const W = wrap.clientWidth, H = wrap.clientHeight;
  st.x = Math.min(0, Math.max(W - W * st.s, st.x));
  st.y = Math.min(0, Math.max(H - H * st.s, st.y));
}

// Zoome en gardant fixe le point (px, py), en pixels dans le cadre du plan.
function zoomAt(lvl, newScale, px, py){
  const st = zoomState[lvl];
  const s = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, newScale));
  st.x = px - (px - st.x) * (s / st.s);
  st.y = py - (py - st.y) * (s / st.s);
  st.s = s;
  applyZoom(lvl);
}

function zoomAtCenter(lvl, newScale){
  const wrap = getWrap(lvl);
  if(wrap) zoomAt(lvl, newScale, wrap.clientWidth / 2, wrap.clientHeight / 2);
}

function renderScenarioPanel(){
  const el = document.getElementById('scenario-panel');
  if(!el) return;
  const sc = SCENARIOS[activeScenario];
  if(!sc){ el.innerHTML = ''; return; }
  el.innerHTML = `
    <div class="card scenario-banner">
      <h3>${sc.title}</h3>
      <p style="margin:0 0 10px;font-size:12.5px;color:#d3d8d9">${sc.summary}</p>
      ${sc.steps.map((s,i)=>`<div class="step-item"><span class="step-num">${i+1}</span><span>${s}</span></div>`).join('')}
    </div>`;
}

// Pointer Events : souris, stylet et tactile avec le même code
// (déplacement à 1 doigt / clic-glisser, pincement à 2 doigts).
const pointers = new Map();
let gesture = null;
let suppressClick = false;

function wrapPoint(wrap, clientX, clientY){
  const r = wrap.getBoundingClientRect();
  return {x: clientX - r.left, y: clientY - r.top};
}

function startGesture(wrap, e){
  const lvl = wrap.dataset.wrap, st = zoomState[lvl];
  pointers.set(e.pointerId, {x: e.clientX, y: e.clientY});
  if(pointers.size === 1){
    suppressClick = false;
    gesture = {lvl, wrap, moved: false, startX: e.clientX, startY: e.clientY, origX: st.x, origY: st.y};
  } else if(pointers.size === 2 && gesture){
    const [a, b] = [...pointers.values()];
    gesture.pinchDist = Math.hypot(a.x - b.x, a.y - b.y) || 1;
    gesture.pinchScale = st.s;
    gesture.moved = true;
  }
}

function moveGesture(e){
  if(!gesture || !pointers.has(e.pointerId)) return;
  pointers.set(e.pointerId, {x: e.clientX, y: e.clientY});
  const {lvl, wrap} = gesture, st = zoomState[lvl];
  if(pointers.size >= 2 && gesture.pinchDist){
    const [a, b] = [...pointers.values()];
    const mid = wrapPoint(wrap, (a.x + b.x) / 2, (a.y + b.y) / 2);
    zoomAt(lvl, gesture.pinchScale * Math.hypot(a.x - b.x, a.y - b.y) / gesture.pinchDist, mid.x, mid.y);
    return;
  }
  const dx = e.clientX - gesture.startX, dy = e.clientY - gesture.startY;
  if(!gesture.moved && Math.hypot(dx, dy) < 5) return;   // un simple clic ne déplace pas le plan
  gesture.moved = true;
  if(st.s <= 1) return;
  st.x = gesture.origX + dx;
  st.y = gesture.origY + dy;
  applyZoom(lvl);
}

function endGesture(e){
  if(!pointers.delete(e.pointerId)) return;
  if(gesture?.moved){
    // Un glisser ne doit pas sélectionner la salle dessous : on ignore le clic qui suit
    // immédiatement le relâchement, puis on réarme (sinon le prochain vrai clic serait avalé).
    suppressClick = true;
    setTimeout(()=>{ suppressClick = false; }, 0);
  }
  if(pointers.size === 0){ gesture = null; return; }
  // Il reste un doigt après un pincement : on repart en déplacement depuis sa position.
  const [p] = [...pointers.values()], st = zoomState[gesture.lvl];
  Object.assign(gesture, {startX: p.x, startY: p.y, origX: st.x, origY: st.y, pinchDist: null});
}

window.addEventListener('pointermove', moveGesture);
window.addEventListener('pointerup', endGesture);
window.addEventListener('pointercancel', endGesture);

// Tous les événements du plan passent par un seul écouteur sur #canvas-area,
// branché une fois : plus besoin de rebrancher des dizaines d'écouteurs à chaque rendu.
function bindCanvasEvents(area){
  area.addEventListener('click', e=>{
    if(suppressClick){ suppressClick = false; return; }
    const t = e.target;
    const zoomBtn = t.closest('.zoom-btn[data-zoom]');
    if(zoomBtn){
      const lvl = zoomBtn.dataset.lvl, act = zoomBtn.dataset.zoom, st = zoomState[lvl];
      if(act === 'in') zoomAtCenter(lvl, st.s + 0.35);
      else if(act === 'out') zoomAtCenter(lvl, st.s - 0.35);
      else { st.s = 1; st.x = 0; st.y = 0; applyZoom(lvl); }
      return;
    }
    const fsBtn = t.closest('.fs-btn');
    if(fsBtn) return toggleFullscreen(fsBtn.dataset.fs);
    const fsFloorBtn = t.closest('.fs-floor-btn');
    if(fsFloorBtn) return switchFullscreenFloor(fsFloorBtn.dataset.fsLvl);
    if(t.closest('#fs-insp-close')){
      fsInspectorOpen = false;
      document.querySelector('.fs-inspector')?.remove();
      return;
    }
    if(t.closest('.brief-copy')) return;
    const rdoor = t.closest('.room-door-group');
    if(rdoor) return selectItem(rdoor.dataset.rdoor, 'rdoor');
    const room = t.closest('.room-group');
    if(room) return selectItem(room.dataset.room, 'room');
    const core = t.closest('.core-group');
    if(core) return selectItem(core.dataset.core, 'core');
    const door = t.closest('.door-group');
    if(door) return selectItem(door.dataset.door, 'door');
  });

  area.addEventListener('pointerdown', e=>{
    const wrap = e.target.closest('.svg-wrap');
    if(!wrap || (e.pointerType === 'mouse' && e.button !== 0)) return;
    startGesture(wrap, e);
  });

  // Ctrl/Cmd + molette (ou pincement du pavé tactile) : zoom centré sous le curseur.
  area.addEventListener('wheel', e=>{
    const wrap = e.target.closest('.svg-wrap');
    if(!wrap || (!e.ctrlKey && !e.metaKey)) return;
    e.preventDefault();
    const lvl = wrap.dataset.wrap, p = wrapPoint(wrap, e.clientX, e.clientY);
    zoomAt(lvl, zoomState[lvl].s * Math.exp(-e.deltaY * 0.0025), p.x, p.y);
  }, {passive:false});

  // Double-clic / double-tap sur le plan : retour à 100 %.
  area.addEventListener('dblclick', e=>{
    const wrap = e.target.closest('.svg-wrap');
    if(!wrap) return;
    const st = zoomState[wrap.dataset.wrap];
    st.s = 1; st.x = 0; st.y = 0;
    applyZoom(wrap.dataset.wrap);
  });
}

// Met à jour la sélection sans reconstruire les plans.
function refreshSelection(){
  const area = document.getElementById('canvas-area');
  document.body.classList.toggle('has-sel', !!selectedRoomId);
  keepSelectionInView();
  area.querySelectorAll('.selected').forEach(el => el.classList.remove('selected'));
  if(selectedRoomId){
    const esc = CSS.escape(selectedRoomId);
    area.querySelectorAll(`[data-room="${esc}"],[data-core="${esc}"],[data-door="${esc}"],[data-rdoor="${esc}"]`)
      .forEach(el => el.classList.add('selected'));
  }
  const card = area.querySelector('.floor-card.is-fullscreen');
  if(!card) return;
  card.querySelector('.fs-inspector')?.remove();
  const inspEl = document.getElementById('inspector');
  if(fsInspectorOpen && inspEl){
    card.insertAdjacentHTML('beforeend',
      `<div class="fs-inspector"><button class="fs-insp-close" id="fs-insp-close" title="Fermer">✕</button>${inspEl.innerHTML}</div>`);
  }
}

function toggleFullscreen(lvl){
  const key = String(lvl);
  if(fullscreenLevel === key){
    fullscreenLevel = null;
    fsInspectorOpen = false;
  } else {
    fullscreenLevel = key;
    fsInspectorOpen = false;
  }
  renderAll();
}

function switchFullscreenFloor(lvl){
  const key = String(lvl);
  fullscreenLevel = key;
  fsInspectorOpen = false;
  if(activeView !== 'all'){
    activeView = key;
    document.querySelectorAll('#view-tabs .tab-btn').forEach(b=>{
      b.classList.toggle('active', b.dataset.view === key);
    });
  }
  renderAll();
}

window.addEventListener('keydown', e=>{
  if(e.key === 'Escape' && fullscreenLevel !== null){
    fullscreenLevel = null;
    fsInspectorOpen = false;
    renderAll();
  }
});

// Téléphone : la fiche prend le bas de l'écran, on garde la sélection visible au-dessus.
let shownId = null;
function keepSelectionInView(){
  if(selectedRoomId === shownId) return;
  shownId = selectedRoomId;
  if(!selectedRoomId || !window.matchMedia?.('(max-width:760px)').matches) return;
  setTimeout(() => {
    const id = CSS.escape(selectedRoomId || ''), area = document.getElementById('canvas-area');
    const el = area.querySelector(`[data-room="${id}"],[data-core="${id}"],[data-door="${id}"],[data-rdoor="${id}"],[data-ed-cam="${id}"],[data-ed-corr="${id}"]`);
    const wrap = el?.closest('.svg-wrap'); if(!wrap) return;
    const lvl = wrap.dataset.wrap, st = zoomState[lvl];
    const pan = () => {                         // ramène le centre de l'élément dans le cadre du plan
      const r = el.getBoundingClientRect(), w = wrap.getBoundingClientRect(), cx = r.x + r.width / 2, cy = r.y + r.height / 2;
      if(cx < w.left + 30 || cx > w.right - 30) st.x += w.left + w.width / 2 - cx;
      if(cy < w.top + 30 || cy > w.bottom - 30) st.y += w.top + w.height / 2 - cy;
      applyZoom(lvl);
    };
    pan();
    if(document.body.classList.contains('ed-on') || fullscreenLevel !== null) return;
    const r = el.getBoundingClientRect(), y = r.y + r.height / 2;
    if(y < 40 || y > innerHeight * .44) window.scrollBy({top: y - innerHeight * .25, behavior: 'smooth'});
  }, 0);
}
// Téléphone (voir la fin de blueprint.css) : fiche de la sélection en bas d'écran, filtres repliés.
function mountPhoneUi(){
  const insp = document.getElementById('inspector'), bar = document.querySelector('.toolbar');
  if(insp){
    const sheet = document.createElement('div'), x = document.createElement('button');
    sheet.className = 'insp-sheet'; x.className = 'sheet-x'; x.type = 'button'; x.textContent = '✕'; x.setAttribute('aria-label', 'Fermer la fiche');
    insp.before(sheet); sheet.append(x, insp);
    x.addEventListener('click', () => { selectedRoomId = null; refreshSelection(); });
  }
  if(bar){
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'tab-btn filters-btn'; b.textContent = 'Calques, scénario et faction'; b.setAttribute('aria-expanded', 'false');
    b.addEventListener('click', () => b.setAttribute('aria-expanded', bar.classList.toggle('open')));
    bar.prepend(b);
  }
}
if(typeof document !== 'undefined' && document.querySelector) mountPhoneUi();

// Retour au portail : seulement quand la carte est ouverte à travers lui (/t/<outil>/…).
if(typeof location !== 'undefined' && location.pathname.startsWith('/t/'))
  document.querySelector('.site-bar')?.insertAdjacentHTML('afterbegin', '<a class="site-tab portal-link" href="/" title="Retour au portail">← Portail</a>');

function renderAll(){
  document.body?.classList?.toggle('has-sel', !!selectedRoomId);
  keepSelectionInView();
  renderScenarioPanel();
  const area = document.getElementById('canvas-area');
  if(typeof document !== 'undefined' && document.body && document.body.classList){
    document.body.classList.toggle('has-fullscreen', fullscreenLevel !== null);
  }
  if(activeView === 'vertical'){
    fullscreenLevel = null;
    area.innerHTML = renderVerticalGuide();
    return;
  }
  if(activeView === 'mtf-guide'){
    fullscreenLevel = null;
    area.innerHTML = renderMtfGuide();
    return;
  }
  if(activeView === 'studio-specs'){
    fullscreenLevel = null;
    area.innerHTML = renderStudioSpecs();
    return;
  }
  const list = activeView === 'mtf' ? [MTF_FLOOR] : (activeView === 'all' ? FLOORS : FLOORS.filter(f => String(f.level) === activeView));
  const inspEl = document.getElementById('inspector');
  area.innerHTML = list.map(f => {
    const isFs = fullscreenLevel === String(f.level);
    const fsFloorNav = (isFs && f.level !== 'mtf') ? `
      <div class="fs-floor-nav" role="group" aria-label="Changer d'étage">
        ${FLOORS.map(fl => {
          const lbl = fl.level === 0 ? 'Niv. 0 (Surface)' : `Niv. ${fl.level}`;
          const act = String(fl.level) === String(f.level) ? 'active' : '';
          return `<button class="zoom-btn fs-floor-btn ${act}" data-fs-lvl="${fl.level}">${lbl}</button>`;
        }).join('')}
      </div>` : '';
    return `
    <section class="floor-card ${isFs?'is-fullscreen':''}">
      <div class="floor-head">
        <div>
          <h2>${f.title}</h2>
          <span>${f.subtitle}</span>
        </div>
        ${fsFloorNav}
        <div class="zoom-bar">
          <button class="zoom-btn" data-zoom="in" data-lvl="${f.level}">+</button>
          <button class="zoom-btn" data-zoom="out" data-lvl="${f.level}">−</button>
          <button class="zoom-btn" data-zoom="reset" data-lvl="${f.level}">100%</button>
          <button class="zoom-btn fs-btn ${isFs?'active':''}" data-fs="${f.level}" title="Afficher ce plan en plein écran (Échap pour quitter)">${isFs ? '✕ Quitter' : '⛶ Plein écran'}</button>
        </div>
      </div>
      <div class="svg-wrap" data-wrap="${f.level}">${renderSVG(f)}</div>
      ${isFs && fsInspectorOpen && inspEl ? `<div class="fs-inspector"><button class="fs-insp-close" id="fs-insp-close" title="Fermer">✕</button>${inspEl.innerHTML}</div>` : ''}
    </section>`;
  }).join('');

  area.querySelectorAll('.svg-wrap').forEach(wrap=> applyZoom(wrap.dataset.wrap));
}

// Bouton « Copier » des fiches de construction (inspecteur latéral ou plein écran)
document.addEventListener('click', e => {
  const copy = e.target.closest && e.target.closest('.brief-copy');
  if(!copy) return;
  const txt = copy.closest('.brief-box').querySelector('.brief-text').textContent;
  navigator.clipboard?.writeText(txt).then(() => { copy.textContent = 'Copié ✓'; setTimeout(() => copy.textContent = 'Copier', 1500); });
});
function escapeHtml(s){ return String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }
// Salle rectangulaire, ou en L / U… (contour libre à angles droits)
function roomBoxSvg(r, pal, dashAttr){
  if(typeof isShaped !== 'function' || !isShaped(r)) return `<rect class="room-box" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="4" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="1.8" ${dashAttr}/>`;
  const d = roomPoly(r).map(([x, z], i) => `${i ? 'L' : 'M'} ${r.x + x} ${r.y + z}`).join(' ') + ' Z';
  return `<path class="room-box" d="${d}" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="1.8" stroke-linejoin="round" ${dashAttr}/>`;
}
function roomBriefOf(fl, r){
  return buildRoomBrief(fl, r, {purpose: getRoomPurpose(r, fl), doors: roomDoorsOf(fl)[r.id] || [], typeOf: roomDoorType, checkpoints: fl.doors || []});
}

function getRoomPurpose(r, floor){
  if(r.role) return r.role;
  if(ROOM_PURPOSES[r.id]) return ROOM_PURPOSES[r.id];
  const lvl = floor.level === 'mtf' ? 'Complexe MTF Ext.' : `Niveau ${floor.level}`;
  const byCat = {
    light: `Chambre de confinement Léger/Sûr (${lvl}) : sert à héberger cette anomalie pacifique/utilitaire pour des tests accessibles aux chercheurs débutants et Classe-D.`,
    medium: `Chambre de confinement Moyen/Euclide (${lvl}) : sert à contenir une anomalie active nécessitant escorte armée, sas double et transfert vers TST-2B pour les expériences.`,
    heavy: `Enceinte Keter spécialisée (${lvl}) : sert à isoler un SCP très dangereux avec ses propres mécaniques de confinement (séparé des autres Keters et loin des zones de vie).`,
    lab: `Installation scientifique (${lvl}) : sert au déroulement, à l’analyse ou à la supervision des expériences sur anomalies.`,
    sec: `Point névralgique Sécurité (${lvl}) : sert au spawn/armement des agents ou au verrouillage tactique d’un secteur.`,
    med: `Structure médicale (${lvl}) : sert à soigner les blessés RP/combat, décontaminer le personnel exposé et éviter de traverser tout le site pour un soin.`,
    log: `Infrastructure Logistique/Ingénierie (${lvl}) : sert au ravitaillement, au stockage matériel et à la maintenance technique du complexe.`,
    tech: `Salle technique critique (${lvl}) : sert au fonctionnement énergétique, réseau ou de ventilation ; cible clé en cas de sabotage.`,
    admin: `Zone Administrative / Vie du Personnel (${lvl}) : sert au commandement, à la gestion des grades ou au RP quotidien sans menace SCP.`,
    cdc: `Zone Carcérale Classe-D (${lvl}) : sert de lieu de vie, de travail et de départ d’émeutes pour 15 à 20 joueurs Classe-D.`,
    surf: `Zone opérationnelle Surface : sert au spawn initial, à l’arrivée de convois ou à l’extraction d’urgence.`,
    hook: `Emplacement d’extension prévu dès la construction pour intégrer proprement les futures factions hostiles (IC / Main du Serpent) sans casser la map.`
  };
  return byCat[r.cat] || r.rp[0] || 'Zone fonctionnelle du Site Foxtrot.';
}

function selectItem(id, kind){
  selectedRoomId = id;
  if(fullscreenLevel !== null) fsInspectorOpen = true;
  const insp = document.getElementById('inspector');
  if(kind === 'rdoor'){
    const [, lvlStr, roomId, idxStr] = id.split(':');
    const fl = ALL_FLOORS.find(f => String(f.level) === lvlStr);
    const r = fl && fl.rooms.find(x => x.id === roomId);
    const list = r ? roomDoorsOf(fl)[r.id] || [] : [];
    const d = list[Number(idxStr)];
    if(d){
      const dt = ROOM_DOOR_TYPES[roomDoorType(r)];
      const others = list.filter(x => x !== d).map(x => 'mur ' + x.side);
      insp.innerHTML = `
        <h3>Porte de Salle</h3>
        <div class="room-title">${r.name.replace(/\n/g, ' ')}</div>
        <div class="room-meta">
          <span class="pill pill-lvl">${fl.level === 'mtf' ? 'FOB Ext.' : 'Niv. ' + fl.level} · ${r.code || r.id}</span>
          <span class="pill" style="background:${dt.bg};color:${dt.color};border-color:${dt.color}">${dt.label}</span>
          <span class="pill pill-clr">Accès : ${r.clr || '—'}</span>
        </div>
        <ul class="detail-list">
          <li><strong>Emplacement :</strong> mur ${d.side}${Number(idxStr) === 0 ? ' (porte principale)' : ''}</li>
          <li><strong>Autres portes :</strong> ${others.length ? others.join(', ') : 'aucune, entrée unique'}</li>
          <li><strong>Modèle :</strong> ${doorModelText(doorModelAt(r, d)) || dt.dim}</li>
        </ul>
        ${DOOR_MODELS[doorModelAt(r, d)] ? `<p style="margin:4px 0 0;font-size:12px;color:#d3d8d9">${DOOR_MODELS[doorModelAt(r, d)].note}</p>` : ''}
        <h4 style="margin:10px 0 4px;font-size:12px;color:#fca5a5;text-transform:uppercase">Spécifications &amp; Mécaniques</h4>
        <p style="margin:0;font-size:12.5px;color:#d3d8d9">${dt.spec}</p>
        <p style="margin:8px 0 0;font-size:11.5px;color:var(--muted)">Cliquer sur la salle pour sa fiche complète.</p>
      `;
    }
  } else if(kind === 'door'){
    const [, lvlStr, idxStr] = id.split(':');
    const fl = ALL_FLOORS.find(f => String(f.level) === lvlStr);
    const d = fl && fl.doors[Number(idxStr)];
    if(d){
      const dt = DOOR_TYPES[d.type || 'KEYCARD'] || DOOR_TYPES.KEYCARD;
      insp.innerHTML = `
        <h3>Porte / Checkpoint</h3>
        <div class="room-title">${d.name || d.badge}</div>
        <div class="room-meta">
          <span class="pill pill-lvl">${fl.level === 'mtf' ? 'FOB Ext.' : 'Niv. ' + fl.level} · ${d.badge}</span>
          <span class="pill" style="background:${dt.bg};color:${dt.color};border-color:${dt.color}">${dt.label}</span>
          <span class="pill pill-clr">Badge : ${d.clr}</span>
        </div>
        <div style="margin-top:10px;padding:8px 10px;border-radius:6px;background:rgba(189,152,58,0.09);border:1px solid rgba(210,177,94,0.25)">
          <h4 style="margin:0 0 4px;font-size:11.5px;color:#d8b35a;text-transform:uppercase;letter-spacing:0.4px">Type de porte recommandé (Roblox Studio)</h4>
          <p style="margin:0;font-size:12.5px;line-height:1.45;color:#e7eaeb"><strong>${dt.label}</strong>${checkpointModel(d) ? ` · modèle <strong>${doorModelText(checkpointModel(d))}</strong>` : ` (${dt.dim})`}</p>${frameText(d, fl)}
        </div>
        <h4 style="margin:10px 0 4px;font-size:12px;color:#e3cd96;text-transform:uppercase">Rôle à cet emplacement</h4>
        <p style="margin:0 0 8px;font-size:12.5px;color:#d3d8d9">${d.note || 'Contrôle de passage sécurisé.'}</p>
        <h4 style="margin:10px 0 4px;font-size:12px;color:#fca5a5;text-transform:uppercase">Spécifications &amp; Mécaniques</h4>
        <p style="margin:0;font-size:12.5px;color:#d3d8d9">${dt.spec}</p>
      `;
    }
  } else if(kind === 'core'){
    const c = CORES_DATA.find(x=>x.id===id);
    insp.innerHTML = `
      <h3>Noyau Vertical Aligné</h3>
      <div class="room-title">${c.label}</div>
      <div class="room-meta">
        <span class="pill pill-lvl">Surface · −1 · −2 · −3</span>
        <span class="pill pill-dim">Coords unifiées : X=${c.x}, Y=${c.y}</span>
      </div>
      <p style="margin:8px 0;font-size:13px;color:#d3d8d9">${c.desc}</p>
      <ul class="detail-list"><li><strong>Intérêt Game Design :</strong> ${c.rp}</li></ul>
      <div class="brief-box">
        <div class="brief-head"><h4>Fiche de construction</h4><button type="button" class="brief-copy">Copier</button></div>
        <pre class="brief-text">${escapeHtml(buildCoreBrief(c, FLOORS, parseCorridorSegments))}</pre>
      </div>
    `;
  } else {
    let found = null, fl = null;
    for(const f of ALL_FLOORS){
      const r = f.rooms.find(x=>x.id===id);
      if(r){ found=r; fl=f; break; }
    }
    if(found){
      insp.innerHTML = `
        <h3>Inspecteur de Salle</h3>
        <div class="room-title">${found.name.replace('\n',' ')}</div>
        <div class="room-meta">
          <span class="pill pill-lvl">${fl.level === 'mtf' ? 'FOB Ext.' : 'Niv. ' + fl.level} · ${found.code}</span>
          <span class="pill pill-dim">${found.dim} studs</span>
          <span class="pill pill-clr">Accès : ${found.clr}</span>
        </div>
        <div style="font-size:12px;color:var(--muted);margin-top:6px"><strong>Factions :</strong> ${found.factions.join(' · ')}</div>
        <div style="font-size:12px;color:var(--muted);margin-top:4px"><strong>${(roomDoorsOf(fl)[found.id] || []).length > 1 ? 'Portes' : 'Porte'} :</strong> ${(() => { const ds = roomDoorsOf(fl)[found.id] || []; return ds.length ? ds.map(d => `mur ${d.side}`).join(', ') : (found.passage ? 'traversée par le couloir (checkpoint / sas)' : 'aucune'); })()}</div>
        <div style="margin-top:10px;padding:8px 10px;border-radius:6px;background:rgba(189,152,58,0.09);border:1px solid rgba(210,177,94,0.25)">
          <h4 style="margin:0 0 4px;font-size:11.5px;color:#d8b35a;text-transform:uppercase;letter-spacing:0.4px">À quoi sert cette salle ?</h4>
          <p style="margin:0;font-size:12.5px;line-height:1.45;color:#e7eaeb">${getRoomPurpose(found, fl)}</p>
        </div>
        <h4 style="margin:10px 0 4px;font-size:12px;color:#e3cd96;text-transform:uppercase">Aménagement & RP</h4>
        <ul class="detail-list">${found.rp.map(x=>`<li>${x}</li>`).join('')}</ul>
        <h4 style="margin:10px 0 4px;font-size:12px;color:#fca5a5;text-transform:uppercase">Combat & Infiltration</h4>
        <ul class="detail-list">${found.combat.map(x=>`<li>${x}</li>`).join('')}</ul>
        <div class="brief-box">
          <div class="brief-head"><h4>Fiche de construction</h4><button type="button" class="brief-copy">Copier</button></div>
          <pre class="brief-text">${escapeHtml(roomBriefOf(fl, found))}</pre>
        </div>
      `;
    }
  }
  refreshSelection();
}

document.querySelectorAll('#view-tabs .tab-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('#view-tabs .tab-btn').forEach(b=>b.classList.remove('active'));
    btn.scrollIntoView({inline: 'center', block: 'nearest'});     // barre défilante sur téléphone
    btn.classList.add('active');
    activeView = btn.dataset.view;
    fullscreenLevel = null;
    fsInspectorOpen = false;
    renderAll();
  });
});

document.querySelectorAll('#layer-toggles .chip').forEach(ch=>{
  ch.addEventListener('click', ()=>{
    const l = ch.dataset.layer;
    layers[l] = !layers[l];
    ch.classList.toggle('active', layers[l]);
    renderAll();
  });
});

document.getElementById('faction-filter')?.addEventListener('change', e=>{
  factionFilter = e.target.value;
  renderAll();
});

document.getElementById('scenario-select')?.addEventListener('change', e=>{
  activeScenario = e.target.value;
  renderAll();
});

const canvasArea = document.getElementById('canvas-area');
if(canvasArea) bindCanvasEvents(canvasArea);
renderAll();

// Comptes de zones calculés depuis les données (évite les chiffres écrits à la main)
(function updateZoneCounts(){
  const counts = {
    principal: FLOORS.reduce((n, f) => n + f.rooms.length, 0),
    mtf: MTF_FLOOR.rooms.length,
  };
  document.querySelectorAll('[data-count]').forEach(el => {
    const n = counts[el.dataset.count];
    if(n != null) el.textContent = el.textContent.replace(/\d+ zones/, `${n} zones`);
  });
})();
