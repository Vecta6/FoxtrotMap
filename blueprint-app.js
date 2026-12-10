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

// Exact same coordinates across ALL 4 levels (1560x960)
const CORES_DATA = [
  {
    id:'CORE-A', code:'A', label:'Noyau A · Principal', x:460, y:460,
    desc:'Colonne vertébrale Personnel & Administration. Double escalier large + 2 ascenseurs rapides (0 ↔ −1 ↔ −2 ↔ −3).',
    rp:'Relie Douane Surface, Grand Hall Admin (−1), Sas Blindé Ouest (−2) et Contrôle Réacteur (−3).'
  },
  {
    id:'CORE-B', code:'B', label:'Noyau B · Logistique', x:1140, y:460,
    desc:'Noyau Industriel & Fret. Escalier large + Monte-charge lourd (Hangar 0 ↔ Entrepôt −1 ↔ Fret HCZ −2 ↔ Générateurs −3).',
    rp:'Pivot des livraisons, matériel lourd et renforts Gate B sur tous les niveaux.'
  },
  {
    id:'CORE-C', code:'C', label:'Noyau C · Sécurité', x:800, y:285,
    desc:'Déploiement Rapide Sécurité / MTF. Escalier tactique + ascenseur prioritaire Sécurité (Garnison 0 ↔ QG −1 ↔ TAC −2 ↔ Critique −3).',
    rp:'Permet aux escouades d’intervenir en quelques secondes de la Surface jusqu’au niveau critique −3.'
  },
  {
    id:'CORE-D', code:'D', label:'Noyau D · Secours & Conduits', x:800, y:675,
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

const FLOORS = [
  {
    level: 0,
    w: 1960, h: 1200,
    coreOffset: {x: 200, y: 120},
    title: 'NIVEAU 0 · SURFACE FORTIFIÉE COMPLÈTE (50 JOUEURS · ALIGNÉE SUR LES SOUS-SOLS)',
    subtitle: '1960 × 1200 studs · Surface spacieuse centrée sur les 4 noyaux : convois Gate B → Cour Tactique, 4 miradors, Double Héliport & Hooks extérieurs',
    perimeter: {x:250, y:70, w:1460, h:1060},
    yard: {x:720, y:455, w:560, h:295, label:'COUR TACTIQUE CENTRALE · CONVOIS, BUNKER & COUVERTURES'},
    corridors: [
      // Route véhicules principale : Gate B → Cour Tactique (contournement Noyaux B & A) → Parking → Gate A
      {d:'M 10 580 H 210', w:30, kind:'road'},
      {d:'M 1590 580 H 1945', w:30, kind:'road'},
      {d:'M 1590 580 V 655 H 750 V 495 H 510 V 410', w:26, kind:'road'},
      // Liaisons piétonnes & fret vers Noyaux A / B
      {d:'M 300 580 H 420 M 535 580 H 632', w:24},
      {d:'M 688 580 H 1312 M 1368 580 H 1590', w:24},
      // Axe Nord-Sud Noyau C <-> Noyau D
      {d:'M 1000 433 V 767', w:26},
      // Chemin de ronde périmètre Ouest & Est (hors bâtiments)
      {d:'M 300 150 V 520 M 300 640 V 1045 M 1680 150 V 520 M 1680 640 V 1045', w:14},
      // Allée Nord devant ARM-0 / Noyau C / MED-0 (sans traverser les salles)
      {d:'M 300 205 H 640 V 405 H 972 M 1028 405 H 1350 V 235 H 1410', w:16},
      // Allée Sud le long du périmètre Sud (sans traverser DRAIN / EVAC / HT-0 ; EVAC reste isolé derrière sa porte blast Noyau D)
      {d:'M 330 1075 H 1630', w:14},
      {d:'M 587 995 V 1075 M 1217 995 V 1075', w:16},
      // Desserte Pôle Ouest (Gate A / Parking / Accueil / Bureau VIP / Radar)
      {d:'M 477 410 V 530 M 477 630 V 685 M 255 520 V 340 H 345 M 300 738 H 395', w:16},
      {d:'M 80 225 V 525', w:16},
      // Desserte Pôle Nord (Garnison / Armurerie / Médical Surface)
      {d:'M 1000 310 V 377 M 810 325 V 455 M 1190 325 V 455', w:18},
      // Desserte Pôle Est (Dépôt / Hangar Blindés / Double Héliport / Aire Convois)
      {d:'M 1580 235 H 1680 M 1492 300 V 350 M 1492 465 V 580 M 1510 655 V 745 M 1340 608 V 655 M 1142 655 V 675', w:18},
      // Desserte Pôle Sud (Escalier Secours EVAC)
      {d:'M 1000 823 V 885', w:18}
    ],
    vents: [
      {d:'M 210 935 H 500 M 675 935 H 820 V 795 H 972', label:'Collecteur égouts DRAIN → Noyau D (vers EAUX-3)'},
      {d:'M 1755 135 H 1720 V 165 H 1660', label:'Sentier boisé Nord-Est (futur MS)'}
    ],
    cameras: [
      {x:185,y:520,deg:160,label:'CAM-01 (Gate A)'},
      {x:735,y:470,deg:45,label:'CAM-02 (Cour NO)'},
      {x:1265,y:470,deg:135,label:'CAM-03 (Cour NE)'},
      {x:1780,y:520,deg:20,label:'CAM-04 (Gate B)'},
      {x:1000,y:740,deg:270,label:'CAM-05 (Sud Évac)'},
      {x:1365,y:735,deg:200,label:'CAM-06 (Héliport / Cour SE)'}
    ],
    covers: [
      {x:820,y:515,w:46,h:12},{x:820,y:695,w:46,h:12},
      {x:1145,y:515,w:46,h:12},{x:1145,y:615,w:46,h:12},
      {x:915,y:540,w:14,h:38},{x:1070,y:582,w:14,h:38},
      {x:790,y:568,w:26,h:26,round:true},{x:1190,y:568,w:26,h:26,round:true}
    ],
    doors: [
      {x:148,y:580,v:true,badge:'BAR',clr:'L1',pos:'top', type:'GATE', name:'Barrière Routière Ouest (BAR-0)', note:'Barrière levante + herse routière amovible devant le poste avancé BAR-0.'},
      {x:188,y:580,v:true,badge:'GA',clr:'L1',pos:'bottom', type:'GATE', name:'Portail Blindé Gate A', note:'Portail coulissant blindé véhicules/bus CD avec passerelle de tir supérieure.'},
      {x:585,y:580,v:true,badge:'CHK',clr:'L1',pos:'top', type:'CHK', name:'Checkpoint Douane Surface (ACC-0)', note:'Portiques détecteurs de métaux + sas tourniquet/badge L1 avant le Noyau A.'},
      {x:1798,y:580,v:true,badge:'GB',clr:'L2',pos:'top', type:'GATE', name:'Portail Lourd Gate B', note:'Double portail blindé lourd pour convois MTF et camions logistiques venant du FOB.'},
      {x:1415,y:580,v:true,badge:'FRET',clr:'L2',pos:'top', type:'FRET', name:'Porte Sectionnelle Quai Fret (GAR-0)', note:'Grand rideau blindé motorisé reliant le Hangar Blindés au Monte-charge Noyau B.'},
      {x:1000,y:344,v:false,badge:'SEC',clr:'L2',pos:'right', type:'KEYCARD', name:'Porte Sécurité Garnison Surface', note:'Porte blindée coulissante L2 contrôlant l’accès entre Garnison CMD-0 et Noyau C.'},
      {x:1000,y:854,v:false,badge:'EVAC',clr:'L3',pos:'right', type:'BLAST', name:'Porte Anti-Souffle Bunker Évacuation', note:'Lourde porte blast anti-retour protégeant les 50 joueurs dans le Bunker EVAC.'}
    ],
    rooms: [
      // HORS ENCEINTE & APPROCHES
      {id:'SURF-CHECK', code:'BAR-0', name:'Barrage Routier\nAvancé Ouest', x:25, y:525, w:95, h:110, cat:'sec', clr:'L1', dim:'95 × 110 × 16',
       interior:'gate', factions:['SEC'], rp:['Premier poste de contrôle sur la route forestière avant Gate A.'], combat:['Ralentit les convois hostiles et donne l’alerte précoce.']},
      {id:'SURF-RADAR', code:'RAD-0', name:'Station Radar\n& Météo Nord-Ouest', x:35, y:110, w:165, h:115, cat:'tech', clr:'L2', dim:'165 × 115 × 22',
       interior:'racks', factions:['LOG','SEC','HOSTILE'], rp:['Antennes radar de détection aérienne / périmètre extérieur.'], combat:['Excellent point d’observation ou d’embuscade hors murs.']},
      {id:'SURF-POSTE', code:'POST-E', name:'Avant-Poste\nRoutier Est', x:1835, y:525, w:100, h:110, cat:'sec', clr:'L2', dim:'100 × 110 × 16',
       interior:'gate', factions:['SEC','LOG'], rp:['Contrôle des convois lourds arrivant par l’autoroute Est.'], combat:['Couvre l’approche devant Gate B.']},

      // PÔLE OUEST : GATE A, PARKING, DOUANE & VIP
      {id:'SURF-GA', code:'GATE A', name:'Portail A\nSas Routier', x:210, y:520, w:90, h:120, cat:'sec', clr:'L1', dim:'90 × 120 × 20',
       interior:'gate', factions:['SEC','ADM','LOG'], rp:['Sas double blindé contrôlant véhicules civils et bus CD.'], combat:['Passerelle de garde au-dessus de la chaussée.']},
      {id:'SURF-PARC', code:'PARC', name:'Grand Parking\nPersonnel & Bus', x:345, y:270, w:215, h:140, cat:'surf', clr:'L1', dim:'215 × 140 × —',
       interior:'parking', factions:['ADM','SCI','LOG','SEC'], rp:['Véhicules de fonction, fourgons CD et zone de rassemblement.'], combat:['Couvertures multiples entre véhicules garés.']},
      {id:'SURF-ACC', code:'ACC-0', name:'Douane, Scanners\n& Accueil Surface', x:420, y:530, w:115, h:100, cat:'admin', clr:'L1', dim:'115 × 100 × 16',
       interior:'desk', factions:['ADM','SEC'], rp:['Spawn initial nouveaux arrivants, portiques de sécurité et remise badges L1.'], combat:['Mène droit au Noyau A pour descendre en −1.']},
      {id:'SURF-ADM', code:'VIP-0', name:'Bureau Douane &\nAttente VIP', x:395, y:685, w:140, h:105, cat:'admin', clr:'L2', dim:'140 × 105 × 15',
       interior:'offices', factions:['ADM','SCI'], rp:['Accueil des inspecteurs/O5 et salle d’attente administrative Surface.'], combat:['Position de repli protégée côté Ouest.']},

      // PÔLE NORD : GARNISON, ARMURERIE & MÉDICAL SURFACE + MIRADORS
      {id:'SURF-T1', code:'MIR-NO', name:'Mirador\nNord-Ouest', x:270, y:90, w:60, h:60, cat:'sec', clr:'L2', dim:'60 × 60 × 30',
       interior:'tower', factions:['SEC'], rp:['Tour de guet couvrant Gate A, Parking et Station Radar.'], combat:['Ligne de tir haute sur tout le flanc Nord-Ouest.']},
      {id:'SURF-SEC', code:'ARM-0', name:'Armurerie &\nVestiaires Surface', x:735, y:225, w:150, h:100, cat:'sec', clr:'L2', dim:'150 × 100 × 15',
       interior:'armory', factions:['SEC'], rp:['Réserve munitions et gilets pour défendre la Surface sans redescendre en −1.'], combat:['Flanc Ouest du Noyau C.']},
      {id:'SURF-CMD', code:'CMD-0', name:'Garnison & QG\nDéfense Surface', x:905, y:205, w:190, h:105, cat:'sec', clr:'L2', dim:'190 × 105 × 18',
       interior:'barracks', factions:['SEC','ADM'], rp:['Caserne Surface, briefing périmètre et écrans Portcam directement sur Noyau C.'], combat:['Pivot central des défenses extérieures.']},
      {id:'SURF-MED', code:'MED-0', name:'Infirmerie\nCampagne Surface', x:1115, y:225, w:150, h:100, cat:'med', clr:'MED', dim:'150 × 100 × 15',
       interior:'medical', factions:['LOG','SEC'], rp:['Poste médical de terrain pour soigner les défenseurs et évacués en Surface.'], combat:['Flanc Est du Noyau C.']},
      {id:'SURF-T2', code:'MIR-NE', name:'Mirador\nNord-Est', x:1630, y:90, w:60, h:60, cat:'sec', clr:'L2', dim:'60 × 60 × 30',
       interior:'tower', factions:['SEC'], rp:['Tour de guet surveillant Gate B, le dépôt et la forêt Nord-Est.'], combat:['Feu croisé avec MIR-NO.']},

      // PÔLE EST : GATE B, HANGAR, DÉPÔT, AIRE CONVOIS & DOUBLE HÉLIPORT
      {id:'SURF-DEP', code:'DEP-0', name:'Dépôt Conteneurs\n& Munitions Surface', x:1410, y:170, w:170, h:130, cat:'log', clr:'LOG', dim:'170 × 130 × 18',
       interior:'crates', factions:['LOG','SEC'], rp:['Zone de stockage extérieur et conteneurs avant descente par Noyau B.'], combat:['Excellente arène de gunfight avec couvertures lourdes.']},
      {id:'SURF-GAR', code:'GAR-0', name:'Hangar Blindés\n& Quai Fret', x:1410, y:350, w:165, h:115, cat:'log', clr:'L2', dim:'165 × 115 × 22',
       interior:'crates', factions:['LOG','SEC'], rp:['En retrait au Nord de la chaussée Gate B pour décharger les camions vers Noyau B sans bloquer les convois.'], combat:['Tampon défensif entre Gate B et Cour.']},
      {id:'SURF-CONV', code:'CONV-0', name:'Aire Convois &\nStationnement Blindés', x:1045, y:675, w:195, h:70, cat:'surf', clr:'L2', dim:'195 × 70 × —',
       interior:'parking', factions:['SEC','LOG','ADM'], rp:['Zone de stationnement des convois MTF et camions arrivés par Gate B au cœur de la Cour Tactique.'], combat:['Couvertures véhicules au Sud-Est de la Cour.']},
      {id:'SURF-GB', code:'GATE B', name:'Portail B\nBlindé Est', x:1665, y:520, w:95, h:120, cat:'sec', clr:'L3', dim:'95 × 120 × 24',
       interior:'gate', factions:['SEC','LOG'], rp:['Porte blindée lourde pour convois logistiques et renforts MTF.'], combat:['Goulot fortifié Est.']},
      {id:'SURF-HEL', code:'HELI', name:'Héliport Double &\nTour de Contrôle', x:1380, y:745, w:265, h:190, cat:'surf', clr:'L2', dim:'265 × 190 × —',
       interior:'helipad', factions:['SEC','ADM','LOG'], rp:['2 pistes hélico + hangar d’extraction VIP/MTF en cas d’alerte Code Noir.'], combat:['Tour de contrôle offrant une position haute au Sud-Est.']},

      // PÔLE SUD : MIRADORS, POMPAGE, ÉVACUATION & TRANSFORMATEURS
      {id:'SURF-T3', code:'MIR-SO', name:'Mirador\nSud-Ouest', x:270, y:1045, w:60, h:60, cat:'sec', clr:'L2', dim:'60 × 60 × 30',
       interior:'tower', factions:['SEC'], rp:['Surveille la station de pompage et les bois Sud-Ouest.'], combat:['Couvre le périmètre face aux approches IC.']},
      {id:'SURF-DRAIN', code:'DRAIN', name:'Station Pompage &\nCollecteur Égouts', x:500, y:880, w:175, h:115, cat:'tech', clr:'L2', dim:'175 × 115 × 15',
       interior:'pipes', factions:['LOG','CD','HOSTILE'], rp:['Reliée par tunnel souterrain au Noyau D et aux Égouts Profonds (−3).'], combat:['Sortie furtive CD / infiltration souterraine.']},
      {id:'SURF-EVAC', code:'EVAC', name:'Grand Bunker\nd’Évacuation', x:895, y:885, w:210, h:110, cat:'admin', clr:'L1', dim:'210 × 110 × 18',
       interior:'bunker', factions:['ADM','SCI','LOG','SEC'], rp:['Abri anti-brèche spacieux pour 50 joueurs relié à l’escalier de secours Noyau D.'], combat:['Porte blindée anti-retour.']},
      {id:'SURF-ELEC', code:'HT-0', name:'Transformateurs\n& Générateur Surface', x:1145, y:880, w:145, h:115, cat:'tech', clr:'L3', dim:'145 × 115 × 16',
       interior:'racks', factions:['LOG','HOSTILE'], rp:['Alimentation projecteurs, miradors et portails automatiques Surface.'], combat:['Cible de sabotage prioritaire lors d’un raid nocturne.']},
      {id:'SURF-T4', code:'MIR-SE', name:'Mirador\nSud-Est', x:1630, y:1045, w:60, h:60, cat:'sec', clr:'L2', dim:'60 × 60 × 30',
       interior:'tower', factions:['SEC'], rp:['Surveille l’Héliport et la lisière Sud-Est.'], combat:['Feu croisé avec MIR-SO.']},

      // HOOKS FUTURS
      {id:'HOOK-IC', code:'EXT-IC', name:'[Futur IC]\nForêt & Avant-Poste', x:25, y:850, w:185, h:145, cat:'hook', clr:'FUTUR', dim:'Zone Forestière',
       interior:'none', factions:['HOSTILE'], rp:['Emplacement réservé Insurrection du Chaos (base camouflée Sud-Ouest).'], combat:['Accès prévu vers le Barrage / Gate A ou le Collecteur DRAIN.']},
      {id:'HOOK-SH', code:'EXT-MS', name:'[Futur Main Serpent]\nZone Boisée / Faille', x:1755, y:65, w:180, h:135, cat:'hook', clr:'FUTUR', dim:'Zone Boisée',
       interior:'none', factions:['HOSTILE'], rp:['Emplacement réservé Main du Serpent hors périmètre Nord-Est.'], combat:['Approche boisée discrète vers le flanc Est.']}
    ]
  },
  {
    level: -1,
    w: 1760, h: 1080,
    coreOffset: {x: 100, y: 60},
    title: 'NIVEAU −1 · SECTEUR PERSONNEL, ADMIN, SUPPORT & CARCÉRAL (0 SCP LIBRE)',
    subtitle: '1760 × 1080 studs (aéré pour 41 salles & 50 joueurs) · Admin NO, Sécurité N, Médical NE, Logistique E, Ingé SO, CDC SE & Pôle Social/Labo Centre',
    corridors: [
      // Axe Principal Ouest ↔ Est aligné sur Noyau A (560) & Noyau B (1240) à Y:520
      {d:'M 480 520 H 532 M 588 520 H 1212 M 1268 520 H 1315', w:20},
      // Grand Anneau Central (Y:385 / Y:675, X:1240 ; Noyau A ouvre uniquement via ALPHA Ouest & P1 Est)
      {d:'M 597 385 H 1240 M 245 675 H 1607 M 1240 320 V 492 M 1240 548 V 675', w:20},
      {d:'M 900 155 V 317 M 900 373 V 385 M 900 675 V 707 M 755 735 H 872 M 928 735 H 1000 M 900 763 V 922 H 985', w:20},
      // Pôle Social & Scientifique : entrées Nord, Centre (y=520) & Sud dégagées
      {d:'M 740 385 V 414 M 937 385 V 414 M 1112 385 V 414 M 722 635 V 675 M 912 635 V 675 M 1105 635 V 675', w:18},
      {d:'M 740 500 V 520 M 937 500 V 520 M 1112 500 V 520 M 722 520 V 540 M 912 520 V 540 M 1105 520 V 540', w:16},
      // Admin & Direction (Nord-Ouest) — isolé derrière ALPHA (506,520) & ADM-S (410,675), sans contournement Est
      {d:'M 392 160 V 205 M 122 305 V 325 H 245 M 245 160 V 675', w:18},
      {d:'M 200 255 H 315 M 210 397 H 280 M 362 445 V 470 M 210 520 H 280 M 210 625 H 245', w:14},
      // Nord Sécurité (SD + MTF) & Médical autour de Noyau C (900, 345)
      {d:'M 597 180 H 1390 M 632 150 V 180 M 900 155 V 180 M 1087 155 V 180 M 1265 155 V 180', w:18},
      {d:'M 597 180 V 205 M 767 180 V 205 M 1037 180 V 205 M 1215 180 V 205 M 1390 180 V 205', w:18},
      {d:'M 597 320 V 385 M 767 320 V 385 M 1037 320 V 385 M 1390 320 V 345 H 1240', w:18},
      {d:'M 1290 262 H 1310', w:14},
      // Est Logistique autour de Noyau B (1240, 520)
      {d:'M 1390 345 V 365 M 1240 615 H 1315 M 1607 675 V 710', w:18},
      {d:'M 1490 452 H 1525 M 1490 615 H 1525', w:14},
      // Sud-Ouest Ingénierie & Serveurs (ING-HVAC/PMP + SRV-1/CAM sécurisés derrière ING & SRV)
      {d:'M 522 675 V 935 M 500 777 H 545 M 500 935 H 545 M 755 735 V 935 H 720 M 720 777 H 755', w:18},
      {d:'M 275 675 V 935 H 255 M 255 777 H 275 M 150 845 V 875 M 397 845 V 875 M 632 845 V 875', w:14},
      // Sud-Est Grand CDC & Conciergerie
      {d:'M 1065 675 V 710 M 1235 675 V 710 M 1415 675 V 710 M 1507 675 V 805', w:18},
      {d:'M 1065 800 V 835 M 1065 805 H 1567 V 922 H 1585 M 1235 785 V 835 M 1415 785 V 825', w:18},
      {d:'M 1310 922 H 1345 M 1550 922 H 1585', w:16}
    ],
    vents: [
      {d:'M 1082 1005 V 1035 H 900 V 763', label:'Conduit Évasion Atelier CD (SE) → Noyau D'},
      {d:'M 900 763 V 1035 H 397 V 995', label:'Gaine Technique Profonde Sud (Noyau D ↔ Pompes/HVAC)'},
      {d:'M 1475 262 H 1720 V 615 H 1690', label:'Conduit HVAC Est (Médical ↔ Logistique)'},
      {d:'M 710 414 V 355 H 597 V 320', label:'Gaine Ventilation Atrium ↔ Brig/Armurerie (Verrouillée)'}
    ],
    cameras: [
      {x:597,y:385,deg:45,label:'CAM-11 (Carrefour Sécurité / Atrium)'},
      {x:900,y:385,deg:0,label:'CAM-12 (Axe Sécurité / Centre)'},
      {x:1240,y:385,deg:135,label:'CAM-13 (Médical / Logistique)'},
      {x:560,y:675,deg:315,label:'CAM-14 (Tampon Ingé / Admin)'},
      {x:1065,y:675,deg:180,label:'CAM-15 (Sas Transfert CDC)'},
      {x:1235,y:805,deg:90,label:'CAM-16 (Grande Cour & Espace de Vie CDC)'},
      {x:900,y:675,deg:180,label:'CAM-17 (Noyau D)'},
      {x:1240,y:675,deg:225,label:'CAM-18 (Accès Logistique / CDC)'}
    ],
    covers: [
      {x:710,y:380,w:24,h:10},{x:1040,y:380,w:24,h:10},
      {x:710,y:670,w:24,h:10},{x:1000,y:670,w:24,h:10},
      {x:645,y:670,w:24,h:10},{x:1235,y:450,w:10,h:24},
      {x:795,y:515,w:24,h:10},{x:990,y:515,w:24,h:10}
    ],
    doors: [
      {x:506,y:520,v:true,badge:'ALPHA',clr:'L1',pos:'top', compact:true, type:'CHK', name:'Checkpoint Contrôle Alpha', note:'Portiques scanners + guichet sécurité reliant le Grand Hall Accueil (ACC-1) au Noyau A.'},
      {x:410,y:675,v:true,badge:'ADM-S',clr:'L1',pos:'top', type:'CHK', name:'Checkpoint Sud Admin & Ouest (L1)', note:'Checkpoint L1 sur le couloir Sud (y=675) empêchant de contourner ALPHA entre la zone centrale et le secteur Admin/Ateliers ING.'},
      {x:614,y:520,v:true,badge:'P1',clr:'L2',pos:'top', compact:true, type:'CHK', name:'Checkpoint Principal P1', note:'Checkpoint double porte avec vitre pare-balles séparant Noyau A de l’Atrium et des Labos.'},
      {x:245,y:185,v:false,badge:'DIR',clr:'L4',pos:'right', type:'AIRLOCK', name:'Sas Blindé Aile Direction (L4)', note:'Sas biométrique double porte haute sécurité isolant l’accès privé vers ADM-DIR (Directeur & visite O5).'},
      {x:900,y:262,v:false,badge:'SEC',clr:'L2',pos:'right', type:'CHK', name:'Checkpoint Sécurité Noyau C (−1)', note:'Poste de contrôle tactique L2 au Nord du Noyau C filtrant l’accès vers QG Sécurité et ailes Nord.'},
      {x:522,y:692,v:false,badge:'ING',clr:'ING',pos:'right', type:'KEYCARD', name:'Porte Technique Ingénierie & Serveurs', note:'Porte renforcée à badge ING/L3 protégeant l’accès Nord aux baies serveurs et contrôle HVAC.'},
      {x:815,y:735,v:true,badge:'SRV',clr:'L3',pos:'top', type:'KEYCARD', name:'Porte Sécurité Serveurs & Réseau (L3)', note:'Porte blindée L3 fermant l’accès Est depuis le Noyau D vers la Salle Serveurs (SRV-1), Hub Portcam et HVAC.'},
      {x:1065,y:692,v:false,badge:'CDC',clr:'L2',pos:'left', type:'CHK', name:'Checkpoint Anti-Émeute CDC', note:'Poste de garde blindé avec vitre d’observation filtrant l’entrée Nord du Sas CDC.'},
      {x:1065,y:824,v:false,badge:'SAS-D',clr:'L2',pos:'right', type:'AIRLOCK', name:'Sas Blindé Transfert Classe-D', note:'Sas double porte asservi (verrouillage alterné) empêchant une ruée CD directe vers l’Atrium.'},
      {x:942,y:922,v:true,badge:'MNT-D',clr:'ING',pos:'bottom', type:'KEYCARD', name:'Porte Maintenance Atelier CD', note:'Porte lourde à badge ING/L2 (forçable en émeute CD depuis l’Atelier vers le Noyau D).'},
      {x:1291,y:520,v:true,badge:'LOG',clr:'L2',pos:'top', compact:true, type:'FRET', name:'Porte Fret Grand Entrepôt (−1)', note:'Large porte coulissante industrielle entre le Monte-charge Noyau B et LOG-ENT.'},
      {x:1037,y:352,v:false,badge:'MED',clr:'MED',pos:'right', type:'KEYCARD', name:'Porte Double Médicale Automatique', note:'Porte coulissante vitrée à badge MED/L2 isolant le pôle Infirmerie & Bloc Opératoire.'}
    ],
    rooms: [
      // ADMIN & DIRECTION (NORD-OUEST)
      {id:'ADM-DIR', code:'ADM-DIR', name:'Aile Direction\n& Bureau Visite O5', x:45, y:45, w:215, h:115, cat:'admin', clr:'L4-L5', dim:'215 × 115 × 16',
       interior:'offices', factions:['ADM'], rp:['Coin Nord-Ouest ultra-sécurisé : Bureau du Directeur de Site, bureau d’accueil O5 en visite et terminal Lockdown.'],
       combat:['À plus de 1200 studs du CDC ; le QG principal O5 se trouve au Complexe Externe MTF.']},
      {id:'ADM-SAL', code:'ADM-VIP', name:'Salle Conseil\n& Conférences', x:45, y:205, w:155, h:100, cat:'admin', clr:'L4', dim:'155 × 100 × 15',
       interior:'meeting', factions:['ADM','SCI'], rp:['Réunions haut commandement, réceptions officielles VIP.'], combat:['Double issue sur le couloir Admin.']},
      {id:'ADM-ETH', code:'ADM-ETH', name:'Comité d’Éthique\n& Tribunal', x:315, y:45, w:155, h:115, cat:'admin', clr:'L3', dim:'155 × 115 × 15',
       interior:'meeting', factions:['ADM','SEC'], rp:['Tribunal disciplinaire et bureau Éthique pour juger les protocoles.'], combat:['Relié directement aux interrogatoires.']},
      {id:'ADM-INT', code:'ADM-INT', name:'Salles\nd’Interrogatoires', x:315, y:205, w:155, h:100, cat:'admin', clr:'L3', dim:'155 × 100 × 14',
       interior:'interrog', factions:['ADM','SEC','CD'], rp:['2 boxes d’interrogatoire avec vitre sans tain collés à la Brig Sécurité.'], combat:['Transfert sécurisé depuis SEC-BRIG.']},
      {id:'ADM-RH', code:'ADM-RH', name:'Bureaux Admin\n& Accréditations', x:45, y:345, w:165, h:105, cat:'admin', clr:'L2', dim:'165 × 105 × 14',
       interior:'offices', factions:['ADM'], rp:['Gestion des grades, badges L1–L4 et dossiers du personnel.'], combat:['Hors des couloirs de transit principaux.']},
      {id:'ADM-BRF', code:'ADM-BRF', name:'Briefing &\nSalle de Crise', x:45, y:470, w:165, h:100, cat:'admin', clr:'L3', dim:'165 × 100 × 15',
       interior:'meeting', factions:['ADM','SCI','SEC'], rp:['Table tactique centrale et monitoring des alertes du site.'], combat:['Proche du Grand Hall Accueil.']},
      {id:'ADM-ARCH', code:'ADM-ARC', name:'Archives &\nCoffre L3', x:45, y:585, w:165, h:80, cat:'admin', clr:'L3', dim:'165 × 80 × 14',
       interior:'racks', factions:['ADM','SCI'], rp:['Archives papier et données classifiées du Site Foxtrot.'], combat:['Tampon Nord face à l’Ingénierie.']},
      {id:'ADM-DORM', code:'DORM-1', name:'Dortoirs &\nQuartiers Staff', x:280, y:345, w:165, h:100, cat:'admin', clr:'L1', dim:'165 × 100 × 14',
       interior:'barracks', factions:['ADM','SCI','LOG','SEC'], rp:['Lits, casiers et salle de repos pour le RP quotidien à 50 joueurs.'], combat:['Relié au Hall et à l’Atrium.']},
      {id:'ADM-ACC', code:'ACC-1', name:'Grand Hall Accueil\n& Contrôle Alpha', x:280, y:470, w:200, h:105, cat:'admin', clr:'L1', dim:'200 × 105 × 18',
       interior:'desk', factions:['ADM','SCI','LOG','SEC'], rp:['Vaste hall d’arrivée depuis Noyau A pour fluidifier 50 joueurs sans bouchon.'], combat:['Portiques scanners + Checkpoint P1 à l’Est.']},

      // INGÉNIERIE & RÉSEAU (SUD-OUEST)
      {id:'ING-ATEL', code:'ING-1', name:'Grand Atelier\nIngénierie', x:45, y:710, w:210, h:135, cat:'log', clr:'ING', dim:'210 × 135 × 16',
       interior:'crates', factions:['LOG'], rp:['Établis, pièces blindées, kits de réparation Portcam et portes.'], combat:['Couverture industrielle complète.']},
      {id:'ING-HVAC', code:'ING-HVAC', name:'Sous-Station Élec\n& Contrôle HVAC', x:295, y:710, w:205, h:135, cat:'tech', clr:'ING-L3', dim:'205 × 135 × 16',
       interior:'racks', factions:['LOG','HOSTILE'], rp:['Contrôle central de verrouillage de tous les conduits d’aération !'], combat:['Objectif clé pour bloquer ou ouvrir les vents.']},
      {id:'ING-DORM', code:'ING-VEST', name:'Vestiaires &\nBriefing Ingé', x:45, y:875, w:210, h:120, cat:'log', clr:'ING', dim:'210 × 120 × 14',
       interior:'barracks', factions:['LOG'], rp:['Spawn/vestiaires dédiés aux grades Ingénieurs avec outils par grade.'], combat:['Repli sûr en Sud-Ouest.']},
      {id:'ING-POMP', code:'ING-PMP', name:'Relais Pompes\n& Ventilation', x:295, y:875, w:205, h:120, cat:'tech', clr:'ING', dim:'205 × 120 × 15',
       interior:'pipes', factions:['LOG','HOSTILE'], rp:['Gaine de descente technique vers le Niv. −3 (Pompes & Géothermie).'], combat:['Connecté au réseau de conduits Sud.']},
      {id:'INF-SRV', code:'SRV-1', name:'Salle Serveurs &\nCybersécurité', x:545, y:710, w:175, h:135, cat:'tech', clr:'L3', dim:'175 × 135 × 15',
       interior:'racks', factions:['LOG','ADM','HOSTILE'], rp:['Baies serveurs gérant badges, Portcam et logs du site.'], combat:['Cible majeure piratage/défense près du Noyau D.']},
      {id:'INF-CAM', code:'SRV-CAM', name:'Hub Câblage &\nRelais Portcam', x:545, y:875, w:175, h:120, cat:'tech', clr:'ING-L3', dim:'175 × 120 × 14',
       interior:'racks', factions:['LOG','SEC'], rp:['Contrôle alimentation des caméras secteur par secteur.'], combat:['Proche du Noyau D.']},

      // SÉCURITÉ (SD + MTF SÉPARÉS)
      {id:'SEC-TIR', code:'SEC-TIR', name:'Stand de Tir &\nParcours Tactique', x:525, y:45, w:215, h:105, cat:'sec', clr:'L2', dim:'215 × 105 × 16',
       interior:'range', factions:['SEC'], rp:['Couloirs de tir + salle CQB d’entraînement pour recrues SD/MTF.'], combat:['Hors axes principaux.']},
      {id:'SEC-QG', code:'SEC-QG', name:'QG Sécurité &\nDispatch CCTV', x:817, y:45, w:165, h:110, cat:'sec', clr:'L2', dim:'165 × 110 × 16',
       interior:'control', factions:['SEC','ADM'], rp:['Mur géant d’écrans Portcam, dispatch radio et alarme générale au-dessus du Noyau C.'], combat:['Poste de commandement Sécurité.']},
      {id:'SEC-MTF', code:'SD-ELITE', name:'Relais Tactique MTF\n& Élite Sécurité', x:1005, y:45, w:165, h:110, cat:'sec', clr:'L3', dim:'165 × 110 × 16',
       interior:'armory', factions:['SEC'], rp:['Armurerie d’intervention rapide et relais souterrain quand les MTF arrivent de leur Complexe Externe.'], combat:['Accès rapide au Noyau C vers −2 et −3.']},
      {id:'SEC-BRF', code:'SEC-CMD', name:'Salle Crise &\nBriefing Tactique', x:1190, y:45, w:150, h:110, cat:'sec', clr:'L3', dim:'150 × 110 × 15',
       interior:'meeting', factions:['SEC'], rp:['Coordination sur place entre Chefs SD et officiers MTF lors des brèches et raids.'], combat:['Juste au-dessus du Médical.']},
      {id:'SEC-BRIG', code:'SEC-BRIG', name:'Cellules Brig\n& Salle Fouille', x:525, y:205, w:145, h:115, cat:'sec', clr:'L2', dim:'145 × 115 × 14',
       interior:'brig', factions:['SEC','CD','ADM'], rp:['Cellules disciplinaires juste en face des Interrogatoires (ADM-INT).'], combat:['Surveille l’entrée Ouest Sécurité.']},
      {id:'SEC-SD', code:'SD-ARM', name:'Armurerie & Spawn\nSécurité (SD)', x:690, y:205, w:155, h:115, cat:'sec', clr:'L2', dim:'155 × 115 × 15',
       interior:'armory', factions:['SEC'], rp:['Spawn & casiers Sécurité Standard (Cadet → Officier) juste à l’Ouest du Noyau C.'], combat:['Déploiement immédiat vers CDC ou LCZ.']},

      // MÉDICAL (3 SALLES COMPLÈTES)
      {id:'MED-TRI', code:'MED-1', name:'Infirmerie :\nTriage & Soins', x:955, y:205, w:165, h:115, cat:'med', clr:'MED', dim:'165 × 115 × 15',
       interior:'medical', factions:['LOG','SEC','SCI','ADM'], rp:['6 lits de soins, accueil blessés et examen médical des CD.'], combat:['Au carrefour Sécurité / LCZ / Logistique.']},
      {id:'MED-CHIR', code:'MED-OP', name:'Bloc Opératoire\n& Labo Bio-Médical', x:1140, y:205, w:150, h:115, cat:'med', clr:'MED-L3', dim:'150 × 115 × 15',
       interior:'medical', factions:['LOG','SCI'], rp:['Chirurgie avancée + création de sérums/antidotes avec les Scientifiques.'], combat:['Soutien médical avancé.']},
      {id:'MED-QUAR', code:'MED-BIO', name:'Quarantaine &\nPharmacie L3', x:1310, y:205, w:165, h:115, cat:'med', clr:'MED-L3', dim:'165 × 115 × 15',
       interior:'chamber', factions:['LOG','SCI'], rp:['Sas d’isolement pathogène + réserve pharmaceutique par grade.'], combat:['Relié au conduit HVAC Est.']},

      // CENTRE : GRAND PÔLE SOCIAL & SCIENTIFIQUE (ZÉRO SCP SUR −1 !)
      {id:'ADM-VIE', code:'VIE-1', name:'Grand Atrium &\nCafétéria Centrale', x:640, y:414, w:200, h:86, cat:'admin', clr:'L1', dim:'200 × 86 × 18',
       interior:'cafe', factions:['ADM','SCI','LOG','SEC'], rp:['Immense cantine & place centrale pour les 50 joueurs, totalement à l’abri des SCPs !'], combat:['Piliers de cover au carrefour principal.']},
      {id:'ADM-LOUNGE', code:'VIE-2', name:'Salon Détente &\nSalle Conférence Staff', x:860, y:414, w:155, h:86, cat:'admin', clr:'L1', dim:'155 × 86 × 15',
       interior:'meeting', factions:['ADM','SCI','LOG','SEC'], rp:['Espace détente RP, tableaux d’affichage des missions et réunions d’équipes.'], combat:['Double sortie Nord/Sud.']},
      {id:'SCI-DIR', code:'SCI-HQ', name:'Direction Scientifique\n& Briefing Recherche', x:1035, y:414, w:155, h:86, cat:'lab', clr:'L3', dim:'155 × 86 × 15',
       interior:'meeting', factions:['SCI','ADM'], rp:['Bureaux des Chefs de Recherche, validation des protocoles avant descente en −2 / −3.'], combat:['Proche du Noyau B et de l’aile Médicale.']},
      {id:'SCI-CHIM', code:'SCI-PREP', name:'Préparation &\nAnalyse Échantillons', x:640, y:540, w:165, h:95, cat:'lab', clr:'L2', dim:'165 × 95 × 15',
       interior:'lab', factions:['SCI','MED'], rp:['Analyses non-anormales, microscopie et préparation d’expériences avant descente en −2.'], combat:['Aucun spécimen vivant stocké ici.']},
      {id:'SCI-BUR', code:'SCI-DOC', name:'Bureaux Chercheurs\n& Archives Tests', x:825, y:540, w:175, h:95, cat:'lab', clr:'L1', dim:'175 × 95 × 15',
       interior:'meeting', factions:['SCI','ADM'], rp:['Rédaction des rapports, attribution des Classe-D et gestion des grades Scientifiques.'], combat:['Couloir central du personnel.']},
      {id:'SCI-SURE', code:'SCI-ARM', name:'Équipement Terrain\n& Briefing Escorte', x:1020, y:540, w:170, h:95, cat:'lab', clr:'L2', dim:'170 × 95 × 15',
       interior:'lockers', factions:['SCI','SEC'], rp:['Combinaisons, dosimètres et jonction Scientifiques + Escorte avant descente vers −2 / −3.'], combat:['Accès rapide vers le Noyau B et la zone CDC.']},

      // LOGISTIQUE (EST)
      {id:'LOG-ENT', code:'LOG-ENT', name:'Grand Entrepôt\n& Quai Fret', x:1315, y:365, w:175, h:175, cat:'log', clr:'LOG', dim:'175 × 175 × 22',
       interior:'crates', factions:['LOG','SEC'], rp:['Collé au Monte-charge Noyau B : palettes, caisses munitions et ravitaillement.'], combat:['Superbe arène de combat avec passerelle haute.']},
      {id:'LOG-ARM', code:'LOG-MUN', name:'Stockage Munitions\n& Matériel Lourd', x:1525, y:365, w:165, h:175, cat:'log', clr:'LOG-L3', dim:'165 × 175 × 18',
       interior:'racks', factions:['LOG','SEC'], rp:['Réserve blindée de caisses pour approvisionner Armureries SD/MTF.'], combat:['Couverture lourde.']},
      {id:'LOG-INT', code:'LOG-INT', name:'Intendance &\nDistribution', x:1315, y:565, w:175, h:100, cat:'log', clr:'LOG', dim:'175 × 100 × 14',
       interior:'desk', factions:['LOG','SCI','SEC'], rp:['Guichet d’équipement par grade et ravitaillement cantines.'], combat:['Tampon au-dessus du CDC.']},
      {id:'LOG-BUR', code:'LOG-BUR', name:'Logistique Bureau\n& Vestiaires', x:1525, y:565, w:165, h:100, cat:'log', clr:'LOG', dim:'165 × 100 × 14',
       interior:'barracks', factions:['LOG'], rp:['Spawn & bureaux des différents grades Logistique.'], combat:['Bout d’aile Est.']},
      {id:'LOG-CONC', code:'CONC-1', name:'Conciergerie &\nEntretien Site', x:1525, y:710, w:165, h:85, cat:'log', clr:'LOG-L2', dim:'165 × 85 × 14',
       interior:'lockers', factions:['LOG'], rp:['Local des Agents d’Entretien / Concierges (rattaché au pôle Logistique & Maintenance) : chariots, produits, balais et clés L1–L2.'], combat:['Accès discret vers les couloirs CDC, Médical et Maintenance.']},

      // ZONE CARCÉRALE COMPLÈTE (SUD-EST — POUR 15-20 CLASSE-D)
      {id:'CDC-SAS', code:'SAS-D', name:'Sas Transfert\nEscorte CD', x:1000, y:710, w:130, h:90, cat:'sec', clr:'L2', dim:'130 × 90 × 15',
       interior:'airlock', factions:['SEC','SCI','CD'], rp:['Sas double porte faisant face directement aux Salles de Tests (TST-1A/B).'], combat:['Axe frontal des révoltes.']},
      {id:'CDC-CTRL', code:'CDC-PC', name:'Passerelle &\nContrôle CDC', x:1160, y:710, w:150, h:75, cat:'sec', clr:'L2', dim:'150 × 75 × 12',
       interior:'control', factions:['SEC'], rp:['Poste surélevé blindé commandant portes cellules, alarme émeute et interphone.'], combat:['Vue dominante sur le bloc cellulaire.']},
      {id:'CDC-GARDE', code:'CDC-GD', name:'Poste Garde &\nAnti-Émeute CDC', x:1340, y:710, w:150, h:75, cat:'sec', clr:'L2', dim:'150 × 75 × 14',
       interior:'armory', factions:['SEC'], rp:['Réserve matraques, boucliers et tazers pour les gardes affectés à la CDC.'], combat:['Permet une réaction rapide sans quitter le secteur.']},
      {id:'CDC-VIE', code:'CDC-VIE', name:'Grande Cour, Cantine,\nDouches & Atelier CD', x:985, y:835, w:325, h:170, cat:'cdc', clr:'CD', dim:'325 × 170 × 20',
       interior:'cafe', factions:['CD','LOG','SEC'], rp:['Cœur de vie des 15–20 Classe-D (55 250 st²) : grande cour centrale, ligne jaune face à SAS-D, tables de réfectoire, sport, douches & blanchisserie/atelier.'], combat:['Plus grand espace du secteur CDC ; porte Maintenance Ouest (MNT-D) + trappe conduit caché Sud vers Noyau D.']},
      {id:'CDC-BLOC', code:'CDC-1', name:'Bloc Cellules CD\n(2 Niveaux)', x:1345, y:825, w:205, h:180, cat:'cdc', clr:'CD', dim:'205 × 180 × 22',
       interior:'cells', factions:['CD','SEC'], rp:['Bloc compact sur 2 étages pour 15–20 lits/cellules ; les CD sortent directement vers la Grande Cour (CDC-VIE) sans y stagner.'], combat:['Double accès : Nord depuis Garde/Anti-Émeute (CDC-GD) et Ouest vers la Grande Cour.']},
      {id:'CDC-ISO', code:'CDC-ISO', name:'Mitard &\nIsolement', x:1585, y:825, w:105, h:180, cat:'cdc', clr:'CD-L2', dim:'105 × 180 × 15',
       interior:'brig', factions:['CD','SEC'], rp:['Cellules d’isolement compactes pour CD récidivistes et fouilles poussées.'], combat:['Cul-de-sac carcéral Est.']}
    ]
  },
  {
    level: -2,
    w: 1560, h: 960,
    title: 'NIVEAU −2 · CONFINEMENT LÉGER & MOYEN (SAFE / EUCLID & LABOS DE TESTS)',
    subtitle: '1560 × 960 studs · Zone d’expérimentation dédiée : 6 Chambres Légères (L-01..L-06), 6 Moyennes/Euclide (M-01..M-06) & 2 Salles Tests',
    corridors: [
      // Boucle principale LCZ/MCZ (X:240..1325, Y:330..720) & Ailes Nord (Y:142..330)
      {d:'M 240 142 V 720 H 1325 V 142 M 240 330 H 1325', w:22},
      // Anneau intérieur encadrant les Salles Tests (X:615 et X:985)
      {d:'M 615 330 V 720 M 985 330 V 720', w:20},
      // Axe complet Ouest ↔ Noyau A ↔ Tests ↔ Noyau B ↔ Est (Y:460)
      {d:'M 240 460 H 432 M 488 460 H 525 M 600 460 H 635 M 785 460 H 815 M 965 460 H 1000 M 1075 460 H 1112 M 1168 460 H 1345', w:22},
      // Raccords Noyaux C et D (axe central entre TST-2A & TST-2B jusqu'à LCZ-PC)
      {d:'M 800 220 V 257 M 800 313 V 570', w:20},
      {d:'M 800 635 V 647 M 800 703 V 720', w:22},
      // Nord Garde, Médical Léger, Décon autour de Noyau C (800, 285) aligné sur X:615 et X:985
      {d:'M 615 260 V 330 M 615 285 H 772 M 828 285 H 985 M 985 260 V 330', w:20},
      // Aile Ouest Confinement Léger (L-01..L-06)
      {d:'M 220 142 H 260 M 220 297 H 240 M 220 457 H 240 M 220 617 H 260', w:18},
      {d:'M 342 210 V 330 M 342 690 V 720', w:18},
      // Aile Est Confinement Moyen / Euclide (M-01..M-06)
      {d:'M 1305 142 H 1345 M 1325 305 H 1345 M 1305 617 H 1345', w:18},
      {d:'M 1230 210 V 330 M 1230 690 V 720', w:18},
      // Sud Support & Réception Classe-D
      {d:'M 377 720 V 745 M 622 720 V 745 M 977 720 V 745 M 1212 720 V 745', w:18}
    ],
    vents: [
      {d:'M 425 142 H 700 M 900 142 H 1155', label:'Gaine Technique Nord (Contournement Poste Garde GAR-2)'},
      {d:'M 240 720 V 820 H 265 M 1325 720 V 820 H 1320', label:'Conduits de ventilation Sud −2'},
      {d:'M 615 635 H 710 M 890 635 H 985', label:'Coursive technique sous galerie de supervision'}
    ],
    cameras: [
      {x:800,y:330,deg:90,label:'CAM-21 (Couloir Central Tests)'},
      {x:615,y:330,deg:0,label:'CAM-22 (Couloir Nord Tests Ouest)'},
      {x:985,y:330,deg:180,label:'CAM-23 (Couloir Nord Tests Est)'},
      {x:615,y:460,deg:90,label:'CAM-24 (Couloir Tests Ouest)'},
      {x:985,y:460,deg:90,label:'CAM-25 (Couloir Tests Est)'},
      {x:800,y:720,deg:270,label:'CAM-26 (Sas Réception CD)'},
      {x:240,y:480,deg:270,label:'CAM-27 (Aile Ouest Léger)'},
      {x:1325,y:480,deg:270,label:'CAM-28 (Aile Est Moyen)'}
    ],
    covers: [
      {x:415,y:325,w:26,h:10},{x:1150,y:325,w:26,h:10},
      {x:495,y:715,w:26,h:10},{x:1080,y:715,w:26,h:10},
      {x:235,y:400,w:10,h:26},{x:1320,y:400,w:10,h:26}
    ],
    doors: [
      {x:506,y:460,v:true,badge:'SAS-A',clr:'L2',pos:'top', compact:true, type:'AIRLOCK', name:'Sas Scientifique Ouest (SAS-A2)', note:'Sas double porte L2 entre Noyau A et le couloir des Salles de Tests TST-2A/2B.'},
      {x:1093,y:460,v:true,badge:'SAS-B',clr:'L2',pos:'top', compact:true, type:'FRET', name:'Sas Fret & Matériel Est (SAS-B2)', note:'Sas logistique large entre Monte-charge Noyau B et l’aile Euclide.'},
      {x:800,y:325,v:false,badge:'GAR',clr:'L2',pos:'right', type:'CHK', name:'Checkpoint Garde Noyau C (−2)', note:'Checkpoint sécurité L2 sous le Poste de Garde GAR-2 contrôlant le couloir central −2.'},
      {x:800,y:712,v:false,badge:'ESC-CD',clr:'L2',pos:'right', type:'AIRLOCK', name:'Sas Réception Classe-D (−2)', note:'Sas double porte asservi à la sortie du Noyau D pour fouiller et trier les Classe-D avant tests.'},
      {x:240,y:265,v:false,badge:'LÉGER',clr:'L2',pos:'right', type:'KEYCARD', name:'Porte Secteur Confinement Léger', note:'Porte blindée L2 isolant l’aile Ouest (L-01..L-06 dont SCP-914) en cas d’alerte.'},
      {x:1325,y:265,v:false,badge:'MOYEN',clr:'L3',pos:'left', type:'BLAST', name:'Porte Blindée Secteur Euclide', note:'Porte blindée renforcée L3 isolant l’aile Est (M-01..M-06 dont SCP-173 et SCP-035).'}
    ],
    rooms: [
      // NORD-CENTRE : GARDE + MÉDICAL + DÉCON
      {id:'LCZ-MED', code:'MED-2', name:'Infirmerie Légère\n& Premiers Soins', x:525, y:165, w:155, h:95, cat:'med', clr:'MED-L2', dim:'155 × 95 × 14',
       interior:'medical', factions:['MED','SEC','SCI'], rp:['Soins rapides pour morsures/contusions lors des tests Sûrs et Euclide.'], combat:['Flanc Ouest du Noyau C.']},
      {id:'LCZ-TAC', code:'GAR-2', name:'Poste de Garde\n& Armurerie −2', x:700, y:120, w:200, h:100, cat:'sec', clr:'L2-L3', dim:'200 × 100 × 15',
       interior:'armory', factions:['SEC'], rp:['Poste d’escorte SD sur le Noyau C : contrôle des couloirs Léger/Moyen et matériel non-létal/létal.'], combat:['Point d’appui central si émeute Classe-D en test.']},
      {id:'LCZ-DECON', code:'DEC-2', name:'Sas Décontamination\nBiologique', x:920, y:165, w:155, h:95, cat:'med', clr:'L2', dim:'155 × 95 × 14',
       interior:'airlock', factions:['MED','SCI','SEC'], rp:['Douches de décontamination à la sortie de l’aile Euclide (M-01..M-06).'], combat:['Flanc Est du Noyau C.']},

      // CENTRE : SAS A + 2 SALLES DE TESTS + SUPERVISION + SAS B
      {id:'LCZ-SAS-A', code:'SAS-A2', name:'Sas Accès\nScientifique Ouest', x:525, y:425, w:75, h:75, cat:'sec', clr:'L2', dim:'75 × 75 × 15',
       interior:'airlock', factions:['SCI','SEC','ADM'], rp:['Sas relié au Noyau A pour les chercheurs descendant depuis −1.'], combat:['Chokepoint sur le flanc Ouest des labos.']},
      {id:'SCI-TEST1', code:'TST-2A', name:'Salle Tests\nLégers & Sûrs A', x:635, y:365, w:150, h:190, cat:'lab', clr:'L2', dim:'150 × 190 × 18',
       interior:'arena', factions:['SCI','SEC','CD'], rp:['Salle d’expériences pour SCP Sûrs/Légers avec vitre blindée et sas Classe-D.'], combat:['Évite les embouteillages à 50 joueurs grâce aux 2 salles jumelles.']},
      {id:'SCI-TEST2', code:'TST-2B', name:'Salle Tests\nEuclide B', x:815, y:365, w:150, h:190, cat:'lab', clr:'L3', dim:'150 × 190 × 20',
       interior:'arena', factions:['SCI','SEC','CD','ADM'], rp:['Salle renforcée dédiée aux tests Moyens/Euclide (035, 173, etc.) avec sas d’isolement.'], combat:['4 points d’accès contrôlés + galerie haute.']},
      {id:'LCZ-PC', code:'LCZ-PC', name:'Galerie Supervision\n& Contrôle Tests', x:710, y:570, w:180, h:65, cat:'lab', clr:'L2', dim:'180 × 65 × 14',
       interior:'control', factions:['SCI','SEC'], rp:['Consoles de verrouillage des sas TST-2A/2B, caméras et interphones.'], combat:['Surplombe l’arrivée Classe-D via le Noyau D.']},
      {id:'LCZ-SAS-B', code:'SAS-B2', name:'Sas Logistique &\nMatériel Est', x:1000, y:425, w:75, h:75, cat:'log', clr:'L2', dim:'75 × 75 × 16',
       interior:'airlock', factions:['LOG','SEC'], rp:['Sas matériel relié au Monte-charge Noyau B pour les caisses et cages Euclide.'], combat:['Lien rapide vers les chambres Est.']},

      // AILE OUEST : 6 CHAMBRES CONFINEMENT LÉGER (L-01..L-06)
      {id:'L-01', code:'L-01', name:'L-01 · Pacifique\n(type SCP-999 / 131)', x:45, y:75, w:175, h:135, cat:'light', clr:'L1-L2', dim:'175 × 135 × 15',
       interior:'chamber', factions:['SCI','CD','SEC'], rp:['Cellule vitrée chaleureuse et interactive pour anomalies pacifiques/explorables.'], combat:['Secteur Nord-Ouest calme.']},
      {id:'L-02', code:'L-02', name:'L-02 · Machine Raffinage\n(type SCP-914)', x:45, y:225, w:175, h:145, cat:'light', clr:'L2', dim:'175 × 145 × 16',
       interior:'chamber_hex', factions:['SCI','CD','SEC'], rp:['Cabines Entrée/Sortie + sélecteur de réglage (Rough → Very Fine) pour cartes/objets.'], combat:['Objectif prioritaire en révolte ou infiltration.']},
      {id:'L-03', code:'L-03', name:'L-03 · Coffre Objets Sûrs\n(500 / 714 / 1025)', x:45, y:385, w:175, h:145, cat:'light', clr:'L2', dim:'175 × 145 × 15',
       interior:'racks', factions:['SCI','SEC'], rp:['Casiers individuels blindés pour artefacts Sûrs et table d’examen.'], combat:['Très convoité lors d’un raid pour ses objets.']},
      {id:'L-04', code:'L-04', name:'L-04 · Enceinte Bio-Sûre\n& Botanique Légère', x:45, y:545, w:175, h:145, cat:'light', clr:'L2', dim:'175 × 145 × 15',
       interior:'chamber', factions:['SCI','LOG'], rp:['Serre confinée pour végétaux/champignons anormaux non-létaux.'], combat:['Proche couloir Sud-Ouest.']},
      {id:'L-05', code:'L-05', name:'L-05 · Distributeur &\nFluide Anormal (294)', x:260, y:75, w:165, h:135, cat:'light', clr:'L1-L2', dim:'165 × 135 × 15',
       interior:'chamber', factions:['SCI','CD','SEC'], rp:['Alcôve sécurisée abritant un distributeur ou bassin fluide interactif.'], combat:['Reliée à la gaine Nord.']},
      {id:'L-06', code:'L-06', name:'L-06 · Chambre Sensorielle\n& Acoustique Sûre', x:260, y:545, w:165, h:145, cat:'light', clr:'L2', dim:'165 × 145 × 15',
       interior:'chamber', factions:['SCI','CD','SEC'], rp:['Enceinte acoustique/optique modulable pour anomalies sensorielles légères.'], combat:['Proche du stockage matériel Sud.']},

      // AILE EST : 6 CHAMBRES CONFINEMENT MOYEN / EUCLIDE (M-01..M-06)
      {id:'M-01', code:'M-01', name:'M-01 · Masque Possessif\n(type SCP-035)', x:1155, y:75, w:150, h:135, cat:'medium', clr:'L3', dim:'150 × 135 × 16',
       interior:'chamber_hex', factions:['SCI','CD','SEC'], rp:['Vitrine blindée sous atmosphère contrôlée avec sas double et gaz neutralisant.'], combat:['Proche gaine Nord-Est.']},
      {id:'M-02', code:'M-02', name:'M-02 · Sculpture Réactive\n(type SCP-173)', x:1345, y:75, w:170, h:145, cat:'medium', clr:'L2-L3', dim:'170 × 145 × 18',
       interior:'chamber', factions:['SCI','CD','SEC'], rp:['Sas de nettoyage à 3 personnes + passerelle d’observation haute vitrée.'], combat:['Zone isolée au −2 (loin de l’infirmerie et de l’entrepôt).']},
      {id:'M-03', code:'M-03', name:'M-03 · Espace Anormal\n(type SCP-3008 / Portails)', x:1345, y:235, w:170, h:140, cat:'medium', clr:'L3', dim:'170 × 140 × 18',
       interior:'chamber_hex', factions:['SCI','SEC','CD'], rp:['Porte/seuil d’anomalie spatiale stable de classe Euclide avec balises de retour.'], combat:['Goulet facile à verrouiller côté couloir Est.']},
      {id:'M-04', code:'M-04', name:'M-04 · Humanoïde Euclide\n(Cellule Surveillée)', x:1345, y:390, w:170, h:140, cat:'medium', clr:'L2-L3', dim:'170 × 140 × 16',
       interior:'chamber', factions:['SCI','SEC','CD'], rp:['Quartier humanoïde moyen avec sas de fouille, interphone et verrou magnétique.'], combat:['Fait face au Sas B2.']},
      {id:'M-05', code:'M-05', name:'M-05 · Entité Visuelle /\nMémétique Moyenne', x:1155, y:545, w:150, h:145, cat:'medium', clr:'L3', dim:'150 × 145 × 16',
       interior:'chamber', factions:['SCI','SEC'], rp:['Filtres optiques et vitre polarisante pour anomalie cognitive/visuelle Euclide.'], combat:['Angle Sud-Est intérieur.']},
      {id:'M-06', code:'M-06', name:'M-06 · Quarantaine Organique\nEuclide', x:1345, y:545, w:170, h:145, cat:'medium', clr:'L3', dim:'170 × 145 × 17',
       interior:'surgical', factions:['SCI','MED','SEC'], rp:['Enceinte biologique Euclide sous pression négative avec sas combiné.'], combat:['Angle Sud-Est extérieur.']},

      // SUD −2 : STOCKAGE, MAINTENANCE, RÉCEPTION CD & LABO
      {id:'LCZ-STO', code:'STO-2', name:'Réserve Matériel\nTests & Cages Légères', x:265, y:745, w:225, h:145, cat:'log', clr:'LOG-L2', dim:'225 × 145 × 16',
       interior:'crates', factions:['LOG','SEC','SCI'], rp:['Matériel de tests, combinaisons et caisses d’équipement pour les 2 ailes.'], combat:['Couvertures logistiques au Sud-Ouest.']},
      {id:'LCZ-MNT2', code:'MNT-2', name:'Maintenance & Réseau\nSas Zone −2', x:525, y:745, w:195, h:145, cat:'tech', clr:'ING-L2', dim:'195 × 145 × 15',
       interior:'control', factions:['LOG','SEC'], rp:['Sous-tableau électrique, ventilation et accès conduits techniques de −2.'], combat:['Juste à l’Ouest du Noyau D.']},
      {id:'LCZ-ESC-D', code:'ESC-CD', name:'Sas Réception Classe-D\n& Tri Expériences', x:880, y:745, w:195, h:145, cat:'sec', clr:'L2', dim:'195 × 145 × 15',
       interior:'airlock', factions:['SEC','SCI','CD'], rp:['Zone d’attente et fouille des Classe-D arrivant du CDC (−1) par l’escalier Noyau D.'], combat:['Point de blocage clé en cas de révolte pendant un transfert.']},
      {id:'LCZ-LAB2', code:'LAB-2', name:'Labo Analyse Bio\n& Rapports −2', x:1105, y:745, w:215, h:145, cat:'lab', clr:'L2', dim:'215 × 145 × 15',
       interior:'medical', factions:['SCI','MED'], rp:['Autopsie légère, prélèvements après test et centralisation des dossiers −2.'], combat:['Juste sous l’aile Euclide.']}
    ]
  },
  {
    level: -3,
    w: 1560, h: 960,
    title: 'NIVEAU −3 · CONFINEMENT LOURD (HCZ) & CŒUR RÉACTEUR / ÉGOUTS',
    subtitle: '1560 × 960 studs · Zone critique L4–L5 : 10 Enceintes Keter dédiées (096, 049, 106, 682, 079, 939...), Arène TST-3, Réacteur, Égouts & Ogive Alpha',
    corridors: [
      // Boucle principale HCZ (X:240..1325, Y:330..720) & Ailes Nord (Y:142..330)
      {d:'M 240 142 V 720 H 1325 V 142 M 240 330 H 1325', w:22},
      // Axe horizontal central Y:460 + montées alignées X:560 et X:1035 (du Nord MED/LOCK au Réacteur)
      {d:'M 240 460 H 432 M 488 460 H 1112 M 1168 460 H 1345 M 560 260 V 490 M 1035 260 V 490', w:22},
      // Raccords Noyaux C et D + entrées Ouest/Est de TST-3
      {d:'M 800 220 V 257 M 800 313 V 345 M 560 395 H 635 M 965 395 H 1035', w:20},
      {d:'M 800 620 V 647 M 800 703 V 720', w:22},
      // Nord Médical Lourd & Lockdown autour de Noyau C (800, 285)
      {d:'M 560 285 H 772 M 828 285 H 1035', w:18},
      // Aile Ouest (H-01..H-05)
      {d:'M 220 142 H 240 M 220 297 H 240 M 220 457 H 240 M 220 617 H 260', w:18},
      {d:'M 342 690 V 720', w:18},
      // Aile Est (H-06..H-10)
      {d:'M 1305 142 H 1345 M 1325 305 H 1345 M 1325 617 H 1345', w:18},
      {d:'M 1230 210 V 330', w:18},
      // Sud Égouts, Géothermie, Tunnel Secours & Ogive Alpha
      {d:'M 377 720 V 745 M 622 720 V 745 M 977 720 V 745 M 1212 720 V 745', w:18}
    ],
    vents: [
      {d:'M 265 820 H 95 V 480 H 432', label:'Collecteur Égouts Profonds (depuis Surface DRAIN / futur IC)'},
      {d:'M 800 703 V 915 H 1212 V 890', label:'Gaine blindée Câbles Haute Tension → Ogive Alpha'},
      {d:'M 220 142 H 700 M 900 142 H 1155', label:'Galerie technique supérieure Keter (Contournement Bastion TAC-3)'}
    ],
    cameras: [
      {x:560,y:330,deg:0,label:'CAM-31 (Carrefour TST-3)'},
      {x:560,y:460,deg:0,label:'CAM-32 (Cœur Réacteur Ouest)'},
      {x:1035,y:460,deg:180,label:'CAM-33 (Cœur Réacteur Est)'},
      {x:800,y:720,deg:270,label:'CAM-34 (Noyau D Profond)'},
      {x:1212,y:720,deg:180,label:'CAM-35 (Sas Ogive Alpha)'},
      {x:240,y:480,deg:270,label:'CAM-36 (Aile Ouest Keter)'},
      {x:1325,y:480,deg:270,label:'CAM-37 (Aile Est Keter)'}
    ],
    covers: [
      {x:415,y:325,w:26,h:10},{x:1150,y:325,w:26,h:10},
      {x:495,y:715,w:26,h:10},{x:1080,y:715,w:26,h:10},
      {x:235,y:400,w:10,h:26},{x:1320,y:400,w:10,h:26}
    ],
    doors: [
      {x:522,y:460,v:true,badge:'SAS-A3',clr:'L3',pos:'top', type:'AIRLOCK', name:'Sas Blindé Lourd Ouest (HCZ)', note:'Sas pressurisé épais L3 protégeant l’accès entre Noyau A, Contrôle Réacteur et HCZ.'},
      {x:1078,y:460,v:true,badge:'SAS-B3',clr:'L3',pos:'top', type:'AIRLOCK', name:'Sas Fret Blindé Lourd Est (HCZ)', note:'Double porte blindée large L3 entre Monte-charge Noyau B et les Générateurs −3.'},
      {x:800,y:320,v:false,badge:'TAC-3',clr:'L4',pos:'right', type:'CHK', name:'Checkpoint Tactique Bastion MTF (−3)', note:'Checkpoint blindé lourd L4 entre Noyau C / Bastion TAC-3 et l’Arène Cross-Test TST-3.'},
      {x:240,y:265,v:false,badge:'BL-O',clr:'L4',pos:'right', type:'BLAST', name:'Porte Anti-Souffle Keter Ouest', note:'Massive porte blast hydraulique (commandée depuis LOCK-3) isolant H-01..H-05 (096, 049, 106).'},
      {x:1325,y:265,v:false,badge:'BL-E',clr:'L4',pos:'left', type:'BLAST', name:'Porte Anti-Souffle Keter Est', note:'Massive porte blast hydraulique (commandée depuis LOCK-3) isolant H-06..H-10 (079, 682, 939).'},
      {x:377,y:732,v:false,badge:'EAUX',clr:'ING',pos:'right', type:'KEYCARD', name:'Porte Étanche Égouts Profonds', note:'Cloison étanche à badge ING/L3 fermant le passage entre couloir Sud −3 et EAUX-3.'},
      {x:1212,y:732,v:false,badge:'OGIVE',clr:'L5',pos:'right', type:'BLAST', name:'Porte Sas Bunker Ogive Alpha (L5)', note:'Porte blindée ultime L5 à double validation (Directeur + Chef Sécu) devant l’Ogive Alpha.'}
    ],
    rooms: [
      // NORD-CENTRE : MÉDICAL LOURD + BASTION MTF + LOCKDOWN
      {id:'HCZ-MED', code:'MED-3', name:'Infirmerie Lourde &\nDécontamination −3', x:525, y:165, w:155, h:95, cat:'med', clr:'MED-L4', dim:'155 × 95 × 14',
       interior:'medical', factions:['MED','SEC'], rp:['Traumatologie lourde MTF, soins Hazmat et sas de stérilisation biologique.'], combat:['Flanc Ouest du Noyau C.']},
      {id:'HCZ-TAC', code:'TAC-3', name:'Bastion MTF &\nArmurerie Lourde −3', x:700, y:120, w:200, h:100, cat:'sec', clr:'L4', dim:'200 × 100 × 16',
       interior:'armory', factions:['SEC','ADM'], rp:['Armurerie lourde MTF (boucliers, fusils lourds, kits de reconfinement Keter) sur Noyau C.'], combat:['Point de départ des contre-attaques majeures.']},
      {id:'HCZ-LOCK', code:'LOCK-3', name:'Poste Contrôle Lockdown\n& Alerte Keter', x:920, y:165, w:155, h:95, cat:'sec', clr:'L4', dim:'155 × 95 × 14',
       interior:'control', factions:['SEC','ADM'], rp:['Fermeture des portes blast Ouest/Est et suivi des capteurs de confinement lourd.'], combat:['Flanc Est du Noyau C.']},

      // CENTRE : ARÈNE CROSS-TEST LOURD + RÉACTEUR & ÉNERGIE
      {id:'HCZ-ARENA', code:'TST-3', name:'Arène Cross-Test Lourd\n& Reconfinement', x:635, y:345, w:330, h:100, cat:'lab', clr:'L4', dim:'330 × 100 × 24',
       interior:'arena', factions:['SCI','SEC','ADM','CD'], rp:['Grande arène blindée pour tests Keter ou capture de brèches + passerelle O5.'], combat:['Surplombe directement l’axe Noyau A ↔ B.']},
      {id:'TEC-MAINT', code:'MNT-3', name:'Contrôle Réacteur\n& Délestage', x:505, y:490, w:115, h:120, cat:'log', clr:'ING-L3', dim:'115 × 120 × 15',
       interior:'control', factions:['LOG','SEC'], rp:['Poste vitré supervisant le Cœur Réacteur : gestion de l’énergie et des sas du Site.'], combat:['À l’Est du Noyau A.']},
      {id:'TEC-REAC', code:'REAC-3', name:'Cœur Réacteur Principal\n& Turbines', x:635, y:485, w:330, h:135, cat:'tech', clr:'ING-L3', dim:'330 × 135 × 28',
       interior:'reactor', factions:['LOG','HOSTILE','SEC'], rp:['Centre vital du site : couper le cœur déclenche un Blackout général et menace les chambres Keter.'], combat:['Passerelles sur 2 hauteurs : théâtre de combats épiques.']},
      {id:'TEC-GEN', code:'GEN-3', name:'Générateurs Secours\n& Batteries', x:980, y:490, w:115, h:120, cat:'tech', clr:'ING', dim:'115 × 120 × 16',
       interior:'racks', factions:['LOG'], rp:['Groupes électrogènes et batteries de secours alimentant l’éclairage d’urgence.'], combat:['À l’Ouest du Noyau B.']},

      // AILE OUEST : 5 CHAMBRES LOURDES (H-01..H-05)
      {id:'H-01', code:'H-01', name:'H-01 · Cellule Aveugle\n(type SCP-096)', x:45, y:75, w:175, h:135, cat:'heavy', clr:'L4', dim:'175 × 135 × 20',
       interior:'blind_cell', factions:['SCI','SEC','CD'], rp:['ZÉRO vitre directe ! Cube d’acier opaque + double sas anti-regard + capteurs de mouvement.'], combat:['Séparée physiquement de 049 : confinement strict anti-regard.']},
      {id:'H-02', code:'H-02', name:'H-02 · Quartier Chirurgical\n(type SCP-049)', x:45, y:225, w:175, h:145, cat:'heavy', clr:'L4', dim:'175 × 145 × 18',
       interior:'surgical', factions:['SCI','SEC','CD'], rp:['Cellule humanoïde + table d’opération vitrée + sas d’isolement 049-2.'], combat:['Permet tests médicaux et gestion des infectés séparément de 096.']},
      {id:'H-03', code:'H-03', name:'H-03 · Cube Isolé\n(type SCP-106)', x:45, y:385, w:175, h:145, cat:'heavy', clr:'L4', dim:'175 × 145 × 24',
       interior:'chamber_hex', factions:['SCI','SEC','CD'], rp:['Cube magnétique suspendu sur électro-aimants + passerelle + console de rappel.'], combat:['Grande hauteur verticale pour protocole de reconfinement.']},
      {id:'H-04', code:'H-04', name:'H-04 · Chambre Cryo\n& Thermique Lourde', x:45, y:545, w:175, h:145, cat:'heavy', clr:'L3-L4', dim:'175 × 145 × 18',
       interior:'chamber', factions:['SCI','LOG','SEC'], rp:['Enceinte cryogénique directement couplée au refroidissement du Réacteur.'], combat:['Chute de confinement si blackout prolongé.']},
      {id:'H-05', code:'H-05', name:'H-05 · Ruche &\nPathogène Lourd (008/610)', x:260, y:545, w:165, h:145, cat:'heavy', clr:'L4', dim:'165 × 145 × 18',
       interior:'chamber', factions:['SCI','MED','SEC'], rp:['Enceinte biologique L4 avec incinérateur d’urgence et double sas pressurisé.'], combat:['Ouvre sur le couloir Sud-Ouest HCZ.']},

      // AILE EST : 5 CHAMBRES LOURDES (H-06..H-10)
      {id:'H-06', code:'H-06', name:'H-06 · Cage Faraday\nIA Isolée (079)', x:1155, y:75, w:150, h:135, cat:'heavy', clr:'L4', dim:'150 × 135 × 16',
       interior:'racks', factions:['SCI','LOG','HOSTILE'], rp:['Serveur ancien isolé du réseau ; pont câble débrayable manuellement.'], combat:['Rebrancher le pont = piratage des portes du site !']},
      {id:'H-07', code:'H-07', name:'H-07 · Cuve Blindée\nKeter Majeur (682)', x:1345, y:75, w:170, h:145, cat:'heavy', clr:'L4-L5', dim:'170 × 145 × 26',
       interior:'chamber_hex', factions:['SCI','SEC','CD'], rp:['Fosse d’acide/béton armé + passerelle supérieure + vannes d’inondation.'], combat:['Demande une escouade MTF complète pour reconfinement.']},
      {id:'H-08', code:'H-08', name:'H-08 · Enceinte\nChimique / Pression', x:1345, y:235, w:170, h:140, cat:'heavy', clr:'L3-L4', dim:'170 × 140 × 18',
       interior:'chamber', factions:['SCI','LOG'], rp:['Chambre pressurisée à gaz neutre avec sas de décompression.'], combat:['Cuves extérieures comme couvertures.']},
      {id:'H-09', code:'H-09', name:'H-09 · Fosse Sombre\nAcoustique (939)', x:1345, y:390, w:170, h:140, cat:'heavy', clr:'L4', dim:'170 × 140 × 20',
       interior:'chamber', factions:['SCI','SEC','CD'], rp:['Enceinte sombre insonorisée à plusieurs niveaux avec capteurs sonores.'], combat:['Très tendu pendant un blackout !']},
      {id:'H-10', code:'H-10', name:'H-10 · Anomalie\nSpatiale [Hook MS]', x:1345, y:545, w:170, h:145, cat:'hook', clr:'L4 / MS', dim:'170 × 145 × 22',
       interior:'chamber_hex', factions:['SCI','SEC','HOSTILE'], rp:['Faille dimensionnelle stabilisée (futur portail Main du Serpent).'], combat:['SCP spatial aujourd’hui, point d’entrée surnaturel plus tard.']},

      // SUD −3 : ÉGOUTS, GÉOTHERMIE, TUNNEL & OGIVE ALPHA
      {id:'TEC-EAUX', code:'EAUX-3', name:'Traitement Eaux &\nÉgouts Profonds [IC]', x:265, y:745, w:225, h:145, cat:'tech', clr:'ING', dim:'225 × 145 × 20',
       interior:'pipes', factions:['LOG','CD','HOSTILE'], rp:['Bassins de refroidissement du réacteur + collecteur relié à Surface DRAIN (futur tunnel IC).'], combat:['Passerelles étroites au-dessus des eaux profondes.']},
      {id:'TEC-GEO', code:'GEO-3', name:'Station Géothermique\n& Refroidissement', x:525, y:745, w:195, h:145, cat:'log', clr:'ING', dim:'195 × 145 × 18',
       interior:'pipes', factions:['LOG'], rp:['Circuit secondaire de refroidissement entretenu par les Ingénieurs.'], combat:['Juste à l’Ouest du Noyau D.']},
      {id:'TEC-TUN', code:'TUN-3', name:'Tunnel d’Évacuation\nSecours Profond', x:880, y:745, w:195, h:145, cat:'admin', clr:'L3', dim:'195 × 145 × 16',
       interior:'bunker', factions:['ADM','SEC','SCI'], rp:['Couloir blindé de repli vers le Noyau D ou vers le Bunker Ogive.'], combat:['Zone tampon devant l’Ogive Alpha.']},
      {id:'TEC-OGIV', code:'OGIVE', name:'Bunker Commandement\n& Ogive Alpha (L5)', x:1105, y:745, w:215, h:145, cat:'sec', clr:'L5', dim:'215 × 145 × 18',
       interior:'bunker', factions:['ADM','SEC'], rp:['Salle ultime du complexe : déclenchement protocole Ogive Alpha / Lockdown total.'], combat:['Double validation Directeur + Chef Sécu derrière un sas ultra-blindé.']}
    ]
  }
];

const MTF_FLOOR =   {
    level: 'mtf',
    w: 1560, h: 960,
    hideCores: true,
    title: 'COMPLEXE EXTERNE · BASE MTF (FOB) & COMMANDEMENT O5 / ALPHA-1',
    subtitle: '1560 × 960 studs · Situé hors périmètre à l’Est de Gate B : Spawn MTF, CQB/Garage/Héliport & Aile L5 O5 + Alpha-1 isolée',
    perimeter: {x:235, y:90, w:1275, h:785},
    corridors: [
      // Route Blindée depuis Site Foxtrot (Gate B Est → Portail FOB → Boucle Centrale)
      {d:'M 15 460 H 475', w:26, kind:'road'},
      {d:'M 102 430 V 460', w:18},
      // Boucle Centrale FOB MTF (X:475..975, Y:382..678) + Traversant Y:536 + X:722 + Allées alignées
      {d:'M 475 382 H 975 V 678 H 407 V 700 M 475 678 V 382', w:20},
      {d:'M 475 536 H 975 M 722 382 V 678 M 475 250 V 382', w:20},
      // Allée Nord (Stand CQB, Garage, Infirmerie, Centre Radio)
      {d:'M 437 250 H 795 M 795 235 V 382 M 490 235 V 250 M 437 250 V 265 M 660 250 V 265', w:18},
      // Connexion Miradors Ouest
      {d:'M 244 163 V 400 M 244 520 V 785', w:16},
      // Sud FOB (Héliport, Mess)
      {d:'M 640 678 V 700 M 887 678 V 700', w:18},
      // Secteur Est O5 & Alpha-1 (isolé derrière Sas L5 O5-SAS à Y:460)
      {d:'M 975 460 H 1145 M 1320 460 H 1355 M 975 678 H 1145', w:20},
      {d:'M 1335 292 V 590 M 1320 292 H 1355', w:18}
    ],
    vents: [
      {d:'M 244 700 H 335', label:'Câblage blindé & tunnel technique Générateur ↔ Mirador SO'},
      {d:'M 930 175 H 1230 V 215', label:'Conduit sécurisé liaison Garage FOB ↔ Poste Alpha-1 (Verrouillé L5)'}
    ],
    cameras: [
      {x:185,y:460,deg:180,label:'CAM-M1 (Route Gate B ←→ FOB)'},
      {x:475,y:382,deg:0,label:'CAM-M2 (Allée Nord CQB/Garage)'},
      {x:475,y:678,deg:0,label:'CAM-M3 (Héliport Tactique MTF)'},
      {x:975,y:460,deg:0,label:'CAM-M4 (Sas L5 Secteur O5)'},
      {x:1335,y:292,deg:90,label:'CAM-M5 (Couloir Quartiers O5 / A1)'},
      {x:975,y:678,deg:0,label:'CAM-M6 (Aire VIP / Blindés O5)'}
    ],
    covers: [
      {x:580,y:377,w:26,h:10},{x:820,y:377,w:26,h:10},
      {x:580,y:673,w:26,h:10},{x:820,y:673,w:26,h:10},
      {x:470,y:485,w:10,h:24},{x:970,y:410,w:10,h:24}
    ],
    doors: [
      {x:192,y:460,v:true,badge:'FOB-1',clr:'L3',pos:'top', type:'GATE', name:'Portail Blindé & Herse FOB', note:'Double herse + portail blindé lourd contrôlant la route entre Gate B et le camp MTF.'},
      {x:327,y:460,v:true,badge:'CHK-M',clr:'L3',pos:'bottom', type:'CHK', name:'Checkpoint Militaire Entrée FOB', note:'Poste de contrôle gardé (L3) devant CHK-FOB filtrant piétons et véhicules entrant dans le camp.'},
      {x:1004,y:460,v:true,badge:'O5-L5',clr:'L5',pos:'top', type:'BLAST', name:'Sas Blindé Biométrique O5 (L5)', note:'Lourde porte blast biométrique L5 isolant complètement l’aile Conseil O5 & Alpha-1 du camp MTF.'},
      {x:1335,y:572,v:false,badge:'VIP-A1',clr:'L5',pos:'right', type:'KEYCARD', name:'Porte Blindée Escorte VIP O5', note:'Porte blindée L5 réservée aux O5 et Alpha-1 entre leurs quartiers et l’Héliport Privé.'}
    ],
    rooms: [
      // CONNEXION SITE FOXTROT & PÉRIMÈTRE OUEST
      {id:'MTF-LINK', code:'VERS GATE B', name:'Autoroute Est\n← Site Foxtrot (150 st)', x:30, y:345, w:145, h:85, cat:'surf', clr:'L2', dim:'Liaison 150 st',
       interior:'none', factions:['SEC','ADM','LOG'], rp:['Axe routier reliant directement Gate B de Site Foxtrot à l’Avant-Poste MTF (15–20s en blindé).'], combat:['Zone de transit convois & renforts Code Rouge.']},
      {id:'MTF-T1', code:'MIR-F1', name:'Mirador\nN-O FOB', x:215, y:105, w:58, h:58, cat:'sec', clr:'L3', dim:'58 × 58 × 28',
       interior:'tower', factions:['SEC'], rp:['Tour de guet surveillant l’approche depuis Gate B et le périmètre Nord.'], combat:['Couvre le portail principal contre les raids.']},
      {id:'MTF-T2', code:'MIR-F2', name:'Mirador\nS-O FOB', x:215, y:785, w:58, h:58, cat:'sec', clr:'L3', dim:'58 × 58 × 28',
       interior:'tower', factions:['SEC'], rp:['Tour de guet Sud couvrant la route et le Générateur FOB.'], combat:['Feu croisé avec MIR-F1.']},
      {id:'MTF-PORT', code:'PORT-FOB', name:'Portail FOB\n& Sas Blindé', x:220, y:400, w:90, h:120, cat:'sec', clr:'L3', dim:'90 × 120 × 20',
       interior:'gate', factions:['SEC','ADM'], rp:['Double herse blindée contrôlant l’accès routier au Complexe MTF externe.'], combat:['Premier verrou anti-intrusion extérieur.']},
      {id:'MTF-CHK', code:'CHK-FOB', name:'Poste Contrôle &\nBadges MTF', x:345, y:410, w:100, h:100, cat:'sec', clr:'L3', dim:'100 × 100 × 15',
       interior:'desk', factions:['SEC','ADM'], rp:['Vérification des identités avant d’entrer dans le camp MTF ou l’aile O5.'], combat:['Sas piéton et briefing d’entrée.']},

      // NORD FOB : ENTRAÎNEMENT, GARAGE, MÉDICAL & RADIO
      {id:'MTF-CQB', code:'MTF-CQB', name:'Stand de Tir &\nParcours CQB MTF', x:345, y:105, w:290, h:130, cat:'sec', clr:'L2', dim:'290 × 130 × 16',
       interior:'range', factions:['SEC'], rp:['Cibles mouvantes et parcours CQB pour occuper et entraîner les MTF hors alerte !'], combat:['Armes d’exercice & couverture tactique.']},
      {id:'MTF-GAR', code:'MTF-GAR', name:'Garage Blindés &\nConvois d’Intervention', x:660, y:105, w:270, h:130, cat:'log', clr:'L3', dim:'270 × 130 × 20',
       interior:'parking', factions:['SEC','LOG'], rp:['Véhicules blindés légers et fourgons tactiques prêts à partir vers Gate B en 15 secondes.'], combat:['Couvertures véhicules pour défendre la cour Nord.']},
      {id:'MTF-MED', code:'MTF-MED', name:'Infirmerie Campagne\n& Soins MTF', x:345, y:265, w:185, h:95, cat:'med', clr:'MED', dim:'185 × 95 × 14',
       interior:'medical', factions:['LOG','SEC'], rp:['Soins rapides pour les opérateurs revenant d’une brèche en Surface ou du −3.'], combat:['Proche du portail d’entrée.']},
      {id:'MTF-RAD', code:'MTF-RAD', name:'Centre Radio, Drones\n& Supervision CCTV Site', x:555, y:265, w:210, h:95, cat:'sec', clr:'L3', dim:'210 × 95 × 15',
       interior:'control', factions:['SEC','ADM'], rp:['Écrans Portcam reliés en direct à Site Foxtrot pour suivre émeutes et brèches depuis l’extérieur !'], combat:['Déclenche le déploiement MTF vers Gate B.']},

      // CENTRE FOB : CASERNE, ARMURERIE, BRIEFING & LOGISTIQUE
      {id:'MTF-CAS', code:'MTF-CAS', name:'Caserne, Vestiaires &\nSpawn Principal MTF', x:505, y:402, w:205, h:123, cat:'sec', clr:'L3', dim:'205 × 123 × 16',
       interior:'barracks', factions:['SEC'], rp:['Spawn principal MTF (Nu-7, E-11…) à l’extérieur du complexe, fidèle au Lore SCP !'], combat:['Accès direct vers l’Armurerie et le Garage.']},
      {id:'MTF-ARM', code:'MTF-ARM2', name:'Armurerie Lourde MTF\n& Boucliers / Kits', x:735, y:402, w:195, h:123, cat:'sec', clr:'L3-L4', dim:'195 × 123 × 16',
       interior:'armory', factions:['SEC'], rp:['Fusils d’assaut, boucliers balistiques, kits SCRAMBLE (096) et grenades de reconfinement.'], combat:['Cœur matériel du FOB MTF.']},
      {id:'MTF-BRF', code:'MTF-CMD', name:'Salle Opérations &\nBriefing Tactique MTF', x:505, y:548, w:205, h:110, cat:'sec', clr:'L3', dim:'205 × 110 × 15',
       interior:'meeting', factions:['SEC','ADM'], rp:['Table holo/carte du Site Foxtrot pour planifier les assauts ou reconfinements avant départ.'], combat:['Face au Héliport tactique.']},
      {id:'MTF-STO', code:'MTF-LOG', name:'Dépôt Munitions &\nRavitaillement FOB', x:735, y:548, w:195, h:110, cat:'log', clr:'LOG-L3', dim:'195 × 110 × 16',
       interior:'crates', factions:['LOG','SEC'], rp:['Réserve munitions et ravitaillement autonome du complexe MTF externe.'], combat:['Point de livraison des convois logistiques.']},

      // SUD FOB : GÉNÉRATEUR, HÉLIPORT & MESS
      {id:'MTF-GEN', code:'FOB-GEN', name:'Générateur Autonome\n& Antennes Sécurisées', x:335, y:700, w:145, h:150, cat:'tech', clr:'ING-L3', dim:'145 × 150 × 16',
       interior:'racks', factions:['LOG','HOSTILE'], rp:['Alimentation électrique indépendante de Site Foxtrot (reste allumée même si REAC-3 tombe !).'], combat:['Cible secondaire en cas de raid externe.']},
      {id:'MTF-HELI', code:'HELI-MTF', name:'Double Héliport Tactique\nDéploiement MTF', x:505, y:700, w:270, h:150, cat:'surf', clr:'L3', dim:'270 × 150 × —',
       interior:'helipad', factions:['SEC','ADM'], rp:['Déploiement héliporté rapide vers l’Héliport principal de Site Foxtrot en cas d’urgence absolue.'], combat:['Aire dégagée Sud du camp.']},
      {id:'MTF-DORM', code:'MTF-VIE', name:'Mess & Détente\nOpérateurs MTF', x:800, y:700, w:175, h:150, cat:'admin', clr:'L2', dim:'175 × 150 × 14',
       interior:'cafe', factions:['SEC'], rp:['Cantine et zone repos des opérateurs entre deux interventions.'], combat:['Proche du Sas VIP O5.']},

      // EST : AILE COMMANDEMENT O5 & ESCORTE ALPHA-1 (NIVEAU L5)
      {id:'O5-SAS', code:'SAS-O5', name:'Sas L5\nSecteur O5', x:1030, y:418, w:85, h:84, cat:'sec', clr:'L5', dim:'85 × 84 × 16',
       interior:'airlock', factions:['ADM','SEC'], rp:['Verrou blindé L5 isolant totalement l’aile O5 & Alpha-1 du reste du camp MTF.'], combat:['Seuls les O5 et leur garde Alpha-1 passent librement.']},
      {id:'O5-A1', code:'A1-POST', name:'Base & Armurerie\nAlpha-1 « Red Right Hand »', x:1145, y:215, w:175, h:155, cat:'sec', clr:'L5', dim:'175 × 155 × 16',
       interior:'armory', factions:['SEC','ADM'], rp:['Spawn & équipement d’élite de l’escorte personnelle du Conseil O5 (Alpha-1).'], combat:['Protège l’accès aux bureaux O5 et organise les escortes VIP vers Site Foxtrot.']},
      {id:'O5-BRF', code:'O5-SAL', name:'Salle du Conseil O5\n& Visio Directeur Site', x:1145, y:402, w:175, h:155, cat:'admin', clr:'L5', dim:'175 × 155 × 16',
       interior:'meeting', factions:['ADM'], rp:['Table du Conseil O5 pour voter décisions critiques, cross-tests Keter et codes d’urgence à distance.'], combat:['Centre politique de la Fondation hors danger CD.']},
      {id:'O5-BUR', code:'O5-QG', name:'Quartiers Privés O5\n& Coffre L5', x:1355, y:215, w:135, h:155, cat:'admin', clr:'L5', dim:'135 × 155 × 15',
       interior:'offices', factions:['ADM'], rp:['Spawn O5 sécurisé à l’extérieur + dossiers classifiés niveau Thaumiel/O5.'], combat:['Zone retranchée extrême Est.']},
      {id:'O5-SYS', code:'O5-SYS', name:'Supervision Globale\nCCTV & Protocole Ogive', x:1355, y:402, w:135, h:155, cat:'tech', clr:'L5', dim:'135 × 155 × 15',
       interior:'control', factions:['ADM','SEC'], rp:['Monitoring global de Site Foxtrot + autorisation à distance Code Noir / évacuation.'], combat:['Doublon exécutif ultra-sécurisé de ADM-DIR (−1).']},
      {id:'O5-HELI', code:'HELI-VIP', name:'Héliport Privé & Convoi\nBlindé O5 / Alpha-1', x:1145, y:590, w:345, h:175, cat:'surf', clr:'L5', dim:'345 × 175 × —',
       interior:'helipad', factions:['ADM','SEC'], rp:['Héliport & garage blindé privé pour lancer des visites d’inspection officielles vers Gate B / ACC-0.'], combat:['Extraction immédiate des O5 si le FOB était attaqué.']}
    ]
  };
const ALL_FLOORS = [...FLOORS, MTF_FLOOR];

const layers = {rooms:true, tactical:true, vents:true, security:true, cores:true, hooks:true};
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

function drawInterior(r){
  const {x, y, w, h, interior} = r;
  let g = '<g opacity="0.48" pointer-events="none">';
  if(interior === 'blind_cell'){
    const sasW = Math.round(w * 0.26);
    g += `<rect x="${x+8}" y="${y+22}" width="${sasW}" height="${h-30}" fill="rgba(0,0,0,0.45)" stroke="#ef4444" stroke-width="1.4"/>`;
    g += `<rect x="${x+sasW+14}" y="${y+22}" width="${w-sasW-22}" height="${h-30}" fill="rgba(0,0,0,0.55)" stroke="#f87171" stroke-width="1.8"/>`;
    g += `<circle cx="${x+w-16}" cy="${y+32}" r="3.5" fill="#ef4444"/>`;
  } else if(interior === 'surgical'){
    const obsW = Math.round(w * 0.25);
    g += `<rect x="${x+6}" y="${y+20}" width="${obsW}" height="${h-26}" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="1" stroke-dasharray="3 2"/>`;
    g += `<rect x="${x+obsW+12}" y="${y+24}" width="${w-obsW-22}" height="${Math.round((h-34)*0.55)}" fill="rgba(0,0,0,0.35)" stroke="#2dd4bf" stroke-width="1"/>`;
    g += `<rect x="${x+obsW+24}" y="${y+h-36}" width="38" height="16" rx="2" fill="rgba(45,212,191,0.25)" stroke="#2dd4bf" stroke-width="1"/>`;
  } else if(interior === 'chamber' || interior === 'chamber_hex'){
    const obsW = Math.round(w * 0.27);
    g += `<rect x="${x+6}" y="${y+20}" width="${obsW}" height="${h-26}" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="1" stroke-dasharray="3 2"/>`;
    if(interior === 'chamber_hex'){
      const cx = x + obsW + (w - obsW)/2, cy = y + h/2 + 4, rad = Math.min(w-obsW, h-28)*0.34;
      const pts = [0,1,2,3,4,5].map(i=>{
        const a = i*Math.PI/3;
        return `${(cx+rad*Math.cos(a)).toFixed(1)},${(cy+rad*Math.sin(a)).toFixed(1)}`;
      }).join(' ');
      g += `<polygon points="${pts}" fill="rgba(0,0,0,0.35)" stroke="#facc15" stroke-width="1.2"/>`;
    } else {
      g += `<rect x="${x+obsW+10}" y="${y+22}" width="${w-obsW-18}" height="${h-30}" rx="3" fill="rgba(0,0,0,0.28)" stroke="rgba(255,255,255,0.4)" stroke-width="1"/>`;
    }
  } else if(interior === 'cells'){
    const cols = Math.floor((w - 20)/42);
    for(let i=0;i<cols;i++){
      g += `<rect x="${x+12+i*42}" y="${y+22}" width="34" height="28" fill="rgba(0,0,0,0.35)" stroke="#f59e0b" stroke-width="0.9"/>`;
      g += `<rect x="${x+12+i*42}" y="${y+h-38}" width="34" height="28" fill="rgba(0,0,0,0.35)" stroke="#f59e0b" stroke-width="0.9"/>`;
    }
    g += `<line x1="${x+10}" y1="${y+58}" x2="${x+w-10}" y2="${y+58}" stroke="#facc15" stroke-width="1.5" stroke-dasharray="5 3"/>`;
  } else if(interior === 'arena'){
    const cx = x + w/2, cy = y + h/2 + 4;
    g += `<ellipse cx="${cx}" cy="${cy}" rx="${w*0.35}" ry="${h*0.34}" fill="rgba(0,0,0,0.35)" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="5 3"/>`;
    g += `<circle cx="${cx}" cy="${cy}" r="26" fill="rgba(239,68,68,0.18)" stroke="#f87171" stroke-width="1.2"/>`;
  } else if(interior === 'reactor'){
    const cx = x + w/2, cy = y + h/2 + 4;
    g += `<circle cx="${cx}" cy="${cy}" r="46" fill="rgba(14,165,233,0.18)" stroke="#38bdf8" stroke-width="1.5"/>`;
    g += `<circle cx="${cx}" cy="${cy}" r="22" fill="rgba(56,189,248,0.35)" stroke="#bae6fd" stroke-width="1.2"/>`;
    g += `<line x1="${x+12}" y1="${cy}" x2="${x+w-12}" y2="${cy}" stroke="#94a3b8" stroke-width="2"/>`;
  } else if(interior === 'helipad'){
    const cx = x + w/2, cy = y + h/2 + 4;
    g += `<circle cx="${cx}" cy="${cy}" r="44" fill="none" stroke="#facc15" stroke-width="2" stroke-dasharray="8 4"/>`;
    g += `<path d="M${cx-14} ${cy-18} V${cy+18} M${cx+14} ${cy-18} V${cy+18} M${cx-14} ${cy} H${cx+14}" stroke="#facc15" stroke-width="3"/>`;
  } else if(interior === 'crates'){
    const cols = Math.max(1, Math.min(3, Math.floor((w - 24) / 34)));
    for(let i=0;i<cols;i++) g += `<rect x="${x+12+i*34}" y="${y+24}" width="24" height="14" fill="rgba(0,0,0,0.35)" stroke="#a3e635" stroke-width="0.9"/>`;
    for(let i=0;i<cols;i++) g += `<rect x="${x+16+i*34}" y="${y+h-24}" width="22" height="14" fill="rgba(0,0,0,0.35)" stroke="#a3e635" stroke-width="0.9"/>`;
  } else if(interior === 'racks'){
    const cols = Math.min(5, Math.floor((w-24)/26));
    for(let i=0;i<cols;i++) g += `<rect x="${x+14+i*26}" y="${y+24}" width="16" height="${h-36}" fill="rgba(0,0,0,0.35)" stroke="#94a3b8" stroke-width="0.9"/>`;
  } else if(interior === 'medical'){
    for(let i=0;i<3;i++) g += `<rect x="${x+14+i*36}" y="${y+24}" width="24" height="15" rx="2" fill="rgba(45,212,191,0.22)" stroke="#2dd4bf" stroke-width="0.9"/>`;
  } else if(interior === 'cafe'){
    const cols = Math.max(3, Math.min(6, Math.floor((w - 36) / 48)));
    for(let i=0;i<cols;i++) g += `<circle cx="${x+32+i*48}" cy="${y+h-26}" r="10" fill="rgba(0,0,0,0.32)" stroke="#52b788" stroke-width="1"/>`;
  } else if(interior === 'range'){
    for(let i=0;i<5;i++) g += `<line x1="${x+22+i*36}" y1="${y+22}" x2="${x+22+i*36}" y2="${y+h-10}" stroke="#60a5fa" stroke-width="1" stroke-dasharray="3 2"/>`;
  } else if(interior === 'parking'){
    for(let i=0;i<4;i++) g += `<rect x="${x+12+i*32}" y="${y+26}" width="20" height="36" rx="3" fill="rgba(0,0,0,0.28)" stroke="#7dd3fc" stroke-width="0.9"/>`;
  }
  g += '</g>';
  return g;
}

function renderSVG(floor){
  const W = floor.w, H = floor.h;
  let out = `<svg class="blueprint" id="svg-${floor.level}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="grid-${floor.level}" width="16" height="16" patternUnits="userSpaceOnUse">
        <path d="M 16 0 L 0 0 0 16" fill="none" stroke="#162230" stroke-width="0.6"/>
      </pattern>
      <pattern id="gridM-${floor.level}" width="64" height="64" patternUnits="userSpaceOnUse">
        <rect width="64" height="64" fill="url(#grid-${floor.level})"/>
        <path d="M 64 0 L 0 0 0 64" fill="none" stroke="#1f3144" stroke-width="1"/>
      </pattern>
      <marker id="arr-sc-${floor.level}" markerWidth="6" markerHeight="6" refX="4.5" refY="3" orient="auto">
        <path d="M0,0 L6,3 L0,6 Z" fill="#38bdf8"/>
      </marker>
    </defs>
    <rect width="${W}" height="${H}" fill="#0b131d"/>
    <rect width="${W}" height="${H}" fill="url(#gridM-${floor.level})"/>
  `;

  if(floor.perimeter){
    const p = floor.perimeter;
    out += `<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="10" fill="none" stroke="#334155" stroke-width="3" stroke-dasharray="10 5"/>`;
  }

  if(floor.yard){
    const y = floor.yard;
    out += `<rect x="${y.x}" y="${y.y}" width="${y.w}" height="${y.h}" rx="8" fill="#131e2b" stroke="#2a3f55" stroke-width="1.5" stroke-dasharray="6 4"/>
            <text x="${y.x+16}" y="${y.y+18}" text-anchor="start" fill="#64748b" font-size="10" font-weight="700" letter-spacing="1">COUR TACTIQUE CENTRALE</text>
            <text x="${y.x+y.w-16}" y="${y.y+18}" text-anchor="end" fill="#64748b" font-size="10" font-weight="700" letter-spacing="1">CONVOIS · BUNKER · COUVERTURES</text>`;
  }

  for(const c of floor.corridors){
    const wallColor = c.kind==='road' ? '#334155' : '#3a5068';
    out += `<path d="${c.d}" fill="none" stroke="${wallColor}" stroke-width="${c.w+4}" stroke-linejoin="round" stroke-linecap="square"/>`;
  }
  for(const c of floor.corridors){
    const floorColor = c.kind==='road' ? '#17222f' : '#1b2836';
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
    if(floor.cameras){
      for(const cam of floor.cameras){
        const r = 36, a1 = (cam.deg-16)*Math.PI/180, a2 = (cam.deg+16)*Math.PI/180;
        const x1 = cam.x + r*Math.cos(a1), y1 = cam.y + r*Math.sin(a1);
        const x2 = cam.x + r*Math.cos(a2), y2 = cam.y + r*Math.sin(a2);
        out += `<path d="M${cam.x} ${cam.y} L${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="rgba(56,189,248,0.14)" stroke="rgba(56,189,248,0.4)" stroke-width="0.8"/>`;
        out += `<circle cx="${cam.x}" cy="${cam.y}" r="3.5" fill="#38bdf8" stroke="#082f49" stroke-width="1"/>`;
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
    for(const r of floor.rooms){
      if(r.cat==='hook' && !layers.hooks) continue;
      const pal = PALETTE[r.cat];
      const matchesFaction = factionFilter==='ALL' || r.factions.includes(factionFilter);
      const isSel = selectedRoomId === r.id;
      const lines = r.name.split('\n');
      const cx = r.x + r.w/2, cy = r.y + r.h/2;
      const fontSize = r.w < 75 ? 8.2 : (r.w < 98 ? 9 : 11);
      const dimmedClass = matchesFaction ? '' : 'dimmed';
      const selClass = isSel ? 'selected' : '';
      const dashAttr = pal.dashed ? 'stroke-dasharray="6 4"' : '';

      out += `<g class="room-group ${dimmedClass} ${selClass}" data-room="${r.id}">
        <rect class="room-box" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="4" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="1.8" ${dashAttr}/>
        ${drawInterior(r)}
        <rect x="${r.x+4}" y="${r.y+4}" width="${Math.min(50, r.w-8)}" height="14" rx="3" fill="rgba(0,0,0,0.55)"/>
        <text x="${r.x+8}" y="${r.y+13.5}" fill="${pal.stroke}" font-size="${r.w<70?7.2:8.2}" font-weight="700">${r.code}</text>
        ${r.w >= 70 ? `<text x="${r.x+r.w-6}" y="${r.y+13.5}" text-anchor="end" fill="#e2e8f0" font-size="7.8" font-weight="700">${r.clr}</text>` : `<text x="${cx}" y="${r.y+r.h-5}" text-anchor="middle" fill="#e2e8f0" font-size="7.2" font-weight="700">${r.clr}</text>`}`;

      const startY = cy - ((lines.length-1)*6.5) + 3;
      lines.forEach((ln, idx)=>{
        out += `<text x="${cx}" y="${startY + idx*13}" text-anchor="middle" fill="${pal.text}" font-size="${fontSize}" font-weight="700" style="text-shadow:0 1px 3px rgba(0,0,0,0.85)">${ln}</text>`;
      });

      if(r.h >= 72){
        out += `<text x="${cx}" y="${r.y+r.h-7}" text-anchor="middle" fill="rgba(255,255,255,0.6)" font-size="7.8">${r.dim.split(' × ').slice(0,2).join('×')} st</text>`;
      }
      out += `</g>`;
    }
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

      out += `<g class="door-group ${isSel?'selected':''}" data-door="${doorId}" transform="translate(${d.x},${d.y})">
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
      out += `<g class="core-group" data-core="${c.id}" transform="translate(${cx-28},${cy-28})">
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

  out += `<g transform="translate(18,18)">
    <rect width="208" height="22" rx="4" fill="rgba(9,14,20,0.85)" stroke="#243649"/>
    <text x="8" y="14.5" fill="#94a3b8" font-size="9.5" font-weight="700">N ↑ · GRILLE 16/64 STUDS · ${W}×${H}</text>
  </g></svg>`;
  return out;
}

function renderVerticalGuide(){
  return `
  <div class="floor-card">
    <div class="floor-head">
      <h2>COUPE VERTICALE · SURFACE (1960×1200) · NIV. −1 (1760×1080) · NIV. −2/−3 (1560×960) & ALIGNEMENT NOYAUX</h2>
      <span>Mêmes écarts entre noyaux (A↔B 680 · C↔D 390) sur les 4 étages</span>
    </div>
    <div class="svg-wrap">
      <svg class="blueprint" viewBox="0 0 1100 470" xmlns="http://www.w3.org/2000/svg">
        <rect width="1100" height="470" fill="#0b131d"/>
        <rect x="40" y="35" width="1020" height="78" rx="6" fill="#13202e" stroke="#38bdf8" stroke-width="1.5"/>
        <text x="56" y="58" fill="#7dd3fc" font-size="12" font-weight="800">NIVEAU 0 · SURFACE FORTIFIÉE (1960×1200 st · Y = 0 · Centrée sur les 4 Noyaux)</text>
        <text x="56" y="78" fill="#94a3b8" font-size="11">Barrage · Gate A/B · 4 Miradors · Garnison+Armurerie+Médical · Aire Convois · Double Héliport · Bunker Évac · Hooks IC/MS</text>

        <rect x="40" y="138" width="1020" height="86" rx="6" fill="#15221d" stroke="#52b788" stroke-width="1.5"/>
        <text x="56" y="162" fill="#6ee7b7" font-size="12" font-weight="800">NIVEAU −1 · SECTEUR PERSONNEL, ADMIN, SUPPORT & CDC (1760×1080 st · Y = −28)</text>
        <text x="56" y="182" fill="#94a3b8" font-size="11">0 SCP libre ! Admin & O5 · Sécurité SD+MTF · Médical 3 salles · Grand Atrium & Labos · Logistique · Ingé · Grand CDC</text>

        <rect x="40" y="246" width="1020" height="86" rx="6" fill="#423315" stroke="#fb923c" stroke-width="1.5"/>
        <text x="56" y="270" fill="#fed7aa" font-size="12" font-weight="800">NIVEAU −2 · CONFINEMENT LÉGER & MOYEN (1560×960 st · Y = −58)</text>
        <text x="56" y="290" fill="#cbd5e1" font-size="11">6 Chambres Sûres (L-01..06) + 6 Chambres Moyennes/Euclides (M-01..06 dont 173, 035, 3008) + 2 Salles Tests + Réception CD</text>

        <rect x="40" y="354" width="1020" height="86" rx="6" fill="#23161b" stroke="#f87171" stroke-width="1.5"/>
        <text x="56" y="378" fill="#fca5a5" font-size="12" font-weight="800">NIVEAU −3 · CONFINEMENT LOURD & CŒUR PROFOND (1560×960 st · Y = −90)</text>
        <text x="56" y="398" fill="#cbd5e1" font-size="11">10 Chambres Keter dédiées (H-01..10 : 096, 049, 106, 682, 079, 939…) · Bastion MTF · Arène Cross-Test · Réacteur · Égouts [IC] · Ogive L5</text>

        ${[
          {x:260, name:'NOYAU A (Principal)', sub:'Escalier + 2 Asc.', c:'#2dd4bf'},
          {x:470, name:'NOYAU C (Sécurité)', sub:'Escalier + Asc. MTF', c:'#60a5fa'},
          {x:680, name:'NOYAU D (Secours/Vent)', sub:'Escalier + Conduits', c:'#f59e0b'},
          {x:880, name:'NOYAU B (Fret/Logistique)', sub:'Escalier + Monte-charge', c:'#a3e635'},
        ].map(s=>`
          <rect x="${s.x-48}" y="25" width="96" height="425" rx="6" fill="rgba(9,14,20,0.85)" stroke="${s.c}" stroke-width="2" stroke-dasharray="${s.name.includes('D')?'6 3':'none'}"/>
          <text x="${s.x}" y="82" text-anchor="middle" fill="${s.c}" font-size="10" font-weight="800">${s.name}</text>
          <text x="${s.x}" y="97" text-anchor="middle" fill="#cbd5e1" font-size="9">${s.sub}</text>
          <text x="${s.x}" y="205" text-anchor="middle" fill="${s.c}" font-size="10" font-weight="700">Niv. −1</text>
          <text x="${s.x}" y="313" text-anchor="middle" fill="${s.c}" font-size="10" font-weight="700">Niv. −2</text>
          <text x="${s.x}" y="421" text-anchor="middle" fill="${s.c}" font-size="10" font-weight="700">Niv. −3</text>
        `).join('')}
      </svg>
    </div>
  </div>

  <div class="guide-grid">
    <div class="floor-card">
      <div class="floor-head"><h2>Cotes & Standards Roblox Studio (50 Joueurs)</h2><span>Optimisé R15/R6 & trafic simultané</span></div>
      <div class="metric-row"><span>Axes principaux (Boucles & Ailes)</span><strong>18 – 22 studs large</strong></div>
      <div class="metric-row"><span>Couloirs secondaires / Branches</span><strong>14 – 16 studs large</strong></div>
      <div class="metric-row"><span>Hauteur sous plafond standard</span><strong>14 – 16 studs haut</strong></div>
      <div class="metric-row"><span>Hauteur Confinement Lourd / Arènes / −3</span><strong>20 – 30 studs haut</strong></div>
      <div class="metric-row"><span>Épaisseur des murs</span><strong>2 – 3 studs</strong></div>
      <div class="metric-row"><span>Portes standard / Portes blindées</span><strong>8 – 10 × 10 studs</strong></div>
      <div class="metric-row"><span>Conduits d’aération (Vents)</span><strong>4 × 4,5 – 5 × 5 studs (accroupi / crouch)</strong></div>
    </div>

    <div class="floor-card">
      <div class="floor-head"><h2>Capacité 50 Joueurs (Répartition idéale)</h2><span>109 zones (Complexe Principal) + 22 zones sur la page Complexe MTF &amp; O5</span></div>
      <ul class="detail-list">
        <li><strong>15–20 Classe-D (−1) :</strong> Grande Cour / Espace de Vie CD (<code>325×170</code>) + Bloc Cellules 2 niveaux (<code>205×180</code>) + Mitard compact (<code>105×180</code>) + descente dédiée via Noyau D vers −2.</li>
        <li><strong>8–10 Scientifiques (−1 / −2 / −3) :</strong> Labos sûrs (−1), 2 Salles Tests + 12 chambres Sûr/Euclide (−2), 10 Keters + Arène (−3).</li>
        <li><strong>10–12 Sécurité / MTF / Alpha-1 :</strong> Sécurité SD à l’intérieur (0 / −1 / −2) + Base dédiée MTF & Commandement O5 à l’extérieur (FOB Est) + Bastion avancé <code>TAC-3</code> (−3).</li>
        <li><strong>8–10 Logistique / Conciergerie / Ingé / Médical :</strong> Bases principales en −1 (loin des SCPs), Conciergerie rattachée Logistique/Entretien, soutiens avancés en −2 et Cœur Réacteur/Égouts en −3.</li>
      </ul>
    </div>
  </div>

  <div class="floor-card" style="margin-top:14px">
    <div class="floor-head"><h2>Types de Portes &amp; Checkpoints (Standards Roblox Studio)</h2><span>Clique sur n’importe quelle porte sur un plan pour voir ses cotes et mécaniques</span></div>
    <div class="guide-grid">
      ${Object.values(DOOR_TYPES).map(dt=>`
        <div class="metric-row" style="flex-direction:column;gap:3px;align-items:flex-start">
          <div><span class="pill" style="background:${dt.bg};color:${dt.color};border-color:${dt.color};margin-right:6px">${dt.short}</span><strong>${dt.label}</strong></div>
          <span style="font-size:12px;color:#cbd5e1">${dt.dim} — ${dt.spec}</span>
        </div>
      `).join('')}
    </div>
  </div>`;
}


function renderStudioSpecs(){
  return `
  <div class="floor-card">
    <div class="floor-head">
      <h2>AUDIT DIMENSIONS ROBLOX STUDIO · RIG 4 × 5.187 × 1 STUDS &amp; SERVEUR 50 JOUEURS</h2>
      <span>Validation gabarit personnage, flux simultanés, portes, vents (accroupi) &amp; capacité des salles</span>
    </div>
    <p style="margin:4px 0 0;font-size:13px;color:#cbd5e1">
      Base de calcul (valable pour le <strong>Complexe Principal</strong> et le <strong>Complexe MTF &amp; O5</strong>) : un Rig Roblox standard mesure <strong>4 studs de large × 5.187 studs de haut × 1 stud de profondeur</strong>. Toutes les cotes ci-dessous représentent les <strong>dimensions utiles intérieures</strong> recommandées pour éviter tout blocage à 50 joueurs.
    </p>
  </div>

  <div class="guide-grid">
    <div class="floor-card">
      <div class="floor-head"><h2>Gabarit Rig (4 × 5.187 × 1) &amp; Couloirs</h2><span>Largeurs utiles hors épaisseur de murs</span></div>
      <div class="metric-row"><span>Rig Roblox de base (L × H × P)</span><strong>4 × 5.187 × 1 studs</strong></div>
      <div class="metric-row"><span>Hauteur plafond min. (CDC-PC)</span><strong>12 studs (2,3× le rig)</strong></div>
      <div class="metric-row"><span>Hauteur plafond standard</span><strong>14 – 18 studs (2,7× – 3,5× le rig)</strong></div>
      <div class="metric-row"><span>Couloirs secondaires (14 – 16 st)</span><strong>2 – 3 rigs côte à côte</strong></div>
      <div class="metric-row"><span>Axes principaux (18 – 22 / 24 – 26 st)</span><strong>4 – 5 rigs de front (anti-bouchon)</strong></div>
      <div class="metric-row"><span>Routes &amp; Voie convois (24 – 30 st)</span><strong>1 – 2 blindés (10–14 st/véhicule)</strong></div>
      <div class="metric-row"><span>Portes standard / blindées</span><strong>8 – 10 × 10 studs utiles (2 rigs)</strong></div>
      <div class="metric-row"><span>Conduits d’aération (Vents)</span><strong>4 × 4,5 – 5 × 5 st (script crouch obligatoire)</strong></div>
    </div>

    <div class="floor-card">
      <div class="floor-head"><h2>Capacité des Zones Clés (50 Joueurs)</h2><span>Surfaces utiles &amp; densité max</span></div>
      <div class="metric-row"><span>Espace de Vie &amp; Cour CD (<code>CDC-VIE</code>, 15–20 CD)</span><strong>325 × 170 st (55 250 st² · ~2 760 st²/CD)</strong></div>
      <div class="metric-row"><span>Bloc Cellules 2 niveaux (<code>CDC-1</code>, 15–20 lits)</span><strong>205 × 180 st (36 900 st²) + Mitard 105 × 180</strong></div>
      <div class="metric-row"><span>Bunker Évacuation (<code>EVAC</code>, 50 joueurs)</span><strong>210 × 110 st (23 100 st² · 462 st²/joueur)</strong></div>
      <div class="metric-row"><span>Grand Hall Accueil (<code>ACC-1</code>)</span><strong>200 × 105 st (21 000 st²)</strong></div>
      <div class="metric-row"><span>Grand Atrium &amp; Cafétéria (<code>VIE-1</code>)</span><strong>200 × 86 st (17 200 st² · ~600 st²/joueur)</strong></div>
      <div class="metric-row"><span>Salles de Tests (<code>TST-2A/2B</code> &amp; <code>TST-3</code>)</span><strong>150 × 190 st &amp; 330 × 100 st</strong></div>
      <div class="metric-row"><span>Caserne MTF FOB (<code>MTF-CAS</code>)</span><strong>205 × 123 st (25 215 st²)</strong></div>
      <div class="metric-row"><span>Postes compacts (<code>MIR</code> / <code>SAS-A2/B2</code>)</span><strong>60 × 60 st (1–3 gardes) · 75 × 75 st (4–8 joueurs)</strong></div>
    </div>
  </div>

  <div class="guide-grid">
    <div class="floor-card">
      <div class="floor-head"><h2>Règles de Build Roblox Studio (À respecter)</h2><span>Éviter collisions caméra &amp; goulots</span></div>
      <ul class="detail-list">
        <li><strong>Murs (2–3 studs) à l’extérieur :</strong> pose les murs à l’extérieur des largeurs de couloirs (<code>14–22</code> st libres) et des ouvertures de portes (<code>8–10</code> st libres) pour ne pas rétrécir les passages.</li>
        <li><strong>Vents en crouch (<code>4 × 4,5</code> à <code>5 × 5</code> st) :</strong> comme un rig debout mesure <code>5.187</code> st, les vents bloquent naturellement la marche debout et imposent un script accroupi réduisant la hitbox sous <code>4</code> st (avec angles propres pour éviter le blocage caméra).</li>
        <li><strong>Noyaux Verticaux (<code>56 × 56</code> st) :</strong> garde des cloisons fines pour laisser <code>20–22</code> st libres sur l’escalier et ~<code>12–14 × 16–18</code> st utiles par cabine d’ascenseur (surtout sur <code>NOYAU A</code>).</li>
        <li><strong>Virages convois Surface (<code>24–26</code> st) :</strong> prévois des angles chanfreinés ou arrondis (<code>y=655</code>, <code>y=495</code>, <code>PARC</code>) pour les châssis longs de camions/blindés.</li>
      </ul>
    </div>

    <div class="floor-card">
      <div class="floor-head"><h2>Synthèse Dimensions par Étage</h2><span>Alignement noyaux A↔B 680 st · C↔D 390 st</span></div>
      <div class="metric-row"><span>Niveau 0 · Surface Fortifiée</span><strong>1960 × 1200 st · 24 zones · couloirs 14–30 st</strong></div>
      <div class="metric-row"><span>Niveau −1 · Personnel, Admin &amp; CDC</span><strong>1760 × 1080 st · 41 zones · couloirs 14–20 st</strong></div>
      <div class="metric-row"><span>Niveau −2 · Léger &amp; Moyen</span><strong>1560 × 960 st · 24 zones · couloirs 18–22 st</strong></div>
      <div class="metric-row"><span>Niveau −3 · Lourd &amp; Réacteur</span><strong>1560 × 960 st · 21 zones · couloirs 18–22 st</strong></div>
      <div class="metric-row"><span>Complexe Externe MTF &amp; O5 (FOB)</span><strong>1560 × 960 st · 22 zones · couloirs 16–26 st</strong></div>
    </div>
  </div>`;
}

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
  svg.style.transform = `translate(${st.x}px, ${st.y}px) scale(${st.s})`;
}

function renderScenarioPanel(){
  const el = document.getElementById('scenario-panel');
  if(!el) return;
  const sc = SCENARIOS[activeScenario];
  if(!sc){ el.innerHTML = ''; return; }
  el.innerHTML = `
    <div class="card scenario-banner">
      <h3>${sc.title}</h3>
      <p style="margin:0 0 10px;font-size:12.5px;color:#cbd5e1">${sc.summary}</p>
      ${sc.steps.map((s,i)=>`<div class="step-item"><span class="step-num">${i+1}</span><span>${s}</span></div>`).join('')}
    </div>`;
}

let activeDrag = null;
window.addEventListener('mousemove', e=>{
  if(!activeDrag) return;
  const st = zoomState[activeDrag.lvl];
  st.x = e.clientX - activeDrag.sx;
  st.y = e.clientY - activeDrag.sy;
  applyZoom(activeDrag.lvl);
});
window.addEventListener('mouseup', ()=>{ activeDrag = null; });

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

function renderAll(){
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

  area.querySelectorAll('.room-group').forEach(el=>{
    el.addEventListener('click', e=>{ e.stopPropagation(); selectItem(el.dataset.room, 'room'); });
  });
  area.querySelectorAll('.core-group').forEach(el=>{
    el.addEventListener('click', e=>{ e.stopPropagation(); selectItem(el.dataset.core, 'core'); });
  });
  area.querySelectorAll('.door-group').forEach(el=>{
    el.addEventListener('click', e=>{ e.stopPropagation(); selectItem(el.dataset.door, 'door'); });
  });
  area.querySelectorAll('.zoom-btn[data-zoom]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const lvl = btn.dataset.lvl, act = btn.dataset.zoom, st = zoomState[lvl];
      if(act==='in') st.s = Math.min(3.5, +(st.s + 0.35).toFixed(2));
      else if(act==='out') st.s = Math.max(1, +(st.s - 0.35).toFixed(2));
      else { st.s = 1; st.x = 0; st.y = 0; }
      if(st.s === 1){ st.x = 0; st.y = 0; }
      applyZoom(lvl);
    });
  });
  area.querySelectorAll('.fs-btn').forEach(btn=>{
    btn.addEventListener('click', ()=> toggleFullscreen(btn.dataset.fs));
  });
  area.querySelectorAll('.fs-floor-btn').forEach(btn=>{
    btn.addEventListener('click', ()=> switchFullscreenFloor(btn.dataset.fsLvl));
  });
  document.getElementById('fs-insp-close')?.addEventListener('click', ()=>{
    fsInspectorOpen = false;
    renderAll();
  });

  area.querySelectorAll('.svg-wrap').forEach(wrap=>{
    const lvl = wrap.dataset.wrap;
    applyZoom(lvl);
    wrap.addEventListener('wheel', e=>{
      if(!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const st = zoomState[lvl];
      const delta = e.deltaY < 0 ? 0.2 : -0.2;
      st.s = Math.max(1, Math.min(3.5, +(st.s + delta).toFixed(2)));
      if(st.s === 1){ st.x = 0; st.y = 0; }
      applyZoom(lvl);
    }, {passive:false});

    wrap.addEventListener('mousedown', e=>{
      if(zoomState[lvl].s <= 1) return;
      activeDrag = {lvl, sx: e.clientX - zoomState[lvl].x, sy: e.clientY - zoomState[lvl].y};
    });
  });
}

const ROOM_PURPOSES = {
  'SCI-TEST1': 'Sert à mener des expériences contrôlées sur les anomalies Légères/Sûres (L-01..L-06) avec des Classe-D. Le chercheur et l’escorte restent protégés derrière la vitre blindée pendant le test ; avoir TST-2A en plus de TST-2B évite les files d’attente à 50 joueurs.',
  'SCI-TEST2': 'Sert aux expériences sur les anomalies Moyennes / Euclide plus dangereuses (173, 035, humanoïdes…) nécessitant un sas double verrouillage et une galerie d’observation haute pour la Sécurité.',
  'LCZ-PC': 'Poste de supervision des salles de tests TST-2A et TST-2B : sert à ouvrir/verrouiller les sas à distance, activer l’interphone/décontamination et surveiller les expériences depuis les caméras.',
  'LCZ-ESC-D': 'Zone tampon entre le Noyau D et les salles de tests : sert à fouiller, aligner et répartir les Classe-D descendus du CDC (−1) avant de les confier aux Scientifiques.',
  'HCZ-ARENA': 'Grande arène de Cross-Test Keter et de capture : sert à conduire des tests majeurs validés par O5/Direction ou à attirer et reconfiner une anomalie lourde en fuite.',
  'LOG-CONC': 'Quartier général des Concierges / Agents d’Entretien (sous-branche Logistique & Maintenance) : sert de spawn/vestiaire, prise de matériel (balais, nettoyeurs, chariots, clés L1–L2) pour nettoyer le sang/déchets après brèche et signaler anomalies ou conduits ouverts.',
  'SCI-DIR': 'Bureau des Chefs de Recherche : sert à attribuer les missions aux jeunes chercheurs, signer les feuilles de tests vers −2/−3 et coordonner le RP scientifique.',
  'SCI-CHIM': 'Laboratoire sûr au −1 : sert à analyser prélèvements, fluides ou objets rapportés du −2 sans exposer le reste du personnel à un SCP vivant.',
  'SCI-BUR': 'Salle administrative scientifique : sert à rédiger les rapports d’expérience, archiver les résultats et faire progresser les grades Scientifiques.',
  'SCI-SURE': 'Vestiaire & sas de briefing avant descente : sert aux Scientifiques à prendre combinaisons/dosimètres et rejoindre leur escorte Sécurité avant d’emprunter le Noyau B ou D.',
  'ADM-VIE': 'Cœur social du site (totalement sans SCP) : sert de point de rencontre RP pour manger, discuter entre factions et désamorcer les temps morts entre deux alertes.',
  'ADM-LOUNGE': 'Salon & tableau d’affichage : sert de zone de pause RP et de panneau des annonces/grades pour tout le personnel.',
  'ADM-ETH': 'Tribunal du Comité d’Éthique : sert au RP judiciaire/administratif (juger abus de Classe-D, erreurs de protocole, auditions).',
  'ADM-INT': 'Salles d’interrogatoires avec vitre sans tain : sert à questionner suspects, espions présumés ou Classe-D après émeute.',
  'ING-HVAC': 'Contrôle central de toute la ventilation : sert aux Ingénieurs à verrouiller/déverrouiller ou gazéifier les conduits (vents) pour couper la route aux fuyards et infiltrés.',
  'INF-SRV': 'Cerveau informatique du site : sert aux pirates (IC / CD avancés) pour débloquer badges/portes ou aux Ingénieurs/Admin pour défendre le réseau.',
  'INF-CAM': 'Relais physique des Portcam : sert à couper ou restaurer l’affichage des caméras CCTV secteur par secteur.',
  'LOG-ENT': 'Hub fret connecté au Monte-charge Noyau B : sert aux Logisticiens à réceptionner les caisses venues de Surface et préparer les livraisons internes.',
  'LOG-INT': 'Guichet de distribution : sert à fournir rations, équipements par grade et fournitures médicales/techniques aux équipes.',
  'HCZ-LOCK': 'Poste de confinement d’urgence −3 : sert à fermer les lourdes portes blast des ailes Keter Ouest ou Est lors d’une brèche.',
  'TEC-MAINT': 'Salle de contrôle du Réacteur : sert à réguler l’énergie du Site Foxtrot, couper certains étages en urgence ou rétablir le courant après un Blackout.',
  'TEC-REAC': 'Cœur énergétique du complexe : cible centrale de sabotage (couper l’alimentation met les cellules Keter sous tension de secours) et champ de bataille majeur.',
  'TEC-GEN': 'Générateurs diesel/batteries : sert aux Ingénieurs à maintenir l’éclairage d’urgence et les sas vitaux si REAC-3 tombe.',
  'TEC-EAUX': 'Égouts profonds reliés à Surface DRAIN : sert à la maintenance des pompes et constituera l’axe d’infiltration souterrain de l’Insurrection du Chaos.',
  'TEC-OGIV': 'Salle finale Code Noir : sert au Directeur et Chef Sécu (double clé L5) pour déclencher l’Ogive Alpha en cas de brèche incontrôlable.',
  'SURF-DRAIN': 'Station de pompage reliée aux égouts du −3 : sert d’objectif technique en Surface et de future sortie/entrée secrète pour les Classe-D et IC.',
  'SURF-EVAC': 'Bunker de repli relié au Noyau D : sert à mettre à l’abri les 50 joueurs non-combattants lors d’une alerte Ogive ou brèche totale.',
  'MTF-LINK': 'Connexion routière directe vers Gate B (Site Foxtrot) : permet aux blindés MTF et convois VIP O5 de rejoindre l’enceinte principale en 15–20 secondes.',
  'MTF-CAS': 'Spawn principal des opérateurs MTF à l’extérieur du site (fidèle au Lore) : s’y équipent puis prennent blindé ou hélico uniquement quand la situation l’exige.',
  'MTF-ARM': 'Armurerie lourde du camp externe MTF : sert à s’armer (boucliers, lunettes SCRAMBLE anti-096, fusils lourds) avant de franchir Gate B.',
  'MTF-CQB': 'Zone d’entraînement tactique : sert à occuper les joueurs MTF quand aucune alerte n’est active dans Site Foxtrot.',
  'MTF-GAR': 'Garage des véhicules d’intervention : sert à lancer les convois rapides vers Gate B ou patrouiller la route périmétrique.',
  'MTF-RAD': 'Centre de veille externe : sert aux MTF à surveiller les caméras de Site Foxtrot et déclencher un déploiement au bon moment.',
  'MTF-HELI': 'Double hélipad militaire : sert aux déploiements aéroportés vers l’Héliport principal de Site Foxtrot.',
  'MTF-GEN': 'Générateur autonome du FOB : garantit que la base MTF et les écrans externes restent allumés même pendant un Blackout de REAC-3.',
  'O5-SAS': 'Sas blindé niveau L5 : isole complètement le secteur Conseil O5 & Alpha-1 du camp militaire MTF.',
  'O5-A1': 'Quartier général de la garde personnelle Alpha-1 (« Red Right Hand ») : sert au spawn d’élite chargé de protéger et d’escorter les membres O5.',
  'O5-BRF': 'Salle du Conseil O5 : sert à voter les directives, autoriser les Cross-Tests Keter et coordonner le Directeur de Site à distance sans risque de révolte CD.',
  'O5-BUR': 'Bureaux & spawn privé des O5 à l’extérieur : fidèle au Lore SCP (les O5 supervisent à distance et ne vivent pas au cœur des cellules).',
  'O5-SYS': 'Terminal exécutif L5 : sert à superviser l’ensemble du site sur Portcam et autoriser Code Noir / Ogive Alpha à distance.',
  'O5-HELI': 'Aire VIP sécurisée O5 : sert à lancer une inspection officielle escortée par Alpha-1 vers Site Foxtrot (Gate A/B → ACC-0 → ADM-DIR).'
};

function getRoomPurpose(r, floor){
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
  if(kind === 'door'){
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
        <div style="margin-top:10px;padding:8px 10px;border-radius:6px;background:rgba(14,165,233,0.09);border:1px solid rgba(56,189,248,0.25)">
          <h4 style="margin:0 0 4px;font-size:11.5px;color:#38bdf8;text-transform:uppercase;letter-spacing:0.4px">Type de porte recommandé (Roblox Studio)</h4>
          <p style="margin:0;font-size:12.5px;line-height:1.45;color:#e2e8f0"><strong>${dt.label}</strong> (${dt.dim})</p>
        </div>
        <h4 style="margin:10px 0 4px;font-size:12px;color:#7dd3fc;text-transform:uppercase">Rôle à cet emplacement</h4>
        <p style="margin:0 0 8px;font-size:12.5px;color:#cbd5e1">${d.note || 'Contrôle de passage sécurisé.'}</p>
        <h4 style="margin:10px 0 4px;font-size:12px;color:#fca5a5;text-transform:uppercase">Spécifications &amp; Mécaniques</h4>
        <p style="margin:0;font-size:12.5px;color:#cbd5e1">${dt.spec}</p>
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
      <p style="margin:8px 0;font-size:13px;color:#cbd5e1">${c.desc}</p>
      <ul class="detail-list"><li><strong>Intérêt Game Design :</strong> ${c.rp}</li></ul>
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
        <div style="margin-top:10px;padding:8px 10px;border-radius:6px;background:rgba(14,165,233,0.09);border:1px solid rgba(56,189,248,0.25)">
          <h4 style="margin:0 0 4px;font-size:11.5px;color:#38bdf8;text-transform:uppercase;letter-spacing:0.4px">À quoi sert cette salle ?</h4>
          <p style="margin:0;font-size:12.5px;line-height:1.45;color:#e2e8f0">${getRoomPurpose(found, fl)}</p>
        </div>
        <h4 style="margin:10px 0 4px;font-size:12px;color:#7dd3fc;text-transform:uppercase">Aménagement & RP</h4>
        <ul class="detail-list">${found.rp.map(x=>`<li>${x}</li>`).join('')}</ul>
        <h4 style="margin:10px 0 4px;font-size:12px;color:#fca5a5;text-transform:uppercase">Combat & Infiltration</h4>
        <ul class="detail-list">${found.combat.map(x=>`<li>${x}</li>`).join('')}</ul>
      `;
    }
  }
  renderAll();
}

document.querySelectorAll('#view-tabs .tab-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('#view-tabs .tab-btn').forEach(b=>b.classList.remove('active'));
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

renderAll();
