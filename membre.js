// Plan du Site vu par les membres. Les données viennent de /api/plan, déjà triées par le serveur
// (tools/plan-membres.js) : cette page ne reçoit rien de plus que ce qu'elle affiche.
'use strict';
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const plain = s => String(s).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const SCEAU = '<svg class="sceau" viewBox="125 107 750 750" aria-hidden="true"><path fill="#a8a096" d="M406.512 194.944 L411.892 142.198 C412.022 140.922 413.096 139.952 414.379 139.952 L585.621 139.952 C586.904 139.952 587.978 140.922 588.108 142.198 L593.488 194.944 C593.59 195.944 594.281 196.787 595.245 197.086 C725.739 237.645 820.494 359.352 820.494 503.19 C820.494 523.171 818.665 542.726 815.167 561.695 C814.99 562.652 815.38 563.625 816.168 564.191 L863.068 597.905 C864.111 598.655 864.416 600.073 863.774 601.185 L766.753 769.229 C766.111 770.341 764.73 770.786 763.56 770.257 L710.862 746.475 C709.976 746.075 708.938 746.225 708.196 746.859 C652.19 794.758 579.473 823.684 500 823.684 C420.527 823.684 347.81 794.758 291.804 746.859 C291.062 746.225 290.024 746.075 289.138 746.475 L236.44 770.257 C235.27 770.786 233.889 770.341 233.247 769.229 L136.226 601.185 C135.584 600.073 135.889 598.655 136.932 597.905 L183.832 564.191 C184.62 563.625 185.01 562.652 184.833 561.695 C181.335 542.726 179.506 523.171 179.506 503.19 C179.506 359.352 274.261 237.645 404.755 197.086 C405.719 196.787 406.41 195.944 406.512 194.944 Z M426.246 158.945 L421.216 208.257 C421.111 209.286 420.382 210.147 419.379 210.422 C290.843 245.738 196.411 363.436 196.411 503.19 C196.411 525.861 198.896 547.952 203.609 569.205 C203.827 570.188 203.44 571.205 202.626 571.791 L159.21 602.999 C158.167 603.749 157.862 605.167 158.504 606.279 L239.974 747.389 C240.616 748.501 241.997 748.946 243.167 748.417 L291.966 726.395 C292.881 725.982 293.956 726.156 294.698 726.838 C348.744 776.477 420.833 806.779 500 806.779 C579.167 806.779 651.256 776.477 705.302 726.838 C706.044 726.156 707.119 725.982 708.034 726.395 L756.833 748.417 C758.003 748.946 759.384 748.501 760.026 747.389 L841.496 606.279 C842.138 605.167 841.833 603.749 840.79 602.999 L797.374 571.791 C796.56 571.205 796.173 570.188 796.391 569.205 C801.104 547.952 803.589 525.861 803.589 503.19 C803.589 363.436 709.157 245.738 580.621 210.422 C579.618 210.147 578.889 209.286 578.784 208.257 L573.754 158.945 C573.624 157.669 572.55 156.699 571.267 156.699 L428.733 156.699 C427.45 156.699 426.376 157.669 426.246 158.945 Z"/><path fill="#a8a096" d="M494.179 246.411 L505.822 246.411 C506.483 246.411 507.018 246.946 507.018 247.607 L507.018 340.111 C507.018 340.772 506.483 341.307 505.822 341.307 L494.179 341.307 C493.518 341.307 492.983 340.772 492.983 340.111 L492.983 247.607 C492.983 246.946 493.518 246.411 494.179 246.411 Z"/><path fill="#a8a096" d="M674.183 623.717 L739.725 666.28 C740.279 666.64 740.436 667.381 740.077 667.935 L733.692 677.767 C733.332 678.32 732.591 678.478 732.037 678.118 L666.495 635.555 C665.941 635.195 665.784 634.454 666.143 633.9 L672.528 624.068 C672.888 623.515 673.629 623.357 674.183 623.717 Z"/><path fill="#a8a096" d="M260.275 666.28 L325.817 623.717 C326.371 623.357 327.112 623.515 327.472 624.068 L333.857 633.9 C334.216 634.454 334.059 635.195 333.505 635.555 L267.963 678.118 C267.409 678.478 266.668 678.32 266.308 677.767 L259.923 667.935 C259.564 667.381 259.721 666.64 260.275 666.28 Z"/><path fill="#c35109" d="M544.577 403.349 L672.967 288.038 L674.003 289.474 L667.065 513.557 L650.478 491.627 L660.845 316.986 L584.45 425.837 L642.903 499.601 L690.351 562.36 L622.967 587.719 L662.6 591.069 L561.324 653.11 L531.021 731.419 L506.938 746.411 L505.343 745.455 L505.343 732.456 L526.077 702.711 L505.343 691.228 L505.343 403.509 Z M630.383 518.74 L572.329 557.416 C552 571 540 581 537.241 600.478 L528.628 684.211 L555.742 603.828 L603.589 578.947 Z"/><path fill="#c35109" d="M325.997 289.474 L327.033 288.038 L455.423 403.349 L494.657 403.509 L494.657 691.228 L473.923 702.711 L494.657 732.456 L494.657 745.455 L493.062 746.411 L468.979 731.419 L438.676 653.11 L337.4 591.069 L377.033 587.719 L309.649 562.36 L357.097 499.601 L415.55 425.837 L339.155 316.986 L349.522 491.627 L332.935 513.557 Z M369.617 518.74 L396.411 578.947 L444.258 603.828 L471.372 684.211 L462.759 600.478 C460 581 448 571 427.671 557.416 Z"/></svg>';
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
const tourne = s => s.angle ? ` transform="rotate(${s.angle} ${s.x + s.w / 2} ${s.y + s.h / 2})"` : '';   // salle tournée autour de son centre
function dessine(){
  const f = S.f, P = S.d.porte, c = choisi();
  const trait = (extra, color) => f.couloirs.map(k => `<path d="${esc(k.d)}" stroke="${color(k)}" stroke-width="${k.w + extra}"/>`).join('');
  const salle = (s, i) => {
    const k = secteur(s), mid = [s.x + s.w / 2, s.y + s.h / 2], l = s.classe ? ['CLASSIFIÉ'] : s.nom.split('\n');
    // la plus longue ligne doit tenir dans la salle
    const t = Math.max(6, Math.min(12, (s.w - 8) / (Math.max(...l.map(x => x.length)) * .63))), dedans = f.portes.some(p => p.x > s.x && p.x < s.x + s.w && p.y > s.y + 12 && p.y < s.y + s.h - 12);
    const y = mid[1] + (dedans ? Math.min(s.h / 4, 22) : 0) - (l.length - 1) * t * .6 + t * .35 + (s.classe ? 0 : 4);
    return `<g class="s${c === s ? ' sel' : ''}${S.sect && S.sect !== k ? ' gris' : ''}" data-s="${i}" style="--c:${SECTEURS[k][1]}"${tourne(s)}><rect x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}" rx="2"/>
      ${s.classe ? `<rect class="hach" x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}"/>` : `<text class="code" x="${s.x + 6}" y="${s.y + 12}">${esc(s.code)}</text>`}
      <text${Math.abs(s.angle || 0) > 90 ? ` transform="rotate(180 ${mid.join(' ')})"` : ''} x="${mid[0]}" y="${y}" text-anchor="middle" font-size="${t.toFixed(1)}">${l.map((x, n) => `<tspan x="${mid[0]}" dy="${n ? t * 1.2 : 0}">${esc(x)}</tspan>`).join('')}</text></g>`;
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
    ${f.salles.map(s => `<g${tourne(s)}>${s.portes.map(seuil).join('')}</g>`).join('')}${f.salles.map(salle).join('')}${f.salles.map(s => `<g${tourne(s)}>${s.portes.map(entree).join('')}</g>`).join('')}
    ${f.noyaux.map((n, i) => `<g class="n${c === n ? ' sel' : ''}" data-n="${i}" transform="translate(${n.x} ${n.y}) scale(${(n.s || 56) / 56})"><rect x="-28" y="-28" width="56" height="56" rx="3"/><path d="M-19 14h8V6h8v-8h8v-8h8"/><text y="-14" text-anchor="middle">NOYAU ${esc(n.code)}</text></g>`).join('')}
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
