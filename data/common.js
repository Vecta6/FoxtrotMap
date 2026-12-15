// Données partagées : palette, types de portes, noyaux, scénarios RP
const PALETTE = {
  admin:  {fill:'#214433', stroke:'#52b788', text:'#e9f7ef'},
  cdc:    {fill:'#6b3c14', stroke:'#f59e0b', text:'#fef3c7'},
  sec:    {fill:'#1d3a5f', stroke:'#60a5fa', text:'#eff6ff'},
  log:    {fill:'#364725', stroke:'#a3e635', text:'#f7fee7'},
  med:    {fill:'#144e56', stroke:'#2dd4bf', text:'#f0fdfa'},
  lab:    {fill:'#3f2e5e', stroke:'#c084fc', text:'#faf5ff'},
  light:  {fill:'#63521f', stroke:'#facc15', text:'#fefce8'},
  medium: {fill:'#6b3315', stroke:'#fb923c', text:'#ffedd5'},
  heavy:  {fill:'#612025', stroke:'#f87171', text:'#fef2f2'},
  tech:   {fill:'#2b3744', stroke:'#94a3b8', text:'#f1f5f9'},
  surf:   {fill:'#25343f', stroke:'#7dd3fc', text:'#f0f9ff'},
  hook:   {fill:'#341a47', stroke:'#c084fc', text:'#f3e8ff', dashed:true},
};

// Portes des salles (calculées par room-doors.js) : type déduit de la salle, forçable avec porteType:'...'
const ROOM_DOOR_TYPES = {
  STD:    {label:'Porte Standard', short:'STD', color:'#94a3b8', bg:'#1e293b', dim:'6 × 9 st',
           spec:'Porte battante ou coulissante simple, ouverte en service normal. Aucun lecteur, ou lecteur L1 pour les locaux du personnel.'},
  BADGE:  {label:'Porte à Badge', short:'BADGE', color:'#38bdf8', bg:'#0c2d48', dim:'6 × 9 st',
           spec:'Porte coulissante verrouillée, lecteur de badge côté couloir, sortie libre côté salle. Se verrouille au confinement du site.'},
  SECURE: {label:'Porte Sécurisée', short:'SÉC', color:'#facc15', bg:'#422006', dim:'7 × 10 st',
           spec:'Porte blindée à lecteur double (badge + code), refermeture automatique, alarme si maintenue ouverte. Réservée aux salles L3 et plus.'},
  MED:    {label:'Porte Médicale', short:'MED', color:'#2dd4bf', bg:'#042f2e', dim:'8 × 9 st (brancard)',
           spec:'Double porte coulissante large pour brancards, ouverture par badge MED ou pédale côté salle. Étanche en cas de quarantaine.'},
  CONT:   {label:'Porte de Confinement', short:'CONF', color:'#f87171', bg:'#450a0a', dim:'8 × 10 st',
           spec:'Porte blindée de chambre de confinement : verrouillage magnétique, ouverture uniquement depuis le pupitre ou par badge du niveau de la chambre. Se scelle lors d’une brèche.'},
  CELL:   {label:'Grille de Détention', short:'GRILLE', color:'#fb923c', bg:'#431407', dim:'6 × 9 st',
           spec:'Grille ou porte à barreaux pilotée par le poste de garde CD. Ouverture centralisée, jamais par badge depuis l’intérieur.'},
  TECH:   {label:'Porte Technique', short:'TECH', color:'#a3e635', bg:'#1a2e05', dim:'6 × 9 st',
           spec:'Porte métallique de local technique, badge ING ou LOG. Utilisée par les ingénieurs et la logistique.'},
};
function roomDoorType(r){
  if(r.porteType && ROOM_DOOR_TYPES[r.porteType]) return r.porteType;
  if(['light','medium','heavy'].includes(r.cat)) return 'CONT';
  if(r.cat === 'cdc') return 'CELL';
  if(r.cat === 'med' || /MED/.test(r.clr || '')) return 'MED';
  if(/ING|LOG/.test(r.clr || '') || ['tech','log'].includes(r.cat)) return 'TECH';
  if(/L[345]/.test(r.clr || '')) return 'SECURE';
  if(/L2/.test(r.clr || '')) return 'BADGE';
  return 'STD';
}

const DOOR_TYPES = {
  CHK: {
    code: 'CHK',
    label: 'Checkpoint & Sas de Contrôle',
    short: 'CHK',
    color: '#38bdf8',
    bg: '#0c2d48',
    dim: 'Passage 10×10 st · Sas complet 18–24 st',
    spec: 'Sas à double porte contrôlé par guichet vitré pare-balles, lecteur de badge des 2 côtés, bouton de verrouillage garde et portiques scanners.'
  },
  GATE: {
    code: 'GATE',
    label: 'Portail Blindé / Barrière Routière',
    short: 'PORT',
    color: '#f59e0b',
    bg: '#451a03',
    dim: 'Chaussée 20–26 st large · Haut. 14–18 st',
    spec: 'Portail routier blindé coulissant (ou barrière levante / double herse) permettant le passage contrôlé des convois blindés et bus CD.'
  },
  AIRLOCK: {
    code: 'AIRLOCK',
    label: 'Sas Double Porte (Airlock)',
    short: 'SAS',
    color: '#a855f7',
    bg: '#2e1065',
    dim: '8–10 × 10 st (×2 portes asservies)',
    spec: 'Sas pressurisé à deux portes blindées asservies : l’une reste obligatoirement verrouillée pendant l’ouverture de l’autre.'
  },
  BLAST: {
    code: 'BLAST',
    label: 'Porte Anti-Souffle (Blast Door)',
    short: 'BLAST',
    color: '#ef4444',
    bg: '#450a0a',
    dim: '10–14 × 10–12 st · Blindage 3–4 st',
    spec: 'Lourde porte anti-souffle hydraulique à verrouillage centralisé (Lockdown / double clé L4–L5) pour brèches Keter et bunkers.'
  },
  FRET: {
    code: 'FRET',
    label: 'Porte Fret / Rideau Industriel',
    short: 'FRET',
    color: '#a3e635',
    bg: '#1a2e05',
    dim: '14–18 × 12 st (largeur palettes/cages)',
    spec: 'Grande porte sectionnelle ou rideau métallique motorisé à badge Logistique/Sécurité pour chariots, caisses et cages SCP.'
  },
  KEYCARD: {
    code: 'KEYCARD',
    label: 'Porte Blindée à Badge',
    short: 'BADGE',
    color: '#60a5fa',
    bg: '#172554',
    dim: '8–10 × 10 st · Cadre acier',
    spec: 'Porte coulissante simple ou double à lecteur de badge dédié (Sécurité, Ingénierie, Médical ou Confinement), avec bouton de sortie.'
  }
};

// Échelle de la carte (1 = d'origine) : textes, badges et symboles du plan suivent ; tools/scale-map.js la met à jour
const MAP_SCALE = 1;

// Exact same coordinates across ALL 4 levels (1560x960)
const CORES_DATA = [
  {
    id:'CORE-A', code:'A', label:'Noyau A · Principal', x:460, y:460, size:56,
    desc:'Colonne vertébrale Personnel & Administration. Double escalier large + 2 ascenseurs rapides (0 ↔ −1 ↔ −2 ↔ −3).',
    rp:'Relie Douane Surface, Grand Hall Admin (−1), Sas Blindé Ouest (−2) et Contrôle Réacteur (−3).'
  },
  {
    id:'CORE-B', code:'B', label:'Noyau B · Logistique', x:1140, y:460, size:56,
    desc:'Noyau Industriel & Fret. Escalier large + Monte-charge lourd (Hangar 0 ↔ Entrepôt −1 ↔ Fret HCZ −2 ↔ Générateurs −3).',
    rp:'Pivot des livraisons, matériel lourd et renforts Gate B sur tous les niveaux.'
  },
  {
    id:'CORE-C', code:'C', label:'Noyau C · Sécurité', x:800, y:285, size:56,
    desc:'Déploiement Rapide Sécurité / MTF. Escalier tactique + ascenseur prioritaire Sécurité (Garnison 0 ↔ QG −1 ↔ TAC −2 ↔ Critique −3).',
    rp:'Permet aux escouades d’intervenir en quelques secondes de la Surface jusqu’au niveau critique −3.'
  },
  {
    id:'CORE-D', code:'D', label:'Noyau D · Secours & Conduits', x:800, y:675, size:56,
    desc:'Escalier d’évacuation + gaine technique verticale (Égouts/Bunker Surface ↔ Serveurs/CDC −1 ↔ Support −2 ↔ Tunnel/Géothermie −3).',
    rp:'Axe vital pour évacuations, réparations Ingénieurs, révoltes CD et infiltrations profondes.'
  }
];

const SCENARIOS = {
  NONE: null,
  TEST: {
    title: 'Scénario 1 · Expériences Scientifiques (−1 → −2 / −3)',
    summary: 'Les Scientifiques préparent l’expérience au −1 (Labos sûrs), puis descendent les Classe-D par Noyau D vers les tests en −2 ou −3.',
    steps: [
      'Préparation en −1 (Direction Scientifique / Labo Chimie) puis récupération des CD au Sas Transfert (SAS-D).',
      'Descente directe des CD via le Noyau D jusqu’au Sas Réception CD (−2) → Tests en TST-2A/2B ou chambres Légères/Moyennes (L-01..06 / M-01..06).',
      'Pour les anomalies Keter (096, 049, 106, 682, 939…) : descente au Niv. −3 via Noyau A/C vers les chambres H-01..10 ou l’Arène Cross-Test.'
    ],
    paths: {
      '-1': [
        {d:'M 1365 915 H 1065 V 735 H 928', color:'#22d3ee'},
        {d:'M 1105 635 V 675 H 900 V 707', color:'#38bdf8', dash:true}
      ],
      '-2': [
        {d:'M 800 703 V 720 H 615 V 460 H 635', color:'#22d3ee'},
        {d:'M 615 460 H 985', color:'#22d3ee', dash:true}
      ],
      '-3': [{d:'M 488 465 H 560 V 390 H 635', color:'#38bdf8', dash:true}]
    }
  },
  RIOT: {
    title: 'Scénario 2 · Révolte Classe-D (15+ CD · 3 Axes)',
    summary: 'CDC spacieux au Sud-Est (−1) : les CD doivent percer le tampon Sécurité/Logistique avant d’atteindre l’Atrium ou l’Admin au Nord-Ouest.',
    steps: [
      'Axe Frontal : Poussée coordonnée depuis le Bloc Cellules (CDC-1) et la Grande Cour (CDC-VIE) par le Sas Transfert (SAS-D) vers l’Atrium (−1).',
      'Axe Maintenance (Flanc) : Outils à l’Atelier CD → forçage porte MNT-D vers le Noyau D ou vers les niveaux de confinement (−2 / −3).',
      'Axe Furtif (Vent) : Conduit sous la Grande Cour / Atelier CD → Noyau D → fuite vers Surface (DRAIN) ou descente clandestine vers les Égouts (−3).'
    ],
    paths: {
      '-1': [
        {d:'M 1420 922 H 1065 V 675 H 900', color:'#ef4444'},
        {d:'M 985 922 H 900 V 763', color:'#f59e0b'},
        {d:'M 1082 1005 V 1035 H 900 V 763', color:'#facc15', dash:true}
      ],
      '0': [{d:'M 972 795 H 820 V 935 H 675 M 500 935 H 210', color:'#facc15', dash:true}],
      '-3': [{d:'M 772 675 H 490 V 745 H 265', color:'#facc15', dash:true}]
    }
  },
  BREACH: {
    title: 'Scénario 3 · Brèche Keter & Sabotage Réacteur (−3)',
    summary: 'Déploiement MTF par Noyau C jusqu’au bastion du −3 pendant que les Ingénieurs protègent le Réacteur central.',
    steps: [
      'Alerte au QG Sécurité (−1) : les MTF descendent via Noyau C vers TAC-2 (−2) ou le Bastion MTF (−3).',
      'Le personnel non-combattant du −1 est en sécurité loin des Keters et évacue via Noyau A/D vers le Bunker Surface (EVAC).',
      'Sabotage du Réacteur (REAC-3 au −3) = Blackout ! Les Ingénieurs descendent par Noyau A/B/D pour relancer MNT-3 et GEN-3.'
    ],
    paths: {
      '-2': [{d:'M 800 313 V 365 M 615 330 H 985', color:'#60a5fa'}],
      '-3': [
        {d:'M 800 220 V 335 M 560 330 H 1035', color:'#60a5fa'},
        {d:'M 488 465 H 560 V 490 M 1112 465 H 1035 V 490', color:'#a3e635'}
      ],
      '0': [{d:'M 1000 823 V 885', color:'#fb923c', dash:true}],
      'mtf': [
        {d:'M 722 536 H 475 V 460 H 15', color:'#60a5fa'},
        {d:'M 795 235 V 382 H 475', color:'#a3e635', dash:true},
        {d:'M 1145 460 H 975 V 382', color:'#52b788', dash:true}
      ]
    }
  },
  LOGI: {
    title: 'Scénario 4 · Chaîne Logistique, Ingé & Médical',
    summary: 'Les 3 services support travaillent sur −1 (bases principales) et alimentent −2 et −3 via les noyaux B et D.',
    steps: [
      'Logistique : Gate B → Hangar → Monte-charge B → Grand Entrepôt (−1) → livraison Armureries (−1), Stockage Tests (−2) et Générateurs (−3).',
      'Ingénieurs : Pôle Sud-Ouest (−1) gérant HVAC/Portcam → descente directe vers Maintenance (−2) et Réacteur/Géothermie (−3).',
      'Médical : 3 salles au Nord-Est (−1) + Infirmerie (−2) + Poste Hazmat (−3).'
    ],
    paths: {
      '0': [
        {d:'M 1810 580 H 1368', color:'#a3e635'},
        {d:'M 1510 745 V 580 H 1368', color:'#a3e635', dash:true}
      ],
      '-1': [
        {d:'M 1268 520 H 1315 M 1240 492 V 385 H 900', color:'#a3e635'},
        {d:'M 522 777 V 675 H 900 V 707', color:'#2dd4bf', dash:true}
      ],
      '-3': [{d:'M 1112 465 H 1035 V 490 M 980 550 H 965', color:'#a3e635'}],
      'mtf': [{d:'M 795 235 V 382 H 975 V 548 M 975 460 H 1145', color:'#a3e635'}]
    }
  },
  RAID: {
    title: 'Scénario 5 · Futurs Hooks IC & Main du Serpent',
    summary: 'Accroches extérieures (0) et souterraines (−3) vers les égouts et la faille spatiale H-10.',
    steps: [
      'Insurrection du Chaos (EXT-IC) : Assaut Gate A / Parking OU tunnel souterrain depuis DRAIN (0) jusqu’aux Égouts Profonds (EAUX-3 au −3) pour couper le Réacteur ou libérer les CD !',
      'Main du Serpent (EXT-MS) : Infiltration boisée Nord-Est (0) OU faille spatiale H-10 (−3) au cœur du secteur lourd.'
    ],
    paths: {
      '0': [
        {d:'M 115 850 V 640', color:'#c084fc'},
        {d:'M 210 935 H 500 M 675 935 H 820 V 795 H 972', color:'#c084fc', dash:true},
        {d:'M 1755 135 H 1720 V 165 H 1660', color:'#e879f9', dash:true}
      ],
      '-3': [
        {d:'M 265 815 H 490 M 490 745 V 550 H 635', color:'#c084fc', dash:true},
        {d:'M 1345 615 H 1325 V 330', color:'#e879f9'}
      ],
      'mtf': [
        {d:'M 1230 590 V 460 H 975 V 382 H 475 V 460 H 15', color:'#52b788'},
        {d:'M 1230 215 V 292 H 1335', color:'#60a5fa', dash:true}
      ]
    }
  }
};

