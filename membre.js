// Plan du Site vu par les membres. Les données viennent de /api/plan, déjà triées par le serveur
// (tools/plan-membres.js) : cette page ne reçoit rien de plus que ce qu'elle affiche.
'use strict';
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const plain = s => String(s).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const SCEAU = '<svg class="sceau" viewBox="0 0 40 40" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="20" cy="20" r="17"/><path d="M20 8l10.4 6v12L20 32 9.6 26V14z"/></g><path d="M16 14h9v3h-5.6v2.6h4.8v3h-4.8V27H16z" fill="currentColor"/></svg>';
const SECTEURS = {
  admin: ['Administration et vie du Site', '#7cc49a'], sec: ['Sécurité', '#7fa9dd'], med: ['Médical', '#5fc9bb'], lab: ['Recherche', '#b493dc'],
  log: ['Logistique et ingénierie', '#a9c46a'], tech: ['Technique et énergie', '#9fb0bd'], cdc: ['Zone carcérale', '#e0a04a'], surf: ['Extérieur', '#86b9cf'],
  light: ['Confinement léger', '#e3c85a'], medium: ['Confinement moyen', '#e8935a'], heavy: ['Confinement lourd', '#e0685f'],
  hook: ['Secteur non répertorié', '#b493dc'], classe: ['Zone classifiée', '#5c6668'],
};
const METIERS = {MED: 'Médical', LOG: 'Logistique', ING: 'Ingénierie', CD: 'Classe-D'};
const habil = c => {
  const n = [...new Set(String(c).match(/L\d/g) || [])].map(x => x[1]), m = Object.keys(METIERS).filter(k => String(c).split(/[^A-Z0-9]+/).includes(k)).map(k => METIERS[k]);
  return [...m, n.length ? `Niveau ${n.join(' à ')}` : ''].filter(Boolean).join(' · ') || String(c) || 'Non précisée';
};
const uneLigne = n => esc(n.replace(/\n/g, ' '));

const S = {d: null, f: null, sel: null, q: '', sect: '', liste: false};
const cam = {x: 0, y: 0, k: 1};                       // coin haut gauche de l'écran dans le plan, et pixels par unité
const etroit = matchMedia('(max-width:760px)');
const secteur = s => s.classe ? 'classe' : SECTEURS[s.cat] ? s.cat : 'hook';
const choisi = () => S.sel && S.f[S.sel.t][S.sel.i];
const lien = () => { const c = choisi(); return '#' + S.f.id + (c?.code ? '/' + encodeURIComponent(c.code) : ''); };

// ---------- Plan ----------
function dessine(){
  const f = S.f, P = S.d.porte, c = choisi();
  const trait = (extra, color) => f.couloirs.map(k => `<path d="${esc(k.d)}" stroke="${color(k)}" stroke-width="${k.w + extra}"/>`).join('');
  const salle = (s, i) => {
    const k = secteur(s), mid = [s.x + s.w / 2, s.y + s.h / 2], l = s.classe ? ['CLASSIFIÉ'] : s.nom.split('\n');
    // la plus longue ligne doit tenir dans la salle
    const t = Math.max(6, Math.min(12, (s.w - 8) / (Math.max(...l.map(x => x.length)) * .63))), dedans = f.portes.some(p => p.x > s.x && p.x < s.x + s.w && p.y > s.y + 12 && p.y < s.y + s.h - 12);
    const y = mid[1] + (dedans ? Math.min(s.h / 4, 22) : 0) - (l.length - 1) * t * .6 + t * .35 + (s.classe ? 0 : 4);
    return `<g class="s${c === s ? ' sel' : ''}${S.sect && S.sect !== k ? ' gris' : ''}" data-s="${i}" style="--c:${SECTEURS[k][1]}"><rect x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}" rx="2"/>
      ${s.classe ? `<rect class="hach" x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}"/>` : `<text class="code" x="${s.x + 6}" y="${s.y + 12}">${esc(s.code)}</text>`}
      <text x="${mid[0]}" y="${y}" text-anchor="middle" font-size="${t.toFixed(1)}">${l.map((x, n) => `<tspan x="${mid[0]}" dy="${n ? t * 1.2 : 0}">${esc(x)}</tspan>`).join('')}</text></g>`;
  };
  const seuil = ([x, y, v, corr]) => corr === null ? '' : `<rect class="seuil" x="${v ? Math.min(x, corr) : x - P / 2}" y="${v ? y - P / 2 : Math.min(y, corr)}" width="${v ? Math.abs(corr - x) : P}" height="${v ? P : Math.abs(corr - y)}"/>`;
  const entree = ([x, y, v]) => `<rect class="entree" x="${v ? x - 2 : x - P / 2}" y="${v ? y - P / 2 : y - 2}" width="${v ? 4 : P}" height="${v ? P : 4}"/>`;
  const svg = $('#plan svg');
  svg.innerHTML = `<defs><pattern id="g" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M64 0H0V64" fill="none" stroke="#171e20"/></pattern>
      <pattern id="h" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="12" fill="#23292b"/></pattern></defs>
    <rect x="-3000" y="-3000" width="9000" height="9000" fill="url(#g)"/>
    ${f.enceinte ? `<rect class="enceinte" x="${f.enceinte.x}" y="${f.enceinte.y}" width="${f.enceinte.w}" height="${f.enceinte.h}"/>` : ''}
    ${f.cour ? `<rect class="cour" x="${f.cour.x}" y="${f.cour.y}" width="${f.cour.w}" height="${f.cour.h}"/><text class="lieu" x="${f.cour.x + 16}" y="${f.cour.y + 22}">COUR CENTRALE</text>` : ''}
    <g class="couloirs">${trait(4, () => '#3c474b')}${trait(0, k => k.route ? '#191f21' : '#1f2729')}</g>
    ${f.salles.flatMap(s => s.portes.map(seuil)).join('')}${f.salles.map(salle).join('')}${f.salles.flatMap(s => s.portes.map(entree)).join('')}
    ${f.noyaux.map((n, i) => `<g class="n${c === n ? ' sel' : ''}" data-n="${i}" transform="translate(${n.x} ${n.y})"><rect x="-28" y="-28" width="56" height="56" rx="3"/><path d="M-19 14h8V6h8v-8h8v-8h8"/><text y="-14" text-anchor="middle">NOYAU ${esc(n.code)}</text></g>`).join('')}
    ${f.portes.map((p, i) => { const t = p.classe ? '███' : p.code, w = t.length * 5.4 + 8, [ex, ey] = {bottom: [0, 20], left: [-w / 2 - 12, 0], right: [w / 2 + 12, 0]}[p.cote] ?? [0, -20]; return `<g class="p${c === p ? ' sel' : ''}" data-p="${i}" transform="translate(${p.x} ${p.y})"><rect class="bat" x="${p.v ? -3 : -11}" y="${p.v ? -11 : -3}" width="${p.v ? 6 : 22}" height="${p.v ? 22 : 6}"/><rect class="eti" x="${ex - w / 2}" y="${ey - 7}" width="${w}" height="14" rx="2"/><text x="${ex}" y="${ey + 3}" text-anchor="middle">${esc(t)}</text></g>`; }).join('')}`;
  $('#titre').innerHTML = `<b>${esc(f.titre)}</b><small>${esc(f.sous)}</small>`;
  cadre();
}
function cadre(){
  const r = $('#plan').getBoundingClientRect(), w = r.width / cam.k, h = r.height / cam.k, m = 80 / cam.k;     // le plan reste toujours un peu visible
  cam.x = Math.max(m - w, Math.min(S.f.w - m, cam.x)); cam.y = Math.max(m - h, Math.min(S.f.h - m, cam.y));
  $('#plan svg').setAttribute('viewBox', `${cam.x} ${cam.y} ${w} ${h}`);
}
function ajuste(){
  const r = $('#plan').getBoundingClientRect(), f = S.f, b = boite(f), haut = etroit.matches ? 48 : 64;
  cam.k = Math.max(.1, Math.min(2, (r.width - 30) / b.w, (r.height - haut - 20) / b.h));
  if(etroit.matches) cam.k = Math.max(cam.k, .6);     // sur téléphone, on préfère lisible et à faire défiler
  cam.x = b.x + b.w / 2 - r.width / 2 / cam.k; cam.y = b.y + b.h / 2 - (r.height + haut) / 2 / cam.k; cadre();
}
function boite(f){                                     // étendue réelle du plan
  const l = [...f.salles, ...(f.enceinte ? [f.enceinte] : [])], x = Math.min(...l.map(s => s.x)), y = Math.min(...l.map(s => s.y));
  return l.length ? {x, y, w: Math.max(...l.map(s => s.x + s.w)) - x, h: Math.max(...l.map(s => s.y + s.h)) - y} : {x: 0, y: 0, w: f.w, h: f.h};
}
function zoome(k, px, py){
  const r = $('#plan').getBoundingClientRect(); px ??= r.width / 2; py ??= r.height / 2;
  k = Math.max(.12, Math.min(6, k)); cam.x += px / cam.k - px / k; cam.y += py / cam.k - py / k; cam.k = k; cadre();
}
function montre(){                                     // amène l'élément choisi dans la partie libre de l'écran
  const c = choisi(); if(!c) return;
  const r = $('#plan').getBoundingClientRect(), h = etroit.matches ? Math.max(120, $('#fiche').getBoundingClientRect().top - r.top) : r.height;
  const x = c.x + (c.w || 0) / 2, y = c.y + (c.h || 0) / 2, sx = (x - cam.x) * cam.k, sy = (y - cam.y) * cam.k;
  if(cam.k < .55) cam.k = .8; else if(sx > 90 && sy > 90 && sx < r.width - 90 && sy < h - 60) return;
  cam.x = x - r.width / 2 / cam.k; cam.y = y - h / 2 / cam.k; cadre();
}

// ---------- Bandeau, niveaux, fiche ----------
function entete(){
  $('#bar').innerHTML = `${location.pathname.startsWith('/t/') ? '<a class="back" href="/" title="Retour au portail" aria-label="Retour au portail">←</a>' : ''}
    <div class="brand">${SCEAU}<span><b>Fondation SCP</b><small>Site Foxtrot · Plan du Site</small></span></div><span class="sp"></span>
    <span class="agent">Agent <b>${esc(S.d.agent)}</b></span>
    <input type="search" id="q" placeholder="Chercher une zone…" aria-label="Chercher une zone" autocomplete="off">
    ${S.d.canEdit ? '<a class="btn" href="plan-site-scp-foxtrot.html">✎<span class="desk"> Vue équipe</span></a>' : ''}`;
  $('#zoom').innerHTML = '<button data-a="liste" class="mob">☰ Zones</button><button data-a="moins" aria-label="Dézoomer">−</button><button data-a="tout">Tout voir</button><button data-a="plus" aria-label="Zoomer">+</button>';
}
function niveaux(){
  $('#etages').innerHTML = `<small>Niveau</small>${S.d.etages.map(f => `<button data-e="${esc(f.id)}"${f === S.f ? ' class="on" aria-current="true"' : ''} title="${esc(f.titre)} · ${esc(f.sous)}"><b>${esc(f.id === 'mtf' ? 'EST' : f.id === '0' ? '0' : f.id.replace('-', '−'))}</b><small>${esc(f.id === 'mtf' ? 'Secteur' : f.id === '0' ? 'Surface' : 'Sous-sol')}</small></button>`).join('')}`;
}
const ligne = (f, s) => `<button class="z" data-f="${esc(f.id)}" data-i="${f.salles.indexOf(s)}" style="--c:${SECTEURS[secteur(s)][1]}"><b>${esc(s.code)}</b><span>${uneLigne(s.nom)}</span></button>`;
function fiche(){
  const el = $('#fiche'), c = choisi(), f = S.f, dos = (code, nom, sur, corps) => `<article class="note"><header>${SCEAU}<span><b>Note d’orientation</b><small>Sécuriser · Contenir · Protéger</small></span><button data-a="fermer" aria-label="Fermer">✕</button></header>
      <small>${esc(sur)}</small><h2>${code}</h2><h3>${nom}</h3>${corps}<footer>Site Foxtrot · ${esc(f.titre)} · Diffusion interne uniquement</footer></article>`;
  const dl = l => `<dl>${l.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
  let h;
  if(S.q){
    const m = plain(S.q).split(/\s+/).filter(Boolean), ok = S.d.etages.map(x => [x, x.salles.filter(s => !s.classe && m.every(w => plain([s.code, s.nom, SECTEURS[secteur(s)][0], habil(s.acces), x.titre].join(' ')).includes(w)))]).filter(([, l]) => l.length);
    h = `<h2>Recherche</h2>${ok.map(([x, l]) => `<h4>${esc(x.titre)}</h4>${l.map(s => ligne(x, s)).join('')}`).join('') || '<p class="txt">Aucune zone répertoriée sous ce nom.</p>'}`;
  } else if(c?.classe) h = dos('████████', 'Emplacement classifié', 'Désignation', `<p class="tampon">Accès refusé</p><p>L’existence de cette zone est connue de votre service. Sa fonction ne l’est pas.</p><p>Toute question à son sujet doit être adressée à votre responsable, par écrit. Cette consultation a été enregistrée.</p>`);
  else if(c && S.sel.t === 'salles') h = dos(esc(c.code), uneLigne(c.nom), 'Zone', dl([['Secteur', SECTEURS[secteur(c)][0]], ['Habilitation', habil(c.acces)]]) + `<p>${c.texte ? esc(c.texte).replace(/\n/g, '<br>') : 'Aucune note n’a été versée pour cette zone. Adressez-vous au personnel sur place.'}</p>`);
  else if(c && S.sel.t === 'portes') h = dos(esc(c.code), uneLigne(c.nom), 'Point de contrôle', dl([['Dispositif', c.type], ['Habilitation', habil(c.acces)]]) + '<p>Présentez votre badge au lecteur et attendez le signal. Ne tenez jamais la porte à la personne qui vous suit.</p>');
  else if(c) h = dos(`Noyau ${esc(c.code)}`, uneLigne(c.nom), 'Circulation verticale', `<p>${esc(c.texte)}</p>`);
  else {
    const n = new Map(); for(const s of f.salles) n.set(secteur(s), (n.get(secteur(s)) || 0) + 1);
    const l = f.salles.filter(s => !s.classe && (!S.sect || secteur(s) === S.sect));
    h = `<button class="x mob" data-a="fermer" aria-label="Fermer">✕</button><h2>${esc(f.titre)}</h2><p class="sous">${esc(f.sous)}</p><p class="txt">${esc(f.texte)}</p>
      <h4>Secteurs</h4><div class="sects">${Object.keys(SECTEURS).filter(k => n.has(k)).map(k => `<button data-k="${k}" aria-pressed="${S.sect === k}"${S.sect === k ? ' class="on"' : ''} style="--c:${SECTEURS[k][1]}"><i></i>${SECTEURS[k][0]}<small>${n.get(k)}</small></button>`).join('')}</div>
      ${l.length ? `<h4>Zones répertoriées</h4>${l.map(s => ligne(f, s)).join('')}` : ''}`;
  }
  el.innerHTML = h; el.scrollTop = 0;
  el.classList.toggle('ouvert', !!(S.q || c || S.liste));
}

function rendu(){ niveaux(); dessine(); fiche(); }
function va(id, garde){
  const f = S.d.etages.find(x => x.id === id); if(!f) return false;
  const neuf = f !== S.f; S.f = f; if(neuf && !garde) S.sect = ''; return neuf;
}
function choisir(sel, bouge){
  S.sel = sel; S.liste = false; if(sel){ S.q = ''; const q = $('#q'); if(q) q.value = ''; S.sect = ''; }
  history.replaceState(null, '', lien()); rendu(); if(bouge) montre();
}
function depuisLien(){
  const [id, code] = decodeURIComponent(location.hash.slice(1)).split('/'), neuf = va(id) || !S.f; S.f ??= S.d.etages[0];
  const i = code ? S.f.salles.findIndex(s => s.code === code) : -1, j = code && i < 0 ? S.f.portes.findIndex(p => p.code === code) : -1;
  S.sel = i >= 0 ? {t: 'salles', i} : j >= 0 ? {t: 'portes', i: j} : null; rendu(); if(neuf) ajuste(); montre();
}

document.addEventListener('click', e => {
  const b = e.target.closest('button'); if(!b) return; const d = b.dataset;
  if(d.e){ const neuf = va(d.e); S.q = ''; $('#q').value = ''; choisir(null); if(neuf) ajuste(); }
  else if(d.f){ if(va(d.f)) ajuste(); choisir({t: 'salles', i: +d.i}, true); }
  else if(d.k){ S.sect = S.sect === d.k ? '' : d.k; const y = $('#fiche').scrollTop; rendu(); $('#fiche').scrollTop = y; }
  else if(d.a === 'plus') zoome(cam.k * 1.35); else if(d.a === 'moins') zoome(cam.k / 1.35); else if(d.a === 'tout') ajuste();
  else if(d.a === 'fermer') choisir(null); else if(d.a === 'liste'){ S.sel = null; S.liste = !S.liste; rendu(); }
});
document.addEventListener('input', e => { if(e.target.id === 'q'){ S.q = e.target.value.trim(); S.sel = null; rendu(); } });
document.addEventListener('keydown', e => {
  if(e.key === 'Escape'){ if(S.q){ S.q = $('#q').value = ''; } $('#q').blur(); choisir(null); }
  else if(e.key === 'Enter' && e.target.id === 'q'){ $('#fiche .z')?.click(); e.target.blur(); }
});

// Souris, doigt, pincement
const pts = new Map(); let depart = null;
const zone = $('#plan'), place = e => { const r = zone.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
zone.addEventListener('pointerdown', e => {
  if(e.target.closest('button') || e.button) return;
  pts.set(e.pointerId, place(e)); zone.setPointerCapture(e.pointerId);
  depart = pts.size === 1 ? {p: place(e), cible: e.target.closest('[data-s],[data-n],[data-p]')} : null;
});
zone.addEventListener('pointermove', e => {
  const a = pts.get(e.pointerId); if(!a) return; const b = place(e);
  if(pts.size === 1){
    if(depart && Math.hypot(b[0] - depart.p[0], b[1] - depart.p[1]) < 6) return;       // un clic qui tremble n'est pas un glissement
    depart = null; cam.x -= (b[0] - a[0]) / cam.k; cam.y -= (b[1] - a[1]) / cam.k; pts.set(e.pointerId, b); cadre();
  } else if(pts.size === 2){
    const o = [...pts].find(([id]) => id !== e.pointerId)[1], avant = Math.hypot(a[0] - o[0], a[1] - o[1]), apres = Math.hypot(b[0] - o[0], b[1] - o[1]);
    cam.x -= (b[0] - a[0]) / 2 / cam.k; cam.y -= (b[1] - a[1]) / 2 / cam.k; pts.set(e.pointerId, b); zoome(cam.k * apres / (avant || 1), (b[0] + o[0]) / 2, (b[1] + o[1]) / 2);
  }
});
const leve = e => {
  if(!pts.delete(e.pointerId) || !depart) return; const c = depart.cible; depart = null; if(e.type !== 'pointerup') return;
  if(!c) return S.sel || S.liste ? choisir(null) : undefined;
  const d = c.dataset; choisir(d.s ? {t: 'salles', i: +d.s} : d.p ? {t: 'portes', i: +d.p} : {t: 'noyaux', i: +d.n}, true);
};
zone.addEventListener('pointerup', leve); zone.addEventListener('pointercancel', leve);
zone.addEventListener('wheel', e => { e.preventDefault(); zoome(cam.k * Math.exp(-Math.max(-120, Math.min(120, e.deltaY)) * .0016), ...place(e)); }, {passive: false});
addEventListener('resize', () => { if(S.f) cadre(); });
addEventListener('hashchange', () => { if(S.d) depuisLien(); });

async function charge(){
  const r = await fetch('api/plan').catch(() => null); if(!r?.ok) return false;
  const d = await r.json(); if(S.d?.version === d.version) return true;
  const ou = S.f && lien(); S.d = d;
  if(!ou){ entete(); depuisLien(); return true; }
  // nouvelle version du plan pendant la consultation : on reste au même endroit
  S.f = d.etages.find(x => x.id === S.f.id) ?? d.etages[0]; const code = decodeURIComponent(ou.split('/')[1] || ''), t = S.sel?.t, i = code ? S.f[t].findIndex(s => s.code === code) : -1;
  S.sel = i >= 0 ? {t, i} : null; rendu(); return true;
}
document.addEventListener('visibilitychange', () => { if(!document.hidden && S.d) charge(); });
charge().then(ok => { if(!ok) $('#fiche').innerHTML = '<h2>Liaison interrompue</h2><p class="txt">Le plan du Site est momentanément indisponible. Rechargez la page dans un instant.</p>'; });
