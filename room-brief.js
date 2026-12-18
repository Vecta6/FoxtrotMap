// Fiche de construction d'une salle : texte prêt à donner à une IA (ou un builder) pour
// construire la salle dans Roblox Studio — rôle, pièces intérieures, style et couleurs, dimensions, ouvertures.
// Sans mobilier : structure, matériaux, couleurs du secteur et éclairage.
//
// Partagé entre le site (inspecteur) et tools/export-briefs.js. 1 px du plan = 1 stud.

// Zones intérieures par type d'aménagement : cloisons, niveaux, vitrages — jamais de meubles
const INTERIOR_ZONES = {
  chamber:  'Cellule de confinement fermée occupant environ les deux tiers de la surface, séparée par un mur blindé épais (3 studs) d’un couloir de service / observation le long du mur d’entrée. Baie vitrée blindée dans ce mur pour l’observation. Sas d’entrée de la cellule (petit volume à deux portes) côté couloir de service. Sol de la cellule d’un seul tenant, sans recoin.',
  cells:    'Rangées de cellules individuelles identiques (environ 8 × 10 studs chacune) de part et d’autre d’une allée centrale de 8 à 10 studs. Façades de cellules ouvertes (grilles) sur l’allée. Un poste de surveillance vitré en bout d’allée, côté entrée.',
  brig:     'Petites cellules de détention (environ 8 × 8 studs) alignées sur un mur, desservies par un couloir intérieur ; une pièce de fouille fermée près de l’entrée.',
  interrog: 'Deux pièces d’interrogatoire fermées (environ 12 × 12 studs) avec, entre elles, une salle d’observation commune reliée à chacune par une vitre sans tain.',
  airlock:  'Volume de sas : deux ouvertures sur des murs opposés, aucun cloisonnement intérieur, une guérite vitrée de contrôle sur un côté.',
  gate:     'Poste de garde traversé par la voie : guérite fermée et vitrée d’un côté de la voie, passage véhicules au centre, passage piéton séparé par un muret.',
  tower:    'Tour de guet : base fermée avec escalier ou échelle, plateforme d’observation en hauteur ouverte sur les quatre côtés par des baies, garde-corps.',
  control:  'Salle de contrôle d’un seul volume ; estrade basse (1 stud) face à un mur d’écrans ; éventuelle baie vitrée donnant sur la zone surveillée.',
  meeting:  'Grande salle d’un seul volume, plafond plus haut, avec éventuellement une petite pièce annexe fermée (archives / bureau) dans un angle.',
  offices:  'Plateau de bureaux : un couloir intérieur dessert plusieurs bureaux fermés par des cloisons légères (environ 10 × 12 studs chacun).',
  desk:     'Hall d’accueil : grand volume ouvert avec un comptoir maçonné face à l’entrée et une zone d’attente ; une pièce arrière fermée pour le personnel.',
  armory:   'Armurerie : zone de distribution derrière un comptoir grillagé près de l’entrée, réserve fermée à l’arrière (murs renforcés), une seule porte vers la réserve.',
  barracks: 'Dortoir / vestiaires : un grand volume pour les couchages ou casiers, et un bloc sanitaires fermé dans un angle.',
  lockers:  'Vestiaires : grand volume ouvert le long des murs, bloc douches et sanitaires fermé dans un angle.',
  cafe:     'Grand volume ouvert sur deux hauteurs si possible ; zone cuisine / comptoir fermée par un mur percé d’un passe-plat sur un des grands côtés.',
  medical:  'Salle de soins : grand volume avec des boxes séparés par des cloisons basses ; une pièce fermée pour la réserve de matériel.',
  surgical: 'Bloc opératoire : salle d’opération fermée au centre, sas de lavage à l’entrée, petite salle de réveil attenante.',
  lab:      'Laboratoire : volume principal avec paillasses maçonnées le long des murs, une pièce de confinement d’échantillons fermée et vitrée.',
  racks:    'Salle technique : allées parallèles de 4 à 6 studs entre des emplacements de baies, faux plancher, accès par une seule porte.',
  pipes:    'Local technique : grand volume avec passages techniques le long des murs, plafond haut pour les conduites, caillebotis en mezzanine possible.',
  reactor:  'Salle du réacteur : grand puits central circulaire sur toute la hauteur, coursive périphérique surélevée, salle de contrôle vitrée sur un côté.',
  crates:   'Entrepôt : grand volume libre sans poteau au centre, quai de chargement surélevé (1 à 2 studs) côté accès véhicules, petite pièce de bureau dans un angle.',
  parking:  'Aire de stationnement : dalle ouverte, voies de circulation de 20 studs, aucun cloisonnement.',
  helipad:  'Héliport : dalle surélevée avec plateforme circulaire de 40 studs minimum dégagée, petit abri fermé en bordure.',
  bunker:   'Bunker : grand volume aux murs épais (4 studs), plafond bas renforcé, une seule entrée en chicane, bloc sanitaires fermé.',
  arena:    'Arène : très grand volume sur toute la hauteur, galerie d’observation vitrée en hauteur sur un côté, accès par sas blindé.',
  range:    'Stand de tir : pas de tir couvert près de l’entrée, couloirs de tir séparés par des murets, mur pare-balles épais au fond.',
  none:     'Volume libre sans cloisonnement intérieur.',
};
// Style attendu par catégorie : murs, sol, plafond, éclairage, couleur du secteur (code couleur du plan)
const CAT_STYLE = {
  admin:  {color:'vert sapin', hex:'#52B788', walls:'Murs lisses beige clair ou blanc cassé, plinthes et bandeau à hauteur des yeux en vert sapin, cloisons vitrées possibles entre les bureaux', floor:'moquette gris foncé ou parquet sombre', ceiling:'faux plafond à dalles blanches', light:'lumière chaude et uniforme'},
  cdc:    {color:'orange', hex:'#F59E0B', walls:'Béton grège texturé avec pilastres saillants, soubassement rouille jusqu’à 4,5 studs surmonté d’un filet noir, plinthe sombre, corniche à double rainure, aucune fenêtre sur l’extérieur', floor:'béton ciré gris avec lignes de marquage jaunes au sol', ceiling:'plafond béton apparent avec grilles', light:'néons blancs froids, éclairage dur'},
  sec:    {color:'bleu', hex:'#60A5FA', walls:'Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles', floor:'caillebotis ou béton gris foncé antidérapant', ceiling:'plafond technique apparent (chemins de câbles)', light:'blanc froid, accents bleus'},
  log:    {color:'vert olive', hex:'#A3E635', walls:'Bardage métallique ondulé ou béton, bandes de signalisation vert olive, poteaux protégés en jaune/noir', floor:'béton industriel avec allées peintes', ceiling:'charpente métallique apparente, grande hauteur', light:'projecteurs industriels'},
  med:    {color:'turquoise', hex:'#2DD4BF', walls:'Panneaux lisses blancs lavables, bandeau turquoise, angles arrondis, cloisons vitrées entre les espaces de soin', floor:'sol PVC clair (blanc / vert d’eau) sans joint', ceiling:'faux plafond blanc', light:'blanc neutre très lumineux'},
  lab:    {color:'violet', hex:'#C084FC', walls:'Panneaux blancs ou gris clair, bandeau violet, grandes vitres d’observation', floor:'résine grise claire', ceiling:'faux plafond technique avec grilles de ventilation', light:'blanc froid'},
  light:  {color:'jaune', hex:'#FACC15', walls:'Béton gris clair, bande jaune de confinement, signalétique Safe, vitre d’observation blindée', floor:'béton lisse gris clair', ceiling:'béton avec trappe technique', light:'blanc neutre'},
  medium: {color:'orange foncé', hex:'#FB923C', walls:'Béton armé épais gris moyen, bandes d’alerte orange et noir autour des ouvertures, vitre blindée renforcée', floor:'béton gris avec zone de sécurité marquée devant la cellule', ceiling:'béton renforcé', light:'blanc neutre, gyrophares orange au-dessus des portes'},
  heavy:  {color:'rouge', hex:'#F87171', walls:'Béton blindé très épais gris foncé, bandes rouges et noires, plaques d’acier rivetées autour des portes, aucune vitre directe (caméras uniquement ou vitre multi-couches)', floor:'acier strié ou béton noirci', ceiling:'béton renforcé avec poutres apparentes', light:'éclairage rouge d’alerte et blanc faible'},
  tech:   {color:'gris', hex:'#94A3B8', walls:'Béton ou tôle gris neutre, marquages techniques, gaines et conduites apparentes le long des murs', floor:'caillebotis métallique ou béton', ceiling:'technique apparent', light:'néons blancs'},
  surf:   {color:'bleu ciel', hex:'#7DD3FC', walls:'Béton extérieur gris, bardage métallique, merlons de sacs de sable ou murs anti-souffle près des accès', floor:'asphalte ou dalle béton', ceiling:'toiture métallique ou ciel ouvert', light:'projecteurs extérieurs'},
  hook:   {color:'violet', hex:'#C084FC', walls:'Emplacement réservé : murs bruts sans finition', floor:'dalle béton brute', ceiling:'à définir', light:'à définir'},
};
// Finitions détaillées par catégorie, en paramètres Roblox (Material + Color RGB).
// Base commune inspirée des murs du CDC existant : béton grège, pilastres, corniche, plinthe sombre.
const FINISH = {
  admin:  {base:[62,120,84],  baseH:3.5, baseMat:'SmoothPlastic', floor:'dalles 6 × 6 studs, Material Slate, RGB 170, 165, 155, joints 0.1 stud RGB 120, 116, 108', light:[255, 236, 210]},
  cdc:    {base:[110, 55, 30], baseH:4.5, baseMat:'Concrete',      floor:'béton lisse, Material Concrete, RGB 196, 188, 170, une ligne jaune de 1 stud à 6 studs des portes', light:[255, 244, 225]},
  sec:    {base:[44, 72, 110], baseH:4,   baseMat:'Metal',         floor:'Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98', light:[225, 238, 255]},
  log:    {base:[90, 110, 40], baseH:4,   baseMat:'Concrete',      floor:'béton industriel, Material Concrete, RGB 150, 150, 145, allées peintes en jaune de 1 stud', light:[255, 248, 235]},
  med:    {base:[30, 130, 120],baseH:3,   baseMat:'SmoothPlastic', floor:'Material SmoothPlastic, RGB 215, 225, 222, sans joint', light:[245, 252, 255]},
  lab:    {base:[100, 70, 140],baseH:3,   baseMat:'SmoothPlastic', floor:'Material SmoothPlastic, RGB 190, 190, 195', light:[235, 242, 255]},
  light:  {base:[170, 140, 30],baseH:4,   baseMat:'Concrete',      floor:'Material Concrete, RGB 185, 182, 172', light:[255, 246, 230]},
  medium: {base:[150, 75, 25], baseH:4.5, baseMat:'Concrete',      floor:'Material Concrete, RGB 150, 146, 138, zone de sécurité hachurée orange et noir de 4 studs devant la cellule', light:[255, 240, 220]},
  heavy:  {base:[120, 30, 30], baseH:5,   baseMat:'Metal',         floor:'Material DiamondPlate, RGB 60, 60, 62', light:[255, 225, 215]},
  tech:   {base:[80, 86, 94],  baseH:3,   baseMat:'Metal',         floor:'Material Metal (caillebotis) ou Concrete RGB 120, 120, 118', light:[240, 245, 255]},
  surf:   {base:[70, 100, 120],baseH:4,   baseMat:'Concrete',      floor:'Material Asphalt ou Concrete RGB 120, 120, 118', light:[255, 245, 230]},
  hook:   {base:[90, 90, 90],  baseH:0,   baseMat:'Concrete',      floor:'Material Concrete brut', light:[255, 255, 255]},
};
const rgb = c => `RGB ${c.join(', ')}`;
const hexRgb = h => [1, 3, 5].map(i => parseInt(String(h).slice(i, i + 2), 16));
const rgbHex = c => '#' + c.map(v => v.toString(16).padStart(2, '0')).join('');
// Matériaux Roblox proposés dans l'éditeur de salle
const MATERIALS = ['Concrete', 'Brick', 'Cobblestone', 'Slate', 'Granite', 'Marble', 'Pebble', 'Metal', 'DiamondPlate', 'CorrodedMetal', 'SmoothPlastic', 'Plastic', 'Wood', 'WoodPlanks', 'Fabric', 'Glass', 'Asphalt', 'Ice', 'Sand', 'Grass'];

// Ambiance d'une salle : réglages de l'équipe (r.amb) par-dessus les valeurs de la catégorie.
// amb : { mur, sol, plafond, bande : {m: Material, c: '#rrggbb', h?}, lum: '#rrggbb', pil, soub, corn, pout : false pour retirer }
function ambiance(r){
  const f = FINISH[r.cat] || FINISH.tech, a = r.amb || {}, pick = (o, d) => ({m: o?.m || d.m, c: o?.c ? hexRgb(o.c) : d.c, set: !!(o?.m || o?.c)});
  return {
    f, a,
    mur: pick(a.mur, {m: 'Concrete', c: [163, 157, 145]}),
    sol: pick(a.sol, {m: '', c: null}),
    plafond: pick(a.plafond, {m: 'Concrete', c: [92, 88, 82]}),
    bande: {...pick(a.bande, {m: f.baseMat, c: f.base}), h: a.bande?.h > 0 ? a.bande.h : f.baseH},
    lum: a.lum ? hexRgb(a.lum) : f.light,
    pil: a.pil !== false, soub: a.soub !== false && f.baseH > 0, corn: a.corn !== false, pout: a.pout !== false,
  };
}
// Valeurs proposées par défaut dans l'éditeur (couleurs en #rrggbb)
function ambianceDefaults(r){
  const A = ambiance({...r, amb: {}});
  return {mur: {m: A.mur.m, c: rgbHex(A.mur.c)}, sol: {m: '', c: ''}, plafond: {m: A.plafond.m, c: rgbHex(A.plafond.c)}, bande: {m: A.bande.m, c: rgbHex(A.bande.c), h: A.bande.h}, lum: rgbHex(A.lum), floorText: A.f.floor};
}
const lighter = c => c.map(v => Math.min(255, v + 13));

function finishLines(r, H){
  const st = CAT_STYLE[r.cat] || CAT_STYLE.tech, A = ambiance(r), f = A.f;
  const bay = 16, nx = Math.max(1, Math.round(r.w / bay)), ny = Math.max(1, Math.round(r.h / bay));
  const mat = (o, def) => `Material ${o.m}, ${rgb(o.c)}${o.set ? '' : def}`;
  const L = [
    'FINITIONS DÉTAILLÉES (paramètres Roblox)',
    `- Mur principal : ${mat(A.mur, ' (béton grège)')}, épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud`,
  ];
  if(A.pil) L.push(`- Pilastres : un tous les ${bay} studs le long de chaque mur (environ ${nx} sur les murs nord et sud, ${ny} sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material ${A.mur.m}, ${rgb(lighter(A.mur.c))})`);
  else L.push('- Pas de pilastres : murs lisses d’un angle à l’autre');
  if(A.soub){
    L.push(`- Soubassement (bande du secteur) : ${A.pil ? 'entre chaque pilastre' : 'tout le long des murs'}, du sol à ${A.bande.h} studs de haut, 0.15 stud de saillie, Material ${A.bande.m}, ${rgb(A.bande.c)}${A.bande.set ? '' : ` (${st.color} désaturé)`}`);
    L.push(`- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38`);
  } else L.push('- Pas de soubassement ni de filet : le mur descend jusqu’à la plinthe');
  L.push(`- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34`);
  if(A.corn) L.push(`- Corniche : à ${H - 1.5} studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle${A.pil ? ' en passant devant les pilastres' : ''}`);
  else L.push('- Pas de corniche : le mur rejoint directement le plafond');
  L.push(`- Plafond : dalle ${mat(A.plafond, ' (plus sombre que les murs)')}${A.pout ? ` ; poutres de 1.5 stud de retombée et 2 studs de large, ${A.pil ? 'alignées sur les pilastres' : `tous les ${bay} studs`} d’un mur à l’autre` : ' ; plafond lisse, sans poutres'}`);
  L.push(`- Sol : ${A.sol.set ? `Material ${A.sol.m || 'Concrete'}${A.sol.c ? ', ' + rgb(A.sol.c) : ''}` : f.floor} (toujours plus clair que le plafond)`);
  L.push(`- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, ${rgb(A.lum)}, ${A.pout ? 'entre deux poutres' : 'au plafond'}, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range ${Math.max(14, H + 4)}, même couleur)`);
  L.push(`- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (${st.hex}), linteau en béton de 1 stud au-dessus`);
  return L;
}

// Zones à ciel ouvert : pas de murs pleins ni de plafond sur l'emprise, seulement les petits bâtiments listés.
const OPEN_AIR = new Set(['helipad', 'parking', 'gate']);
const fx = v => Math.round(v * 2) / 2;
function openAirLines(r){
  const f = FINISH[r.cat] || FINISH.surf, st = CAT_STYLE[r.cat] || CAT_STYLE.surf, name = r.name.replace(/\n/g, ' ');
  const horiz = r.w >= r.h, long = horiz ? r.w : r.h, short = horiz ? r.h : r.w;
  const at = (a, b) => horiz ? `(${fx(a)}, ${fx(b)})` : `(${fx(b)}, ${fx(a)})`;
  const L = ['ÉLÉMENTS À CONSTRUIRE (positions depuis le coin nord-ouest : X vers l’est, Z vers le sud, en studs)'];
  const blds = [];
  if(r.interior === 'helipad'){
    const n = /double|2 pistes|deux/i.test(name + ' ' + (r.rp || []).join(' ')) ? 2 : 1, cz = short * 0.55;
    for(let i = 0; i < n; i++) L.push(`- Plateforme d’atterrissage ${String(i + 1).padStart(2, '0')} : disque de 40 studs de diamètre, surélevé de 1 stud, centré en ${at(long * (i + 1) / (n + 1), cz)} ; cercle blanc de 1 stud à 2 studs du bord, grand « H » peint au centre, numéro « ${String(i + 1).padStart(2, '0')} » ; 4 projecteurs au sol autour, rampe d’accès de 6 studs`);
    if(/tour/i.test(name)) blds.push(['Tour de contrôle', 16, 16, 'rez-de-chaussée fermé de 10 studs de haut (porte + escalier intérieur), cabine vitrée à l’étage de Y = 10 à Y = 18 avec baies sur les 4 côtés tournées vers les pistes, toit plat débordant de 1 stud']);
    if(/hangar/i.test((r.rp || []).join(' '))) blds.push(['Hangar d’extraction', Math.min(40, fx(long * 0.2)), Math.min(30, fx(short * 0.25)), 'un seul volume de 14 studs de haut, grande porte coulissante de 20 × 12 studs côté pistes']);
    if(!blds.length) blds.push(['Abri du personnel', 12, 10, 'un volume fermé de 10 studs de haut, une porte vers les pistes']);
  } else if(r.interior === 'parking'){
    const rows = Math.max(1, Math.floor((short - 20) / 40));
    L.push(`- ${rows * 2} rangées de places de 10 × 20 studs tracées au sol (lignes blanches de 0.5 stud), séparées par des voies de circulation de 20 studs avec flèches peintes`);
    L.push(`- Environ ${Math.max(2, Math.floor(long / 10) - 2)} places par rangée ; laisser une voie de 20 studs le long de l’entrée`);
    blds.push(['Guérite du parking', 8, 8, 'un volume vitré de 9 studs de haut près de l’entrée']);
  } else {
    L.push(`- Chaussée traversant la zone sur toute sa longueur (${fx(long)} studs), largeur 20 studs, centrée ; barrière levante ou herse à chaque extrémité`);
    L.push('- Trottoir piéton de 4 studs séparé de la chaussée par un muret de 1.5 stud');
    blds.push(['Guérite de contrôle', 10, 8, 'volume fermé de 10 studs de haut, vitré côté chaussée, porte côté trottoir']);
  }
  blds.forEach(([what, w, h, detail], i) => L.push(`- ${what} : ${w} × ${h} studs au sol, ${i ? 'dans l’angle opposé' : 'dans un angle de la zone, le long d’un bord'} ; ${detail}`));
  L.push('- Clôture ou muret périmétrique de 3 studs de haut sur les bords qui ne touchent ni couloir ni bâtiment, avec une ouverture devant chaque porte');
  L.push(`- Mâts d’éclairage de 14 studs de haut environ tous les 40 studs le long des bords, projecteur ${rgb(f.light)} (SpotLight vers le sol, Range 40)`);
  L.push('');
  L.push('FINITIONS (paramètres Roblox)');
  L.push(`- Sol : ${f.floor}, dalle continue sur toute l’emprise`);
  L.push(`- Bâtiments : murs Material Concrete RGB 163, 157, 145, épaisseur 1 à 2 studs, bande de la couleur du secteur (${st.hex}) à 4 studs du sol, toit plat Material Concrete RGB 92, 88, 82`);
  L.push('- Marquages au sol : Material SmoothPlastic, blanc RGB 235, 235, 230 ou jaune RGB 230, 190, 40, épaisseur 0.1 stud');
  L.push('');
  L.push('À NE PAS FAIRE');
  L.push('- Pas de toit, de plafond ni de grand mur qui couvre ou enferme la zone : c’est une zone à ciel ouvert. Seuls les bâtiments listés ci-dessus ont leurs propres murs et leur toit.');
  L.push('- Aucun autre bâtiment que ceux listés ci-dessus, et pas plus grands que les tailles indiquées.');
  L.push('- Ne pas laisser de grande surface vide : répartir caisses, plots, barrières, panneaux et véhicules de décor entre les éléments.');
  return L;
}

// Salle à ciel ouvert choisie dans l'éditeur de salle (hors héliport, parking, portail qui ont leur propre texte)
function skyLines(r){
  return ['ZONE À CIEL OUVERT',
    '- AUCUN toit ni plafond : la salle est une cour ou un espace extérieur.',
    '- Contour : muret, grillage ou mur d’enceinte selon le rôle, pas une boîte fermée.',
    '- Sol extérieur (béton, bitume, dalles ou gravier), légère pente ou caniveaux pour l’eau.',
    '- Éclairage par projecteurs sur mâts ou en façade, pas de réglettes au plafond.'];
}

// Places de parking (élément type 'parking') : rangée simple ou double, places droites ou en épi.
//   pl : largeur d'une place (10) · rang : 1 ou 2 (dos à dos) · ang : 90, 60 ou 45 · ent : côté d'entrée d'une rangée simple
//   num : numéro de la première place (vide : sans numéros) · res : places réservées (texte libre)
// Rend les lignes à peindre et le centre de chaque place, en coordonnées de la salle.
function parkingGeom(e){
  const horiz = e.w >= e.d, L = horiz ? e.w : e.d, Sd = horiz ? e.d : e.w;
  const rows = Number(e.rang) === 2 ? 2 : 1, depth = Sd / rows, ang = [90, 60, 45].includes(Number(e.ang)) ? Number(e.ang) : 90;
  const pl = Math.max(4, Number(e.pl) || 10), rad = ang * Math.PI / 180, step = pl / Math.sin(rad), dc = ang === 90 ? 0 : depth / Math.tan(rad);
  const n = Math.max(0, Math.floor((L - dc) / step + 1e-6)), off = (L - dc - n * step) / 2;
  const P = (u, v) => horiz ? [e.x + u, e.z + v] : [e.x + v, e.z + u];
  // côté d'entrée d'une rangée simple : sud (ou est) par défaut
  const entFar = rows === 1 ? !(horiz ? e.ent === 'N' : e.ent === 'O') : null;
  const lines = [], spots = [];
  let k = Number(e.num) || 0;
  for(let r = 0; r < rows; r++){
    const v0 = r * depth, v1 = v0 + depth, inEnt = rows === 2 ? (r === 0 ? v0 : v1) : (entFar ? v1 : v0), back = inEnt === v0 ? v1 : v0;
    for(let i = 0; i <= n; i++){ const a = off + i * step; lines.push([...P(a, inEnt), ...P(a + dc, back)]); }
    for(let i = 0; i < n; i++){ const c = P(off + (i + 0.5) * step + dc / 2, (v0 + v1) / 2); spots.push({x: c[0], z: c[1], num: k ? k++ : null}); }
  }
  if(rows === 2) lines.push([...P(0, depth), ...P(L, depth)]);                 // ligne du milieu, dos à dos
  else lines.push([...P(0, entFar ? 0 : Sd), ...P(L, entFar ? 0 : Sd)]);       // ligne du fond
  const side = rows === 2 ? (horiz ? 'nord et sud' : 'ouest et est') : horiz ? (entFar ? 'sud' : 'nord') : (entFar ? 'est' : 'ouest');
  return {horiz, rows, ang, pl, depth, step, dc, perRow: n, total: n * rows, lines, spots, side};
}

// Cloisons et portes dessinées dans l'éditeur de salle (r.amenag), coordonnées depuis le coin nord-ouest.
const WALL_NAME = {N: 'mur nord', S: 'mur sud', E: 'mur est', O: 'mur ouest'};
const WIN_NAME = {vitre: 'vitre simple', blindee: 'vitre blindée', observation: 'baie d’observation', meurtriere: 'meurtrière'};
const EL_NAME = {objet: 'Objet', escalier: 'Escalier', plateforme: 'Plateforme', comptoir: 'Comptoir', pilier: 'Pilier', parking: 'Places de parking'};
const DIR_NAME = {N: 'nord', S: 'sud', E: 'est', O: 'ouest'};
// Une lampe dessinée : taille, sens, pose, couleur et réglages de lumière
function lightLine(l, H){
  const n = v => Math.round(v * 100) / 100, a = (typeof lightOf === 'function' ? lightOf : globalThis.FOX_LIGHT_OF)(l, H), rot = ((a.rot % 180) + 180) % 180;
  const size = a.rond ? `ronde, diamètre ${n(a.long)}` : `${n(a.long)} × ${n(a.larg)} studs` + (a.long === a.larg && rot % 90 === 0 ? '' : `, longueur ${rot === 0 ? 'est-ouest' : rot === 90 ? 'nord-sud' : `tournée de ${n(rot)}° (sens horaire depuis l’axe est-ouest)`}`);
  const pose = {plafond: 'encastrée au plafond', suspendu: `suspendue au plafond par un câble ou une tige fine, à ${n(a.haut)} studs du sol`, mur: `fixée au mur le plus proche, à ${n(a.haut)} studs du sol`, sol: `posée au sol${a.haut ? ` ou sur un support, à ${n(a.haut)} studs` : ''}`}[a.pose];
  const etat = {alerte: ' — éteinte par défaut, s’allume en alerte', clignote: ' — défaillante : clignote de façon irrégulière'}[a.etat] || '';
  return `- Lumière ${l.id} (${a.M.label.toLowerCase()}) centrée en (${n(l.x)}, ${n(l.z)}) : ${size}, ${pose}, Material Neon, couleur ${a.coul}, Brightness ${l.int}, Range ${l.portee}${etat}`;
}
// Ce qui est dessiné dans l'éditeur de salle, tous étages confondus
function drawnCount(floor, r){
  const c = {};
  for(const k of ['cloisons', 'ouvertures', 'fenetres', 'lumieres', 'elements']) c[k] = (floor[k] || []).filter(o => o.salle === r.id).length;
  c.any = c.cloisons + c.ouvertures + c.fenetres + c.lumieres + c.elements > 0;
  return c;
}
function drawnLines(floor, r){
  const n = storeys(r, floor.level).length, low = lowers(r, floor.level).length;
  if(n + low < 2) return drawnStorey(floor, r, 0, '');
  const out = [];
  for(let i = -low; i < n; i++){
    const part = drawnStorey(floor, r, i, ` — ${STOREY_NAME(i)}`);
    out.push(...part);
  }
  return out;
}
// ---------- Forme de la salle : r.contour = [[x, z], ...] en coordonnées locales (0,0 = coin nord-ouest de l'emprise),
// murs droits et à angle droit. Sans contour, la salle est son rectangle r.w × r.h.
function cleanPoly(pts){
  let p = pts.map(([x, z]) => [Math.round(x * 100) / 100, Math.round(z * 100) / 100]);
  for(let again = true; again && p.length > 4;){
    again = false;
    for(let i = 0; i < p.length && p.length > 4; i++){
      const a = p[(i + p.length - 1) % p.length], b = p[i], c = p[(i + 1) % p.length];
      const dup = b[0] === c[0] && b[1] === c[1], line = (a[0] === b[0] && b[0] === c[0]) || (a[1] === b[1] && b[1] === c[1]);
      if(dup || line){ p.splice(i, 1); again = true; break; }
    }
  }
  return p;
}
function roomPoly(r){
  return Array.isArray(r.contour) && r.contour.length >= 4 ? cleanPoly(r.contour) : [[0, 0], [r.w, 0], [r.w, r.h], [0, r.h]];
}
function insideRoom(r, x, z){
  const p = roomPoly(r); let inside = false;
  for(let i = 0, j = p.length - 1; i < p.length; j = i++){
    const [xi, zi] = p[i], [xj, zj] = p[j];
    if((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}
// Contour simple : aucun mur ne croise ni ne touche un mur non voisin, et tous les murs sont droits
function polyOk(pts){
  const p = cleanPoly(pts), n = p.length;
  if(n < 4 || n % 2) return false;
  const E = p.map((a, i) => [a, p[(i + 1) % n]]);
  if(E.some(([a, b]) => a[0] !== b[0] && a[1] !== b[1])) return false;
  const box = ([a, b]) => [Math.min(a[0], b[0]), Math.max(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[1], b[1])];
  for(let i = 0; i < n; i++) for(let j = i + 2; j < n; j++){
    if(i === 0 && j === n - 1) continue;
    const A = box(E[i]), B = box(E[j]);
    if(A[0] <= B[1] && B[0] <= A[1] && A[2] <= B[3] && B[2] <= A[3]) return false;
  }
  return true;
}
// Murs extérieurs réels, avec le côté vers lequel ils regardent (N, S, E, O = vers l'extérieur)
function roomOutline(r){
  const p = roomPoly(r), segs = [];
  let area = 0;
  for(let i = 0; i < p.length; i++){
    const [x1, z1] = p[i], [x2, z2] = p[(i + 1) % p.length];
    area += x1 * z2 - x2 * z1;
    if(x1 === x2 && z1 === z2) continue;
    const mx = (x1 + x2) / 2, mz = (z1 + z2) / 2;
    const side = z1 === z2 ? (insideRoom(r, mx, mz + 0.25) ? 'N' : 'S') : (insideRoom(r, mx + 0.25, mz) ? 'O' : 'E');
    segs.push({side, x1, z1, x2, z2});
  }
  return {segs, area: Math.abs(area) / 2, connected: true, empty: false, pts: p};
}
function roomGrid(r){
  const p = roomPoly(r);
  const xs = [...new Set(p.map(q => q[0]))].sort((a, b) => a - b), zs = [...new Set(p.map(q => q[1]))].sort((a, b) => a - b);
  const inside = (i, j) => i >= 0 && j >= 0 && i < xs.length - 1 && j < zs.length - 1 && insideRoom(r, (xs[i] + xs[i + 1]) / 2, (zs[j] + zs[j + 1]) / 2);
  return {xs, zs, inside};
}
const isShaped = r => roomPoly(r).length > 4;
function shapeName(r){
  const n = roomPoly(r).length;
  return n <= 4 ? 'rectangulaire' : n === 6 ? 'en L' : n === 8 ? 'en U, en T ou en escalier' : `à ${n} angles`;
}

// Arc d'ellipse inscrit dans le rectangle d'un élément. Angles en degrés : 0 = nord, 90 = est (sens horaire).
// ep : épaisseur de la bande ; vide ou trop grande = secteur plein (part de disque).
function arcGeom(e){
  const rx = e.w / 2, ry = e.d / 2, cx = e.x + rx, cz = e.z + ry;
  let a0 = Number(e.a0 ?? -90), a1 = Number(e.a1 ?? 90); while(a1 <= a0) a1 += 360;
  const span = Math.min(360, a1 - a0), ep = e.ep > 0 && e.ep < Math.min(rx, ry) ? e.ep : 0;
  return {rx, ry, cx, cz, a0, a1: a0 + span, span, ep};
}
function arcPath(e, ox = 0, oz = 0){
  const g = arcGeom(e), rad = a => a * Math.PI / 180, a1 = g.span >= 360 ? g.a0 + 359.99 : g.a1, big = g.span > 180 ? 1 : 0;
  const pt = (rx, ry, a) => `${(ox + g.cx + rx * Math.sin(rad(a))).toFixed(2)} ${(oz + g.cz - ry * Math.cos(rad(a))).toFixed(2)}`;
  const out = `M ${pt(g.rx, g.ry, g.a0)} A ${g.rx} ${g.ry} 0 ${big} 1 ${pt(g.rx, g.ry, a1)}`;
  if(!g.ep) return `${out} L ${ox + g.cx} ${oz + g.cz} Z`;
  const irx = g.rx - g.ep, iry = g.ry - g.ep;
  return `${out} L ${pt(irx, iry, a1)} A ${irx} ${iry} 0 ${big} 0 ${pt(irx, iry, g.a0)} Z`;
}
const STOREY_NAME = i => i === 0 ? 'rez-de-chaussée' : i < 0 ? `sous-sol ${-i}` : `étage ${i}`;
function drawnStorey(floor, r, et, suffix){
  const mine = k => (floor[k] || []).filter(o => o.salle === r.id && (o.et || 0) === et);
  const a = {murs: mine('cloisons'), portes: mine('ouvertures'), fenetres: mine('fenetres'), lumieres: mine('lumieres'), elements: mine('elements')};
  if(!Object.values(a).some(x => x.length)) return [];
  const n = v => Math.round(v * 100) / 100;
  const L = a.murs.length + a.portes.length + a.fenetres.length === 0 ? [] : ['', `CLOISONS, PORTES ET FENÊTRES DESSINÉES${suffix} (X vers l’est et Z vers le sud depuis le coin nord-ouest intérieur, en studs)`];
  const wall = ref => {
    const outer = {N: [0, 0, r.w, 0], S: [0, r.h, r.w, r.h], O: [0, 0, 0, r.h], E: [r.w, 0, r.w, r.h]}[ref];
    const m = !outer && (a.murs || []).find(w => w.id === ref); if(!outer && !m) return null;
    const [x1, z1, x2, z2] = outer || [m.x1, m.z1, m.x2, m.z2], len = Math.hypot(x2 - x1, z2 - z1) || 1;
    return {x1, z1, ux: (x2 - x1) / len, uz: (z2 - z1) / len};
  };
  for(const m of a.murs || []){
    const len = n(Math.hypot(m.x2 - m.x1, m.z2 - m.z1));
    L.push(`- Cloison ${m.id} : de (${n(m.x1)}, ${n(m.z1)}) à (${n(m.x2)}, ${n(m.z2)}), longueur ${len}, épaisseur ${m.ep ?? 1}, ${m.h ? `hauteur ${m.h}` : 'du sol au plafond'}, Material ${m.mat || 'Concrete'}${m.coul ? `, couleur ${m.coul}` : ''}`);
  }
  for(const d of a.portes || []){
    const w = wall(d.mur); if(!w) continue;
    const c = {x: n(w.x1 + w.ux * d.pos), z: n(w.z1 + w.uz * d.pos)};
    const ml = d.modele && modelLine(d.modele);
    L.push(`- Porte ${d.id} : dans ${WALL_NAME[d.mur] || 'la cloison ' + d.mur}, centrée en (${c.x}, ${c.z}), ${ml ? 'modèle « ' + ml + ' »' : `${d.l} de large × ${d.h} de haut`}, ${d.type}${d.acces ? `, accès ${d.acces}` : ''}`);
  }
  for(const f of a.fenetres){
    const w = wall(f.mur); if(!w) continue;
    const c = {x: n(w.x1 + w.ux * f.pos), z: n(w.z1 + w.uz * f.pos)};
    L.push(`- Fenêtre ${f.id} (${WIN_NAME[f.type] || f.type}) : dans ${WALL_NAME[f.mur] || 'la cloison ' + f.mur}, centrée en (${c.x}, ${c.z}), ${f.l} de large × ${f.h} de haut, bas de la vitre à ${f.alt} du sol${f.type === 'blindee' || f.type === 'observation' ? ', vitre épaisse (Glass, Transparency 0.3) avec cadre métal' : ''}`);
  }
  if(a.lumieres.length){
    L.push('', `ÉCLAIRAGE DESSINÉ${suffix} (chaque lampe à cet endroit, à ces dimensions vues de dessus : remplace l’éclairage générique)`);
    const H = et < 0 ? lowers(r, floor.level)[-et - 1] : storeys(r, floor.level)[et];
    for(const l of a.lumieres) L.push(lightLine(l, H));
  }
  if(a.elements.length){
    L.push('', `ÉLÉMENTS DESSINÉS${suffix} (rectangle : coin nord-ouest et taille ; rond et arc : centre et rayon ; posé au sol)`);
    for(const e of a.elements){
      const what = e.nom ? `${EL_NAME[e.type] || e.type} « ${e.nom} »` : (EL_NAME[e.type] || e.type);
      const pg = e.type === 'parking' && e.w && e.d && e.forme !== 'rond' && e.forme !== 'arc' ? parkingGeom(e) : null;
      const extra = pg ? ` : ${pg.total} place(s) de ${n(pg.pl)} studs de large et ${n(pg.depth)} de profondeur, ${pg.rows === 2 ? `2 rangées dos à dos de ${pg.perRow}` : `1 rangée de ${pg.perRow}`}, ${pg.ang === 90 ? 'droites' : `en épi à ${pg.ang}° (lignes inclinées)`}, alignées ${pg.horiz ? 'd’ouest en est' : 'du nord au sud'}, entrée côté ${pg.side}`
          + `${e.num ? ` ; numéros ${e.num} à ${Number(e.num) + pg.total - 1} peints au sol à l’entrée de chaque place` : ''}${e.res ? ` ; réservées : ${e.res}` : ''}`
          + ` ; marquage au sol seulement (lignes blanches de 0.5 stud, Material SmoothPlastic RGB 235, 235, 230, épaisseur 0.1), aucun volume`
          + `\n  Lignes à peindre (début → fin) : ${pg.lines.map(l => `(${n(l[0])}, ${n(l[1])}) → (${n(l[2])}, ${n(l[3])})`).join(' ; ')}`
        : e.type === 'escalier' ? `, monte de ${e.h} studs vers le ${DIR_NAME[e.dir || 'N']}, marches de 1 stud de haut` : e.type === 'pilier' ? `, ${e.h ? 'hauteur ' + e.h : 'du sol au plafond'}` : `, hauteur ${e.h}`;
      if(e.forme === 'arc'){
        const g = arcGeom(e), circ = g.rx === g.ry, R = circ ? n(g.rx) : `${n(g.rx)} × ${n(g.ry)} (arc d’ovale)`;
        const seg = Math.max(3, Math.ceil(g.span / 10)), step = g.span / seg, mid = (g.rx + g.ry) / 2 - (g.ep ? g.ep / 2 : 0);
        L.push(`- ${what} ${e.id} (arc) : centre (${n(g.cx)}, ${n(g.cz)}), rayon extérieur ${R} studs, de ${n(g.a0)}° à ${n(g.a1)}° (${n(g.span)}°, 0° = nord, sens horaire)${g.ep ? `, bande de ${n(g.ep)} studs d’épaisseur` : ', plein (part de disque)'}${extra}`);
        L.push(g.ep
          ? `  Construction : ${seg} Parts droits de ${n(2 * mid * Math.sin(step * Math.PI / 360) + 0.2)} studs de long et ${n(g.ep)} d’épaisseur, centrés sur le rayon ${n(mid)}, tournés de ${n(step)}° l’un après l’autre, joints sans trou`
          : `  Construction : ${seg} parts de ${n(step)}° (Wedge ou CornerWedge) rayonnant depuis le centre, ou un Cylinder de ${n(2 * g.rx)} studs de diamètre coupé en suivant l’arc`);
      } else if(e.forme === 'rond'){
        const c = `centre (${n(e.x + e.w / 2)}, ${n(e.z + e.d / 2)})`;
        L.push(`- ${what} ${e.id} (rond) : ${c}, ${e.w === e.d ? `cylindre de ${n(e.w)} studs de diamètre` : `ovale de ${n(e.w)} × ${n(e.d)} studs (cylindre étiré)`}${extra} — Part de forme Cylinder tourné de 90° pour que son axe soit vertical`);
      } else L.push(`- ${what} ${e.id} : coin (${n(e.x)}, ${n(e.z)}), ${n(e.w)} × ${n(e.d)} studs${extra}`);
    }
  }
  return L;
}

// Règles de propreté : ce qui rend un build « brouillon » et doit être évité
const CLEAN_RULES = [
  'Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.',
  'Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).',
  'Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.',
  'Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.',
  'Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).',
  'Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.',
  'Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.',
];

// Pièces intérieures à cloisonner (salles dans la salle), selon l’aménagement et la surface
function innerRooms(r){
  const A = r.w * r.h, n = (per, min, max) => Math.max(min, Math.min(max, Math.round(A / per)));
  switch(r.interior){
    case 'offices':  return `${n(1800, 2, 8)} bureaux fermés d’environ 10 × 12 studs desservis par un couloir intérieur de 6 studs`;
    case 'meeting':  return '1 salle principale + 1 petite pièce annexe (archives ou bureau) d’environ 12 × 12 studs';
    case 'desk':     return '1 hall + 1 pièce arrière réservée au personnel d’environ 15 × 12 studs';
    case 'barracks': return `1 chambrée ou zone casiers + 1 bloc sanitaires (douches et toilettes) d’environ ${Math.round(r.w / 3)} × 15 studs`;
    case 'lockers':  return '1 vestiaire + 1 bloc douches et sanitaires d’environ 20 × 15 studs';
    case 'medical':  return `${n(1200, 3, 8)} boxes de soins d’environ 10 × 10 studs + 1 réserve fermée`;
    case 'surgical': return '1 salle d’opération d’environ 25 × 25 studs, 1 sas de lavage, 1 salle de réveil';
    case 'lab':      return '1 laboratoire principal + 1 pièce de confinement d’échantillons vitrée d’environ 12 × 12 studs';
    case 'chamber':  return '1 cellule de confinement, 1 couloir de service / observation, 1 sas d’entrée de la cellule';
    case 'cells':    return `${n(700, 6, 24)} cellules d’environ 8 × 10 studs de part et d’autre d’une allée, 1 poste de surveillance vitré`;
    case 'brig':     return `${n(1500, 3, 8)} cellules d’environ 8 × 8 studs, 1 pièce de fouille`;
    case 'interrog': return '2 salles d’interrogatoire d’environ 12 × 12 studs + 1 salle d’observation commune';
    case 'armory':   return '1 zone de distribution + 1 réserve fermée aux murs renforcés';
    case 'cafe':     return '1 grande salle + 1 cuisine fermée avec passe-plat';
    case 'crates':   return '1 grand volume de stockage + 1 bureau de quai d’environ 12 × 10 studs';
    case 'control':  return '1 salle de contrôle unique (pas de sous-pièce)';
    case 'reactor':  return '1 puits du réacteur, 1 coursive périphérique, 1 salle de contrôle vitrée';
    case 'arena':    return '1 arène, 1 galerie d’observation en hauteur, 1 sas d’accès';
    case 'bunker':   return '1 grand abri + 1 bloc sanitaires + 1 réserve';
    case 'range':    return '1 pas de tir + 1 zone de tir découpée en couloirs';
    case 'gate':     return '1 guérite de contrôle vitrée';
    case 'tower':    return '1 base fermée + 1 plateforme haute';
    default:         return 'aucune : volume unique';
  }
}

const CAT_LABEL = {admin:'Administration / Personnel', cdc:'Classe-D', heavy:'Confinement lourd (Keter)', hook:'Extension future', lab:'Recherche',
  light:'Confinement léger (Safe)', log:'Logistique', med:'Médical', medium:'Confinement moyen (Euclide)', sec:'Sécurité', surf:'Surface', tech:'Technique'};
const DEFAULT_HEIGHT = {heavy: 24, medium: 18, light: 16, tech: 18, surf: 18};
const DOOR_W = {STD:6, BADGE:6, SECURE:7, MED:8, CONT:8, CELL:6, TECH:6};
// Modèles de portes (data/common.js) : globaux du navigateur, ou fournis par les outils Node
const doorModels = () => typeof DOOR_MODELS !== 'undefined' ? DOOR_MODELS : globalThis.FOX_DOOR_MODELS || {};
const roomModelOf = r => typeof roomDoorModel === 'function' ? roomDoorModel(r) : globalThis.FOX_ROOM_DOOR_MODEL ? globalThis.FOX_ROOM_DOOR_MODEL(r) : null;
const cpModelOf = d => typeof checkpointModel === 'function' ? checkpointModel(d) : globalThis.FOX_CHECKPOINT_MODEL ? globalThis.FOX_CHECKPOINT_MODEL(d) : null;
const OPP_SIDE = {nord: 'sud', sud: 'nord', est: 'ouest', ouest: 'est'};
const modelLine = k => { const m = doorModels()[k]; return m ? `${m.label} ${m.w} × ${m.h} studs${m.pw ? ` (passage ${m.pw} × ${m.ph})` : ''}` : null; };

// Altitudes des niveaux (Y du sol fini, en studs) et hauteur libre sous dalle, calculées depuis les salles :
// chaque niveau est aussi haut que sa salle la plus haute (étages compris) et que les sous-sols qui y
// descendent depuis le niveau du dessus. Ajouter un étage à une salle du −2 abaisse donc le −2 et le −3.
// Dalle entre deux niveaux : 2 studs.
const SLAB = 2;
const MIN_CLEAR = 16;   // hauteur sous dalle minimale d'un niveau (couloirs)
const LEVEL_LABEL = {'0': 'Surface', '-1': 'Niveau −1', '-2': 'Niveau −2', '-3': 'Niveau −3', 'mtf': 'Complexe MTF (surface)'};
// Les étages de la carte : globaux du navigateur, ou fournis par les outils Node (globalThis.FOX_FLOORS)
function levelFloors(){
  if(globalThis.FOX_FLOORS) return globalThis.FOX_FLOORS;
  const out = [];
  if(typeof FLOORS !== 'undefined') out.push(...FLOORS);
  if(typeof MTF_FLOOR !== 'undefined') out.push(MTF_FLOOR);
  return out;
}
function computeLevels(floors = levelFloors()){
  const by = new Map(floors.map(f => [String(f.level), f]));
  const tallest = f => Math.max(0, ...(f ? f.rooms : []).filter(r => r.cat !== 'hook').map(r => briefHeight(r, f.level)));
  const deepest = f => Math.max(0, ...(f ? f.rooms : []).map(r => lowers(r, f.level).reduce((a, b) => a + b, 0)));
  const out = {};
  let floorY = 0, above = null;
  for(const k of ['0', '-1', '-2', '-3']){
    const f = by.get(k);
    const clear = Math.max(MIN_CLEAR, tallest(f), above ? deepest(above) - SLAB : 0);
    if(above) floorY -= SLAB + clear;
    out[k] = {floor: floorY, clear, label: LEVEL_LABEL[k]};
    above = f;
  }
  out.mtf = {floor: 0, clear: Math.max(MIN_CLEAR, tallest(by.get('mtf'))), label: LEVEL_LABEL.mtf};
  return out;
}
const LEVELS = new Proxy({}, {get: (_, k) => computeLevels()[k], ownKeys: () => Reflect.ownKeys(computeLevels()),
  getOwnPropertyDescriptor: (_, k) => ({enumerable: true, configurable: true, value: computeLevels()[k]})});
// Hauteur minimale des chambres de confinement (elles doivent rester imposantes)
const MIN_HEIGHT = {light: 20, medium: 24, heavy: 28};

// Étages d'une salle (éditeur de salle) : r.etages = hauteur de chaque étage, du bas vers le haut.
// À ciel ouvert (r.ciel, en surface seulement) : un seul niveau, sans toit.
const canOpenSky = level => String(level) === '0' || level === 'mtf';
// parking, héliport, portail : à ciel ouvert par défaut, sauf si on choisit « Couverte » (ciel: false)
const isSky = (r, level) => !!(r.ciel ?? OPEN_AIR.has(r.interior)) && canOpenSky(level);
function storeys(r, level){
  if(isSky(r, level) || !Array.isArray(r.etages) || !r.etages.length) return [baseHeight(r, level)];
  return r.etages;
}
// Sous-sols : r.sous = hauteur de chaque sous-sol, du haut vers le bas. Ils descendent dans l'espace du niveau
// du dessous, qui doit être libre sous l'emprise de la salle (aucune salle, aucun couloir).
function lowers(r, level){ return isSky(r, level) || !Array.isArray(r.sous) ? [] : r.sous; }
const LEVEL_BELOW = {'0': '-1', '-1': '-2', '-2': '-3'};
// Profondeur possible : jusqu'au sol du niveau du dessous (au −3 et au complexe MTF, rien en dessous)
// (avec un niveau dessous, il s'abaisse pour les laisser passer ; sinon 40 studs au plus)
function maxDepth(level){
  return LEVEL_BELOW[String(level)] ? Infinity : 40;
}
// Salles tournées (room-doors.js) : global dans le navigateur, module dans les outils Node
const geo = () => typeof toLocal === 'function' ? {toLocal, toWorld, roomBox} : require('./room-doors.js');
// Ce qui se trouve sur le plan du dessous, sous l'emprise de la salle
function blockersBelow(room, below){
  if(!below) return [];
  const {roomBox} = geo(), r = roomBox(room);
  const hit = (x1, y1, x2, y2) => x1 < r.x + r.w && x2 > r.x && y1 < r.y + r.h && y2 > r.y;
  const out = below.rooms.filter(q => { const b = roomBox(q); return hit(b.x, b.y, b.x + b.w, b.y + b.h); }).map(q => 'la salle ' + (q.code || q.id));
  for(const c of below.corridors || []){
    const pts = [], re = /([MLHVZmlhvz])([^MLHVZmlhvz]*)/g; let m, x = 0, y = 0, sx = 0, sy = 0;
    const segs = [];
    while((m = re.exec(c.d || ''))){
      const n = m[2].trim().split(/[\s,]+/).filter(Boolean).map(Number), cmd = m[1], rel = cmd === cmd.toLowerCase();
      const C = cmd.toUpperCase();
      if(C === 'Z'){ segs.push([x, y, sx, sy]); x = sx; y = sy; continue; }
      if(C === 'H'){ for(const v of n){ const nx = rel ? x + v : v; segs.push([x, y, nx, y]); x = nx; } continue; }
      if(C === 'V'){ for(const v of n){ const ny = rel ? y + v : v; segs.push([x, y, x, ny]); y = ny; } continue; }
      for(let i = 0; i + 1 < n.length; i += 2){
        const nx = rel ? x + n[i] : n[i], ny = rel ? y + n[i + 1] : n[i + 1];
        if(C === 'M' && i === 0){ x = sx = nx; y = sy = ny; continue; }
        segs.push([x, y, nx, ny]); x = nx; y = ny;
      }
    }
    const w = (c.w || 10) / 2;
    if(segs.some(([a, b, e, f]) => hit(Math.min(a, e) - w, Math.min(b, f) - w, Math.max(a, e) + w, Math.max(b, f) + w))){ out.push('un couloir'); }
  }
  return [...new Set(out)];
}
function briefHeight(r, level){ return storeys(r, level).reduce((a, b) => a + b, 0); }
function baseHeight(r, level){
  const m = String(r.dim || '').match(/(\d+)\s*×\s*(\d+)\s*×\s*(\d+)/);
  let h = m ? +m[3] : (DEFAULT_HEIGHT[r.cat] || 15);
  return Math.max(h, MIN_HEIGHT[r.cat] || 0);
}

// Texte de la fiche. purpose : texte « à quoi sert » ; doors : portes de la salle (room-doors.js) ;
// typeOf : roomDoorType ; checkpoints : portes du plan (badges)
function buildRoomBrief(floor, r, {purpose, doors = [], typeOf, checkpoints = []} = {}){
  const H = briefHeight(r, floor.level), lvl = floor.level === 'mtf' ? 'Complexe MTF (extérieur)' : `Niveau ${floor.level}`;
  const name = r.name.replace(/\n/g, ' ');
  const L = [];
  L.push(`SALLE ${r.code || r.id} — ${name.replace(new RegExp('^' + (r.code || r.id).replace(/[-.]/g, '\\$&') + '\\s*·\\s*'), '')}`);
  L.push(`${lvl}${r.secteur ? ' · secteur ' + r.secteur : ''} · ${CAT_LABEL[r.cat] || r.cat} · accès ${r.clr || 'libre'}`);
  L.push('');
  L.push('RÔLE');
  L.push(r.role || purpose || '');
  if(r.fiche){ L.push(''); L.push('CONSIGNES DE L’ÉQUIPE (prioritaires sur le reste de la fiche)'); L.push(r.fiche); }
  const sky = isSky(r, floor.level), open = sky, ST = storeys(r, floor.level);
  L.push('');
  const DC = drawnCount(floor, r);
  if(DC.any){
    L.push('AMÉNAGEMENT (dessiné dans l’éditeur de salle)');
    L.push('Construire exactement ce qui est dessiné dans les sections « DESSINÉ » plus bas, aux coordonnées données, et rien d’autre : pas de cloison, pièce, escalier ou estrade en plus.');
    L.push(`Dessiné : ${DC.cloisons} cloison(s), ${DC.ouvertures} porte(s) intérieure(s), ${DC.fenetres} fenêtre(s), ${DC.lumieres} lumière(s), ${DC.elements} élément(s).`);
  } else {
    L.push('CE QU’ON Y TROUVE (organisation, sans mobilier)');
    L.push(INTERIOR_ZONES[r.interior] || INTERIOR_ZONES.none);
    L.push(`Pièces à cloisonner : ${innerRooms(r)}.`);
  }
  L.push('');
  if(r.angle){
    L.push(`ORIENTATION : bâtiment tourné de ${r.angle}° (sens horaire vu de dessus) autour du centre de son emprise`);
    L.push('- Toutes les cotes et tous les murs de cette fiche (nord, sud, est, ouest) sont donnés bâtiment droit, avant rotation.');
    L.push(`- Construire droit, regrouper dans un Model, puis le tourner autour de son centre : Orientation Y = ${-r.angle} (Z vers le sud, X vers l’est). Centre sur le plan : (${Math.round((r.x + r.w / 2) * 10) / 10}, ${Math.round((r.y + r.h / 2) * 10) / 10}).`);
    L.push('');
  }
  if(isShaped(r)){
    const O = roomOutline(r), nm = {N: 'nord', S: 'sud', E: 'est', O: 'ouest'};
    L.push(`FORME DE LA SALLE : ${shapeName(r)} (pas un simple rectangle)`);
    L.push(`Contour (coin nord-ouest de l’emprise ${r.w} × ${r.h} = 0, 0) : ${O.pts.map(([x, z]) => `(${x}, ${z})`).join(' → ')}`);
    L.push(`Surface au sol réelle : ${Math.round(O.area)} studs² (emprise ${r.w * r.h}). Hors de ce contour : ni sol, ni murs, ni plafond.`);
    L.push(`Murs extérieurs réels (épaisseur 2 studs, côté extérieur indiqué) — ${O.segs.length} pans :`);
    for(const g of O.segs) L.push(`- mur ${nm[g.side]} de (${g.x1}, ${g.z1}) à (${g.x2}, ${g.z2}), ${Math.abs(g.x2 - g.x1) + Math.abs(g.z2 - g.z1)} studs`);
    L.push('Chaque angle rentrant reçoit un pilastre comme les angles saillants ; plafond, corniche et plinthe suivent ce contour.', '');
  }
  const st = CAT_STYLE[r.cat] || CAT_STYLE.tech;
  L.push('AMBIANCE');
  L.push(`- Couleur du secteur : ${st.color} (${st.hex}) ; ${r.amb && Object.keys(r.amb).length ? 'matériaux et couleurs réglés par l’équipe : voir « FINITIONS DÉTAILLÉES », qui priment sur le style général' : `murs : ${st.walls} ; éclairage : ${st.light}`}`);
  L.push(`- Signalétique : code « ${r.code || r.id} » et accès « ${r.clr || 'libre'} » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur`);
  L.push('');
  for(const x of sky && OPEN_AIR.has(r.interior) ? openAirLines(r) : sky ? skyLines(r) : finishLines(r, ST.length + lowers(r, floor.level).length > 1 ? ST[0] : H)){
    if(DC.lumieres && /^- Éclairage/.test(x)){ L.push('- Éclairage : uniquement les lumières dessinées (section « ÉCLAIRAGE DESSINÉ »), modèle, taille et pose indiqués pour chacune'); continue; }
    L.push(x);
  }
  if(!open && ST.length + lowers(r, floor.level).length > 1) L.push('- Étages et sous-sols : mêmes finitions à chacun, mesures ci-dessus données pour le rez-de-chaussée ; corniche et réglettes sous chaque plafond, à la hauteur de l’étage');
  L.push('');
  L.push(open ? 'DIMENSIONS (en studs)' : 'DIMENSIONS (intérieures, en studs)');
  L.push(`- Emprise : ${r.w} (est-ouest) × ${r.h} (nord-sud), soit ${r.w * r.h} studs²${open ? ' : surface au sol à ciel ouvert, pas un bâtiment' : ''}`);
  const LOW = lowers(r, floor.level);
  if(LOW.length){
    const below = LEVEL_BELOW[String(floor.level)];
    L.push(`- ${LOW.length} sous-sol${LOW.length > 1 ? 's' : ''} sous la salle, même emprise : ${LOW.map((h, i) => `sous-sol ${i + 1} ${h}`).join(', ')} (${LOW.reduce((a, b) => a + b, 0)} studs)`);
    if(below) L.push(`- Ils descendent dans l’espace du ${LEVELS[below].label} : rien d’autre n’y est construit sous l’emprise ; dalle pleine de 1 stud entre chaque sous-sol`);
  }
  if(!open && ST.length > 1){
    L.push(`- ${ST.length} étages dans la salle, ${H} studs en tout : ${ST.map((h, i) => `${STOREY_NAME(i)} ${h}`).join(', ')}`);
    L.push('- Entre deux étages : un plancher plein de 1 stud, pris dans le haut de l’étage du dessous ; trémies seulement au-dessus des escaliers dessinés');
  } else if(!open) L.push(`- Hauteur sous plafond : ${H}`);
  if(!open) L.push(`- Murs : 2 à 3 studs d’épaisseur${['light','medium','heavy','cdc'].includes(r.cat) ? ' (3 à 4 studs, béton blindé)' : ''} ; dalle de sol et plafond pleins`);
  L.push(`- Position sur le plan : coin nord-ouest en (${r.x}, ${r.y}), coin sud-est en (${r.x + r.w}, ${r.y + r.h})`);
  const LV = LEVELS[String(floor.level)];
  if(LV){
    L.push('');
    L.push('ALTITUDES (axe Y de Roblox, en studs)');
    L.push(`- Sol fini de la salle : Y = ${LV.floor} (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)`);
    if(sky && !OPEN_AIR.has(r.interior)) L.push('- Pas de plafond : zone à ciel ouvert.');
    else if(open) L.push('- Pas de plafond : seuls les petits bâtiments listés ont un toit.');
    else {
      { let y = LV.floor; LOW.forEach((h, i) => { y -= h; L.push(`- Sol du sous-sol ${i + 1} : Y = ${y}`); }); }
      if(ST.length > 1){ let y = LV.floor; ST.forEach((h, i) => { if(i) L.push(`- Sol de l’${STOREY_NAME(i)} : Y = ${y}`); y += h; }); }
      L.push(`- Plafond de la salle : Y = ${LV.floor + H}`);
    }
    if(floor.level !== 0 && floor.level !== 'mtf'){
      L.push(`- Dessous de la dalle du niveau supérieur : Y = ${LV.floor + LV.clear} ; dalle de ${SLAB} studs jusqu’à Y = ${LV.floor + LV.clear + SLAB}`);
      if(LV.clear > H) L.push(`- Vide technique de ${LV.clear - H} studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle`);
    }
    L.push('- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.');
  }
  L.push('');
  L.push('OUVERTURES');
  if(r.passage && r.sas){
    const segsOf = typeof parseCorridorSegments === 'function' ? parseCorridorSegments : globalThis.FOX_SEGS, openOf = typeof passageOpenings === 'function' ? passageOpenings : globalThis.FOX_PASSAGE;
    const ops = segsOf && openOf ? openOf(r, segsOf(floor)) : [];
    const sm = typeof sasModel === 'function' ? sasModel : globalThis.FOX_SAS_MODEL;
    const ml = modelLine(sm ? sm(r, Math.min(...ops.map(o => o.w), Infinity)) : 'AIRLOCK_S');
    L.push(`- SAS : le couloir traverse la salle ; un passage ouvert (sans porte) sur chaque mur où il arrive, de la largeur du couloir`);
    for(const o of ops) L.push(`  - mur ${o.side}, passage de ${o.w} studs centré ${o.side === 'nord' || o.side === 'sud' ? `à ${Math.round(o.x - r.x)} studs du coin ouest` : `à ${Math.round(o.y - r.y)} studs du coin nord`}`);
    L.push('- Les portes du sas sont sur les cloisons intérieures (voir le plan dessiné) : une seule ouverte à la fois, lecteur de badge et bouton d’ouverture près de chaque porte');
  } else if(r.passage) L.push(`- Salle traversée par le couloir : une ouverture sur chaque mur où arrive le couloir${doors.length ? ', fermée par une porte aux endroits ci-dessous' : ''}.`);
  const t = typeOf ? typeOf(r) : 'STD';
  doors.forEach((d, i) => {
    const along = isShaped(r) ? `en (${Math.round(d.x - r.x)}, ${Math.round(d.y - r.y)})` : d.side === 'nord' || d.side === 'sud' ? `à ${Math.round(d.x - r.x)} studs du coin ouest` : `à ${Math.round(d.y - r.y)} studs du coin nord`;
    // de l'autre côté : une salle collée, sinon le couloir (la porte est sur le vrai mur, même en retrait)
    const o = {nord:[d.x, d.y - 4], sud:[d.x, d.y + 4], ouest:[d.x - 4, d.y], est:[d.x + 4, d.y]}[d.side];
    const world = geo().toWorld(r, o[0], o[1]);
    const other = floor.rooms.find(q => { if(q === r) return false; const [x, y] = geo().toLocal(q, ...world); return x >= q.x && x <= q.x + q.w && y >= q.y && y <= q.y + q.h; });
    const atOf = typeof doorModelAt === 'function' ? doorModelAt : globalThis.FOX_DOOR_MODEL_AT;
    const ml = modelLine(atOf ? atOf(r, d, typeOf) : roomModelOf(r));
    L.push(`- ${i === 0 ? 'Porte principale' : 'Porte'} mur ${d.side}, centrée ${along} : ${ml ? 'modèle « ' + ml + ' »' : `${DOOR_W[t] || 6} × ${t === 'CONT' || t === 'SECURE' ? 10 : 9} studs`} (${t}), donne sur ${other ? 'la salle ' + (other.code || other.id) : 'le couloir'}`);
  });
  for(const c of checkpoints){
    const [px, py] = geo().toLocal(r, c.x, c.y), onWall = px >= r.x - 6 && px <= r.x + r.w + 6 && py >= r.y - 6 && py <= r.y + r.h + 6;
    if(onWall){ const ml = modelLine(cpModelOf(c)); L.push(`- Contrôle « ${c.name || c.badge} » dans un mur de la salle : badge ${c.clr} (${c.type})${ml ? ', modèle « ' + ml + ' »' : ''}`); }
  }
  // portes de liaison vers une salle collée (sans couloir)
  const linksOf = typeof roomLinks === 'function' ? roomLinks : globalThis.FOX_ROOM_LINKS;
  const LK = linksOf ? linksOf(floor).filter(l => !l.err && (l.a === r || l.b === r)) : [];
  for(const l of LK){
    const o = l.a === r ? l.b : l.a, side = l.a === r ? l.side : OPP_SIDE[l.side];
    const along = side === 'nord' || side === 'sud' ? `à ${Math.round(l.x - r.x)} studs du coin ouest` : `à ${Math.round(l.y - r.y)} studs du coin nord`;
    L.push(`- Porte de liaison mur ${side}, centrée ${along} : modèle « ${modelLine(l.modele)} », donne directement dans la salle ${o.code || o.id} (sans couloir)`);
  }
  if(!doors.length && !LK.length && !r.passage) L.push('- Aucune porte calculée (emplacement réservé).');
  for(const x of drawnLines(floor, r)) L.push(x);
  // salles collées : murs mitoyens
  const near = r.angle ? [] : floor.rooms.filter(o => o !== r && !o.angle && o.x <= r.x + r.w + 2 && o.x + o.w >= r.x - 2 && o.y <= r.y + r.h + 2 && o.y + o.h >= r.y - 2)
    .map(o => `${o.code || o.id} (${o.name.replace(/\n/g, ' ')})`);
  if(near.length){ L.push(''); L.push('MURS MITOYENS'); L.push('- Collée à : ' + near.join(', ')); }
  L.push('');
  L.push('RÈGLES DE PROPRETÉ');
  for(const x of CLEAN_RULES) if(!open || !/murs vont du sol|pilastre|Luminaires fins|plafond sombre/.test(x)) L.push('- ' + x);
  L.push('');
  L.push('CONSIGNE');
  if(open) L.push('Construire la dalle au sol et uniquement les éléments listés, aux tailles indiquées, sans couvrir la zone. Respecter strictement l’emprise et les dimensions.');
  else if(DC.any) L.push('Construire la structure : sol, murs, plafond, puis exactement les cloisons, portes, fenêtres, lumières et éléments dessinés, aux positions et dimensions données, avec les matériaux et la couleur du secteur. Ne rien inventer en plus : pas d’autre mobilier que les éléments dessinés, le reste sera ajouté ensuite.');
  else L.push('Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.');
  return L.join('\n');
}

// ── Noyaux verticaux (escaliers / ascenseurs alignés sur tous les niveaux) ──
const CORE_SIZE = 56;   // taille par défaut ; chaque noyau peut avoir sa propre « size »
const coreSize = c => c?.size || CORE_SIZE;
const CORE_LAYOUT = {
  A: 'Double escalier large (deux volées de 10 studs côte à côte) sur la moitié sud de la cage, deux gaines d’ascenseur de 10 × 10 studs côte à côte au nord, palier commun de 12 studs de profondeur devant les ouvertures.',
  B: 'Escalier large (volée de 10 studs) sur un côté, grande gaine de monte-charge de 20 × 20 studs de l’autre côté pour palettes et matériel lourd, palier renforcé devant le monte-charge.',
  C: 'Escalier tactique (volée de 8 studs, paliers dégagés pour une escouade) et une gaine d’ascenseur prioritaire de 10 × 10 studs, palier de 12 studs avec vue directe sur la porte de contrôle.',
  D: 'Escalier d’évacuation (volée de 8 studs) et gaine technique verticale de 8 × 8 studs (conduits, câbles, ventilation) accessible par une trappe à chaque niveau ; pas d’ascenseur.',
};

// Ouvertures d'un noyau sur un étage : couloirs qui arrivent sur ses faces + contrôles posés dessus
function coreOpenings(floor, core, segs){
  const ox = floor.coreOffset ? floor.coreOffset.x : 0, oy = floor.coreOffset ? floor.coreOffset.y : 0;
  const S = coreSize(core), x0 = core.x + ox - S / 2, y0 = core.y + oy - S / 2, x1 = x0 + S, y1 = y0 + S;
  const out = [];
  const faces = [['nord', x0, y0 - 4, x1, y0 + 2], ['sud', x0, y1 - 2, x1, y1 + 4], ['ouest', x0 - 4, y0, x0 + 2, y1], ['est', x1 - 2, y0, x1 + 4, y1]];
  for(const s of segs){
    const h = s.w / 2, bx0 = Math.min(s.x1, s.x2) - h, bx1 = Math.max(s.x1, s.x2) + h, by0 = Math.min(s.y1, s.y2) - h, by1 = Math.max(s.y1, s.y2) + h;
    for(const [side, fx0, fy0, fx1, fy1] of faces){
      if(bx1 < fx0 || bx0 > fx1 || by1 < fy0 || by0 > fy1) continue;
      const along = side === 'nord' || side === 'sud' ? [Math.max(bx0, x0), Math.min(bx1, x1), x0] : [Math.max(by0, y0), Math.min(by1, y1), y0];
      const w = Math.round(along[1] - along[0]);
      if(w < 8) continue;
      const at = Math.round((along[0] + along[1]) / 2 - along[2]);
      if(!out.some(o => o.side === side && Math.abs(o.at - at) < 6)) out.push({side, at, w});
    }
  }
  const cps = (floor.doors || []).filter(d => d.x >= x0 - 14 && d.x <= x1 + 14 && d.y >= y0 - 14 && d.y <= y1 + 14);
  return {x0, y0, out, cps};
}

function buildCoreBrief(core, floors, parseSegs){
  const L = [];
  L.push(`NOYAU ${core.code} — ${core.label.replace(/^Noyau \w+ · /, '')}`);
  L.push('Cage verticale alignée sur tous les niveaux (Surface, −1, −2, −3) : même position et même emprise à chaque étage.');
  L.push('');
  L.push('RÔLE');
  L.push(core.desc + ' ' + core.rp);
  L.push('');
  L.push('CE QU’ON Y TROUVE (organisation, sans mobilier)');
  L.push(CORE_LAYOUT[core.code] || 'Escalier et gaine verticale.');
  L.push('');
  L.push('DIMENSIONS (intérieures, en studs)');
  L.push(`- Emprise : ${coreSize(core)} × ${coreSize(core)} à chaque niveau, cage continue du niveau le plus bas jusqu’à la surface`);
  L.push(`- Cage continue de Y = ${LEVELS['-3'].floor} (sol du −3) à Y = ${LEVELS['0'].floor + 18} (toit au-dessus du palier Surface)`);
  L.push('- Paliers (sol fini, même altitude que les couloirs du niveau) :');
  const order = ['0', '-1', '-2', '-3'];
  order.forEach((k, i) => {
    const lv = LEVELS[k], up = order[i - 1] ? LEVELS[order[i - 1]] : null;
    const drop = up ? up.floor - lv.floor : 0;
    L.push(`  - ${lv.label} : Y = ${lv.floor}` + (up ? ` (${drop} studs sous le palier du dessus : ${drop} marches de 1 stud, en 2 volées de ${drop / 2} avec un demi-palier à Y = ${lv.floor + drop / 2})` : ''));
  });
  L.push('- Murs : 3 studs, béton plein (cage coupe-feu) ; trémies d’escalier et gaines ouvertes sur toute la hauteur');
  L.push('');
  const cc = {A:['vert sapin','#52B788'], B:['vert olive','#A3E635'], C:['bleu','#60A5FA'], D:['turquoise','#2DD4BF']}[core.code] || ['gris','#94A3B8'];
  L.push('FINITIONS DÉTAILLÉES (paramètres Roblox)');
  L.push(`- Couleur du noyau : ${cc[0]} (${cc[1]})`);
  L.push('- Murs : Material Concrete, RGB 163, 157, 145, avec une bande de 1 stud de haut à 3 studs du sol, Material SmoothPlastic, couleur du noyau, continue sur tous les murs du palier');
  L.push('- Numéro du niveau (0, −1, −2, −3) peint en noir (RGB 20, 20, 20), 8 studs de haut, sur le mur face à l’arrivée de l’escalier ; lettre du noyau à côté dans sa couleur');
  L.push('- Escalier : marches pleines de 1 stud de haut et 1.5 stud de profondeur, limon plein jusqu’au sol (aucun dessous vide visible), demi-palier plein de la largeur de la volée ; nez de marche en bande Neon ou SmoothPlastic jaune (RGB 230, 180, 30) de 0.2 stud');
  L.push('- Garde-corps : muret plein de 3.5 studs en béton côté vide, ou rambarde métallique (Material Metal, RGB 50, 50, 50) avec poteaux tous les 4 studs');
  L.push('- Portes d’ascenseur et portes palières : panneaux Material SmoothPlastic couleur du noyau, encadrement saillant de 1 stud, panneau « SORTIE » Neon vert (RGB 40, 220, 120) au-dessus de la sortie');
  L.push('- Sol : Material Concrete, RGB 150, 146, 138 (jamais noir) ; plafond : RGB 92, 88, 82 ; réglettes Neon encastrées 1 × 5 studs, SurfaceLight Brightness 1.5');
  L.push('');
  L.push('RÈGLES DE PROPRETÉ');
  for(const x of CLEAN_RULES) L.push('- ' + x);
  L.push('');
  L.push('OUVERTURES PAR NIVEAU');
  for(const fl of floors){
    if(fl.hideCores) continue;
    const {x0, y0, out, cps} = coreOpenings(fl, core, parseSegs(fl));
    const lvl = fl.level === 0 ? 'Surface' : 'Niveau ' + fl.level;
    L.push(`${lvl} — coin nord-ouest de la cage en (${x0}, ${y0}) sur le plan de l’étage :`);
    if(!out.length) L.push('  - aucune ouverture (cage fermée à ce niveau, escalier de passage uniquement)');
    for(const o of out){
      const ref = o.side === 'nord' || o.side === 'sud' ? 'du coin ouest' : 'du coin nord';
      const S = coreSize(core), face = {nord: [x0 + o.at, y0], sud: [x0 + o.at, y0 + S], ouest: [x0, y0 + o.at], est: [x0 + S, y0 + o.at]}[o.side];
      const cp = cps.find(d => Math.hypot(d.x - face[0], d.y - face[1]) < 16);
      L.push(`  - face ${o.side}, centrée à ${o.at} studs ${ref}, largeur ${Math.min(o.w, 12)} studs${cp ? ` — contrôle « ${cp.name || cp.badge} » (badge ${cp.clr}, ${cp.type})` : ' — passage libre'}`);
    }
  }
  L.push('');
  L.push('CONSIGNE');
  L.push('Construire la structure complète : cage, escaliers, dalles de palier, trémies, gaines et ouvertures aux bonnes positions, avec les couleurs et l’éclairage indiqués. Ne pas placer de mobilier.');
  return L.join('\n');
}

if(typeof module !== 'undefined') module.exports = {computeLevels, parkingGeom, buildRoomBrief, buildCoreBrief, INTERIOR_ZONES, briefHeight, LEVELS, MATERIALS, ambianceDefaults, roomOutline, roomPoly, polyOk, cleanPoly, insideRoom, isShaped, shapeName};
