// Complexe Principal — Niveaux 0 à −3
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
      {d:'M 10 580 H 300', w:30, kind:'road'},   // traverse le portail A (porte GA sur l'enceinte)
      {d:'M 1590 580 H 1945', w:30, kind:'road'},
      {d:'M 1590 580 V 655 H 750 V 495 H 510 V 410', w:26, kind:'road'},
      // Liaisons piétonnes & fret vers Noyaux A / B
      {d:'M 300 580 H 420 M 535 580 H 632', w:24},
      {d:'M 750 580 H 1280 M 1368 580 H 1590', w:24},   // Noyau A : sortie Est fermée (accès via Douane) · Noyau B : sortie Ouest fermée (accès via Fret)
      // Axe Nord-Sud Noyau C <-> Noyau D
      {d:'M 1000 480 V 767', w:26},   // Noyau C : plus de sortie Sud ; Noyau D : sortie Nord par SORT-D
      // Chemin de ronde périmètre Ouest & Est (hors bâtiments)
      {d:'M 300 150 V 520 M 300 640 V 1045 M 1680 150 V 520 M 1680 640 V 1045', w:14},
      // Allée Nord devant ARM-0 / Noyau C / MED-0 (sans traverser les salles)
      {d:'M 300 205 H 640 V 405 H 950 M 1050 405 H 1350 V 235 H 1410', w:16},   // ne débouche plus sur le Noyau C
      // Allée Sud le long du périmètre Sud (sans traverser DRAIN / EVAC / HT-0 ; EVAC reste isolé derrière sa porte blast Noyau D)
      {d:'M 330 1075 H 1630', w:14},
      {d:'M 587 995 V 1075 M 1217 995 V 1075', w:16},
      // Desserte Pôle Ouest (Gate A / Parking / Accueil / Bureau VIP / Radar)
      {d:'M 477 410 V 530 M 477 630 V 685 M 255 520 V 340 H 345 M 300 738 H 395', w:16},
      {d:'M 80 225 V 525', w:16},
      // Desserte Pôle Nord (Garnison / Armurerie / Médical Surface)
      {d:'M 1000 310 V 377 M 930 310 V 405 M 810 325 V 455 M 1190 325 V 455', w:18},   // Garnison : entrée depuis l'allée Nord, Noyau C derrière la porte SEC
      // Desserte Pôle Est (Dépôt / Hangar Blindés / Double Héliport / Aire Convois)
      {d:'M 1580 235 H 1680 M 1492 300 V 350 M 1492 465 V 580 M 1510 655 V 745 M 1142 655 V 675', w:18},
      // Desserte Pôle Sud (Escalier Secours EVAC)
      {d:'M 1000 823 V 885', w:18, kind:'tunnel'}
    ],
    cloisons: [],
    ouvertures: [],
    fenetres: [],
    lumieres: [],
    elements: [],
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
      {x:1365,y:735,deg:200,label:'CAM-06 (Héliport / Cour SE)'},
      {x:320,y:580,deg:180,label:'CAM-07 (Checkpoint GA)'},
      {x:632,y:650,deg:270,label:'CAM-08 (Checkpoint CHK)'},
      {x:1780,y:580,deg:180,label:'CAM-09 (Checkpoint GB)'},
      {x:1368,y:650,deg:270,label:'CAM-10 (Checkpoint FRET)'},
      {x:1070,y:377,deg:180,label:'CAM-11 (Checkpoint SEC)'},
      {x:1070,y:767,deg:180,label:'CAM-12 (Checkpoint SORT-D)'},
      {x:1070,y:880,deg:180,label:'CAM-13 (Checkpoint EVAC)'},
    ],
    covers: [
      {x:820,y:515,w:46,h:12},{x:820,y:695,w:46,h:12},
      {x:1145,y:515,w:46,h:12},{x:1145,y:615,w:46,h:12},
      {x:915,y:540,w:14,h:38},{x:1070,y:582,w:14,h:38},
      {x:790,y:568,w:26,h:26,round:true},{x:1190,y:568,w:26,h:26,round:true}
    ],
    doors: [
      {vehicule:true, x:120,y:580,v:true,badge:'BAR',clr:'L1',pos:'top', type:'GATE', name:'Barrière Routière Ouest (BAR-0)', note:'Barrière levante + herse routière amovible devant le poste avancé BAR-0.'},
      {x:250,y:580,v:true,badge:'GA',clr:'L1',pos:'bottom', type:'GATE', name:'Portail Blindé Gate A', note:'Portail coulissant blindé véhicules/bus CD avec passerelle de tir supérieure.'},
      {x:632,y:580,v:true,badge:'CHK',clr:'L1',pos:'top', type:'CHK', name:'Checkpoint Douane Surface (ACC-0)', note:'Portiques détecteurs de métaux + sas tourniquet/badge L1 avant le Noyau A.'},
      {x:1710,y:580,v:true,badge:'GB',clr:'L1',pos:'top', type:'GATE', name:'Portail Lourd Gate B', note:'Double portail blindé lourd pour convois MTF et camions logistiques venant du FOB.'},
      {x:1368,y:580,v:true,badge:'FRET',clr:'L1',pos:'top', type:'FRET', name:'Porte Sectionnelle Quai Fret (GAR-0)', note:'Grand rideau blindé motorisé reliant le Hangar Blindés au Monte-charge Noyau B.'},
      {x:1000,y:377,v:false,badge:'SEC',clr:'L2',pos:'right', type:'KEYCARD', name:'Porte Sécurité Garnison Surface', note:'Porte blindée coulissante L2 contrôlant l’accès entre Garnison CMD-0 et Noyau C.'},
      {x:1000,y:767,v:false,badge:'SORT-D',clr:'L1',pos:'right', type:'KEYCARD', name:'Sortie Secours Noyau D (Surface)', note:'Porte à badge L1 entre la cour et le Noyau D : sortie d’évacuation vers la surface, mais plus d’accès libre aux étages depuis la cour.'},
      {x:1000,y:880,v:false,badge:'EVAC',clr:'L1',pos:'right', type:'BLAST', name:'Porte Anti-Souffle Bunker Évacuation', note:'Lourde porte blast anti-retour protégeant les 50 joueurs dans le Bunker EVAC.'}
    ],
    rooms: [
      // HORS ENCEINTE & APPROCHES
      {id:'SURF-CHECK', passage:true, code:'BAR-0', name:'Barrage Routier\nAvancé Ouest', x:25, y:525, w:95, h:110, cat:'sec', clr:'L1', dim:'95 × 110 × 16',
       interior:'gate', factions:['SEC'], rp:['Premier poste de contrôle sur la route forestière avant Gate A.'], combat:['Ralentit les convois hostiles et donne l’alerte précoce.']},
      {id:'SURF-RADAR', code:'RAD-0', name:'Station Radar\n& Météo Nord-Ouest', x:35, y:110, w:165, h:115, cat:'tech', clr:'L2', dim:'165 × 115 × 22',
       interior:'racks', factions:['LOG','SEC','HOSTILE'], rp:['Antennes radar de détection aérienne / périmètre extérieur.'], combat:['Excellent point d’observation ou d’embuscade hors murs.']},
      {id:'SURF-POSTE', passage:true, code:'POST-E', name:'Avant-Poste\nRoutier Est', x:1835, y:525, w:100, h:110, cat:'sec', clr:'L2', dim:'100 × 110 × 16',
       interior:'gate', factions:['SEC','LOG'], rp:['Contrôle des convois lourds arrivant par l’autoroute Est.'], combat:['Couvre l’approche devant Gate B.']},

      // PÔLE OUEST : GATE A, PARKING, DOUANE & VIP
      {id:'SURF-GA', code:'GATE A', name:'Portail A\nSas Routier', x:210, y:520, w:90, h:120, cat:'sec', clr:'L1', dim:'90 × 120 × 20',
       interior:'gate', factions:['SEC','ADM','LOG'], rp:['Sas double blindé contrôlant véhicules civils et bus CD.'], combat:['Passerelle de garde au-dessus de la chaussée.']},
      {id:'SURF-PARC', code:'PARC', name:'Grand Parking\nPersonnel & Bus', x:345, y:270, w:215, h:140, cat:'surf', clr:'L1', dim:'215 × 140 × —',
       interior:'parking', factions:['ADM','SCI','LOG','SEC'], rp:['Véhicules de fonction, fourgons CD et zone de rassemblement.'], combat:['Couvertures multiples entre véhicules garés.']},
      {id:'SURF-ACC', secteur:'SURF-DOUANE', code:'ACC-0', name:'Douane, Scanners\n& Accueil Surface', x:420, y:530, w:115, h:100, cat:'admin', clr:'L1', dim:'115 × 100 × 16',
       interior:'desk', factions:['ADM','SEC'], rp:['Spawn initial nouveaux arrivants, portiques de sécurité et remise badges L1.'], combat:['Mène droit au Noyau A pour descendre en −1.']},
      {id:'SURF-ADM', secteur:'SURF-DOUANE', code:'VIP-0', name:'Bureau Douane &\nAttente VIP', x:395, y:685, w:140, h:105, cat:'admin', clr:'L2', dim:'140 × 105 × 15',
       interior:'offices', factions:['ADM','SCI'], rp:['Accueil des inspecteurs/O5 et salle d’attente administrative Surface.'], combat:['Position de repli protégée côté Ouest.']},

      // PÔLE NORD : GARNISON, ARMURERIE & MÉDICAL SURFACE + MIRADORS
      {id:'SURF-T1', code:'MIR-NO', name:'Mirador\nNord-Ouest', x:270, y:90, w:60, h:60, cat:'sec', clr:'L2', dim:'60 × 60 × 30',
       interior:'tower', factions:['SEC'], rp:['Tour de guet couvrant Gate A, Parking et Station Radar.'], combat:['Ligne de tir haute sur tout le flanc Nord-Ouest.']},
      {id:'SURF-SEC', secteur:'SURF-GARNISON', code:'ARM-0', name:'Armurerie &\nVestiaires Surface', x:735, y:225, w:150, h:100, cat:'sec', clr:'L2', dim:'150 × 100 × 15',
       interior:'armory', factions:['SEC'], rp:['Réserve munitions et gilets pour défendre la Surface sans redescendre en −1.'], combat:['Flanc Ouest du Noyau C.']},
      {id:'SURF-CMD', secteur:'SURF-GARNISON', code:'CMD-0', name:'Garnison & QG\nDéfense Surface', x:905, y:205, w:190, h:105, cat:'sec', clr:'L2', dim:'190 × 105 × 18',
       interior:'barracks', factions:['SEC','ADM'], rp:['Caserne Surface, briefing périmètre et écrans Portcam directement sur Noyau C.'], combat:['Pivot central des défenses extérieures.']},
      {id:'SURF-MED', secteur:'SURF-GARNISON', code:'MED-0', name:'Infirmerie\nCampagne Surface', x:1115, y:225, w:150, h:100, cat:'med', clr:'MED', dim:'150 × 100 × 15',
       interior:'medical', factions:['LOG','SEC'], rp:['Poste médical de terrain pour soigner les défenseurs et évacués en Surface.'], combat:['Flanc Est du Noyau C.']},
      {id:'SURF-T2', code:'MIR-NE', name:'Mirador\nNord-Est', x:1630, y:90, w:60, h:60, cat:'sec', clr:'L2', dim:'60 × 60 × 30',
       interior:'tower', factions:['SEC'], rp:['Tour de guet surveillant Gate B, le dépôt et la forêt Nord-Est.'], combat:['Feu croisé avec MIR-NO.']},

      // PÔLE EST : GATE B, HANGAR, DÉPÔT, AIRE CONVOIS & DOUBLE HÉLIPORT
      {id:'SURF-DEP', secteur:'SURF-LOG', code:'DEP-0', name:'Dépôt Conteneurs\n& Munitions Surface', x:1410, y:170, w:170, h:130, cat:'log', clr:'LOG', dim:'170 × 130 × 18',
       interior:'crates', factions:['LOG','SEC'], rp:['Zone de stockage extérieur et conteneurs avant descente par Noyau B.'], combat:['Excellente arène de gunfight avec couvertures lourdes.']},
      {id:'SURF-GAR', secteur:'SURF-LOG', code:'GAR-0', name:'Hangar Blindés\n& Quai Fret', x:1410, y:350, w:165, h:115, cat:'log', clr:'L2', dim:'165 × 115 × 22',
       interior:'crates', factions:['LOG','SEC'], rp:['En retrait au Nord de la chaussée Gate B pour décharger les camions vers Noyau B sans bloquer les convois.'], combat:['Tampon défensif entre Gate B et Cour.']},
      {id:'SURF-CONV', code:'CONV-0', name:'Aire Convois &\nStationnement Blindés', x:1045, y:675, w:195, h:70, cat:'surf', clr:'L2', dim:'195 × 70 × —',
       interior:'parking', factions:['SEC','LOG','ADM'], rp:['Zone de stationnement des convois MTF et camions arrivés par Gate B au cœur de la Cour Tactique.'], combat:['Couvertures véhicules au Sud-Est de la Cour.']},
      {id:'SURF-GB', entrees:2, code:'GATE B', name:'Portail B\nBlindé Est', x:1665, y:520, w:95, h:120, cat:'sec', clr:'L3', dim:'95 × 120 × 24',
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
      {d:'M 597 385 H 1240 M 245 675 H 1607 M 1240 385 V 492 M 1240 548 V 675', w:20},
      {d:'M 900 155 V 317 M 900 373 V 385 M 900 675 V 707 M 755 735 H 872 M 900 763 V 922 H 985', w:20},
      // Pôle Social & Scientifique : entrées Nord, Centre (y=520) & Sud dégagées
      {d:'M 740 385 V 414 M 937 385 V 414 M 722 635 V 675 M 912 635 V 675 M 1105 635 V 675', w:18},
      {d:'M 740 500 V 520 M 937 500 V 520 M 1112 500 V 520 M 722 520 V 540 M 912 520 V 540 M 1105 520 V 540', w:16},
      // Admin & Direction (Nord-Ouest) — isolé derrière ALPHA (506,520) & ADM-S (410,675), sans contournement Est
      {d:'M 392 160 V 205 M 245 160 V 675', w:18},
      {d:'M 200 255 H 315 M 210 397 H 280 M 362 445 V 470 M 210 520 H 280 M 210 625 H 245', w:14},
      // Nord Sécurité (SD + MTF) & Médical autour de Noyau C (900, 345)
      {d:'M 597 180 H 1390 M 632 150 V 180 M 900 155 V 180 M 1087 155 V 180 M 1265 155 V 180', w:18},
      {d:'M 597 180 V 205 M 767 180 V 205', w:18},   // Médical séparé de l'aile Sécurité
      {d:'M 1037 320 V 385', w:18},   // BRIG & SD : entrée Nord seule (derrière checkpoint SEC) · Médical : entrée unique par la porte MED
      {d:'M 1120 262 H 1140 M 1290 262 H 1310', w:14},   // Triage → Bloc Op → Quarantaine (enfilade interne)
      // Est Logistique autour de Noyau B (1240, 520)
      {d:'M 1240 615 H 1315 M 1607 675 V 710', w:18},
      {d:'M 1490 452 H 1525 M 1490 615 H 1525', w:14},
      // Sud-Ouest Ingénierie & Serveurs (ING-HVAC/PMP + SRV-1/CAM sécurisés derrière ING & SRV)
      {d:'M 522 675 V 935 M 500 777 H 522 M 500 935 H 522 M 755 735 V 935 H 720 M 720 777 H 755', w:18},
      {d:'M 275 675 V 935 H 255 M 255 777 H 275 M 150 845 V 875 M 397 845 V 875 M 632 845 V 875', w:14},
      // Sud-Est Grand CDC & Conciergerie
      {d:'M 1065 675 V 710', w:18},   // seul accès public au CDC : checkpoint CDC puis Sas
      // Bloc CDC d'un seul tenant : Sas → Passerelle → Poste de garde en enfilade, grandes portes vers la Cour et le Bloc Cellules
      {d:'M 1065 797 V 803', w:22},   // grande porte double Sas ↔ Cour
      {d:'M 1127 755 H 1133 M 1277 755 H 1283', w:16},   // Sas ↔ Passerelle ↔ Poste de garde
      {d:'M 1400 797 V 803', w:20},   // Poste de garde → Bloc Cellules (intervention anti-émeute)
      {d:'M 1307 885 H 1313 M 1512 885 H 1518', w:16},   // Cour ↔ Bloc Cellules ↔ Mitard (portes entre salles collées)
    ],
    cloisons: [],
    ouvertures: [],
    fenetres: [],
    lumieres: [],
    elements: [],
    vents: [
      {d:'M 1082 1005 V 1035 H 900 V 763', label:'Conduit Évasion Atelier CD (SE) → Noyau D'},
      {d:'M 900 763 V 1035 H 397 V 995', label:'Gaine Technique Profonde Sud (Noyau D ↔ Pompes/HVAC)'},
      {d:'M 1475 262 H 1720 V 615 H 1690', label:'Conduit HVAC Est (Médical ↔ Logistique)'},
      {d:'M 710 414 V 355 H 597 V 320', label:'Gaine Ventilation Atrium ↔ Brig/Armurerie (Verrouillée)'}
    ],
    cameras: [
      {x:597,y:385,deg:0,label:'CAM-11 (Carrefour Sécurité / Atrium)'},
      {x:900,y:385,deg:0,label:'CAM-12 (Axe Sécurité / Centre)'},
      {x:1240,y:385,deg:180,label:'CAM-13 (Médical / Logistique)'},
      {x:560,y:675,deg:0,label:'CAM-14 (Tampon Ingé / Admin)'},
      {x:1065,y:675,deg:180,label:'CAM-15 (Sas Transfert CDC)'},
      {x:1235,y:805,deg:90,label:'CAM-16 (Grande Cour & Espace de Vie CDC)'},
      {x:900,y:675,deg:180,label:'CAM-17 (Noyau D)'},
      {x:1240,y:675,deg:180,label:'CAM-18 (Accès Logistique / CDC)'},
      {x:970,y:381,deg:180,label:'CAM-19 (Checkpoint SEC-S)'},
      {x:436,y:520,deg:0,label:'CAM-20 (Checkpoint ALPHA)'},
      {x:480,y:675,deg:180,label:'CAM-21 (Checkpoint ADM-S)'},
      {x:684,y:520,deg:180,label:'CAM-22 (Checkpoint P1)'},
      {x:245,y:255,deg:270,label:'CAM-23 (Checkpoint DIR)'},
      {x:900,y:192,deg:90,label:'CAM-24 (Checkpoint SEC)'},
      {x:522,y:762,deg:270,label:'CAM-25 (Checkpoint ING)'},
      {x:745,y:735,deg:0,label:'CAM-26 (Checkpoint SRV)'},
      {x:1065,y:762,deg:270,label:'CAM-27 (Checkpoint CDC)'},
      {x:1400,y:885,deg:270,label:'CAM-28 (Checkpoint GD-CD)'},
      {x:1065,y:870,deg:270,label:'CAM-29 (Checkpoint SAS-D)'},
      {x:1012,y:922,deg:180,label:'CAM-30 (Checkpoint MNT-D)'},
      {x:1361,y:520,deg:180,label:'CAM-31 (Checkpoint LOG)'},
      {x:1037,y:282,deg:90,label:'CAM-32 (Checkpoint MED)'},
    ],
    covers: [
      {x:710,y:380,w:24,h:10},{x:1040,y:380,w:24,h:10},
      {x:710,y:670,w:24,h:10},{x:1000,y:670,w:24,h:10},
      {x:645,y:670,w:24,h:10},{x:1235,y:450,w:10,h:24},
      {x:795,y:515,w:24,h:10},{x:990,y:515,w:24,h:10}
    ],
    doors: [
      {x:900,y:381,v:false,badge:'SEC-S',clr:'L2',pos:'right', type:'CHK', name:'Checkpoint Sud Noyau C (−1)', note:'Le Noyau C (Sécurité) ne débouche plus librement sur l’anneau central : badge L2 comme sur tous ses autres paliers.'},
      {x:506,y:520,v:true,badge:'ALPHA',clr:'L1',pos:'top', compact:true, type:'CHK', name:'Checkpoint Contrôle Alpha', note:'Portiques scanners + guichet sécurité reliant le Grand Hall Accueil (ACC-1) au Noyau A.'},
      {x:410,y:675,v:true,badge:'ADM-S',clr:'L1',pos:'top', type:'CHK', name:'Checkpoint Sud Admin & Ouest (L1)', note:'Checkpoint L1 sur le couloir Sud (y=675) empêchant de contourner ALPHA entre la zone centrale et le secteur Admin/Ateliers ING.'},
      {x:614,y:520,v:true,badge:'P1',clr:'L1',pos:'top', compact:true, type:'CHK', name:'Checkpoint Principal P1', note:'Checkpoint double porte avec vitre pare-balles séparant Noyau A de l’Atrium et des Labos.'},
      {x:245,y:185,v:false,badge:'DIR',clr:'L4',pos:'right', type:'AIRLOCK', name:'Sas Blindé Aile Direction (L4)', note:'Sas biométrique double porte haute sécurité isolant l’accès privé vers ADM-DIR (Directeur & visite O5).'},
      {x:900,y:262,v:false,badge:'SEC',clr:'L2',pos:'right', type:'CHK', name:'Checkpoint Sécurité Noyau C (−1)', note:'Poste de contrôle tactique L2 au Nord du Noyau C filtrant l’accès vers QG Sécurité et ailes Nord.'},
      {x:522,y:692,v:false,badge:'ING',clr:'ING',pos:'right', type:'KEYCARD', name:'Porte Technique Ingénierie & Serveurs', note:'Porte renforcée à badge ING/L3 protégeant l’accès Nord aux baies serveurs et contrôle HVAC.'},
      {x:815,y:735,v:true,badge:'SRV',clr:'L3',pos:'top', type:'KEYCARD', name:'Porte Sécurité Serveurs & Réseau (L3)', note:'Porte blindée L3 fermant l’accès Est depuis le Noyau D vers la Salle Serveurs (SRV-1), Hub Portcam et HVAC.'},
      {x:1065,y:692,v:false,badge:'CDC',clr:'L2',pos:'left', type:'CHK', name:'Checkpoint Anti-Émeute CDC', note:'Poste de garde blindé avec vitre d’observation filtrant l’entrée Nord du Sas CDC.'},
      {x:1400,y:800,v:false,badge:'GD-CD',clr:'L2',pos:'right', type:'BLAST', name:'Porte Anti-Émeute Bloc Cellules', note:'Grande porte blindée entre le Poste de Garde et le Bloc Cellules : accès direct de la sécurité pour aller chercher ou maîtriser les Classe-D.'},
      {x:1065,y:800,v:false,badge:'SAS-D',clr:'L2',pos:'right', type:'AIRLOCK', name:'Sas Blindé Transfert Classe-D', note:'Sas double porte asservi (verrouillage alterné) empêchant une ruée CD directe vers l’Atrium.'},
      {x:942,y:922,v:true,badge:'MNT-D',clr:'ING',pos:'bottom', type:'KEYCARD', name:'Porte Maintenance Atelier CD', note:'Porte lourde à badge ING/L2 (forçable en émeute CD depuis l’Atelier vers le Noyau D).'},
      {x:1291,y:520,v:true,badge:'LOG',clr:'L2',pos:'top', compact:true, type:'FRET', name:'Porte Fret Grand Entrepôt (−1)', note:'Large porte coulissante industrielle entre le Monte-charge Noyau B et LOG-ENT.'},
      {x:1037,y:352,v:false,badge:'MED',clr:'MED',pos:'right', type:'KEYCARD', name:'Porte Double Médicale Automatique', note:'Porte coulissante vitrée à badge MED/L2 isolant le pôle Infirmerie & Bloc Opératoire.'}
    ],
    rooms: [
      // ADMIN & DIRECTION (NORD-OUEST)
      {id:'ADM-DIR', secteur:'ADM', code:'ADM-DIR', name:'Aile Direction\n& Bureau Visite O5', x:45, y:45, w:215, h:115, cat:'admin', clr:'L4-L5', dim:'215 × 115 × 16',
       interior:'offices', factions:['ADM'], rp:['Coin Nord-Ouest ultra-sécurisé : Bureau du Directeur de Site, bureau d’accueil O5 en visite et terminal Lockdown.'],
       combat:['À plus de 1200 studs du CDC ; le QG principal O5 se trouve au Complexe Externe MTF.']},
      {id:'ADM-SAL', secteur:'ADM', code:'ADM-VIP', name:'Salle Conseil\n& Conférences', x:45, y:205, w:155, h:100, cat:'admin', clr:'L4', dim:'155 × 100 × 15',
       interior:'meeting', factions:['ADM','SCI'], rp:['Réunions haut commandement, réceptions officielles VIP.'], combat:['Double issue sur le couloir Admin.']},
      {id:'ADM-ETH', secteur:'ADM', code:'ADM-ETH', name:'Comité d’Éthique\n& Tribunal', x:315, y:45, w:155, h:115, cat:'admin', clr:'L3', dim:'155 × 115 × 15',
       interior:'meeting', factions:['ADM','SEC'], rp:['Tribunal disciplinaire et bureau Éthique pour juger les protocoles.'], combat:['Relié directement aux interrogatoires.']},
      {id:'ADM-INT', secteur:'ADM', code:'ADM-INT', name:'Salles\nd’Interrogatoires', x:315, y:205, w:155, h:100, cat:'admin', clr:'L3', dim:'155 × 100 × 14',
       interior:'interrog', factions:['ADM','SEC','CD'], rp:['2 boxes d’interrogatoire avec vitre sans tain collés à la Brig Sécurité.'], combat:['Transfert sécurisé depuis SEC-BRIG.']},
      {id:'ADM-RH', secteur:'ADM', code:'ADM-RH', name:'Bureaux Admin\n& Accréditations', x:45, y:345, w:165, h:105, cat:'admin', clr:'L2', dim:'165 × 105 × 14',
       interior:'offices', factions:['ADM'], rp:['Gestion des grades, badges L1–L4 et dossiers du personnel.'], combat:['Hors des couloirs de transit principaux.']},
      {id:'ADM-BRF', secteur:'ADM', code:'ADM-BRF', name:'Briefing &\nSalle de Crise', x:45, y:470, w:165, h:100, cat:'admin', clr:'L3', dim:'165 × 100 × 15',
       interior:'meeting', factions:['ADM','SCI','SEC'], rp:['Table tactique centrale et monitoring des alertes du site.'], combat:['Proche du Grand Hall Accueil.']},
      {id:'ADM-ARCH', secteur:'ADM', code:'ADM-ARC', name:'Archives &\nCoffre L3', x:45, y:585, w:165, h:80, cat:'admin', clr:'L3', dim:'165 × 80 × 14',
       interior:'racks', factions:['ADM','SCI'], rp:['Archives papier et données classifiées du Site Foxtrot.'], combat:['Tampon Nord face à l’Ingénierie.']},
      {id:'ADM-DORM', secteur:'ADM', code:'DORM-1', name:'Dortoirs &\nQuartiers Staff', x:280, y:345, w:165, h:100, cat:'admin', clr:'L1', dim:'165 × 100 × 14',
       interior:'barracks', factions:['ADM','SCI','LOG','SEC'], rp:['Lits, casiers et salle de repos pour le RP quotidien à 50 joueurs.'], combat:['Relié au Hall et à l’Atrium.']},
      {id:'ADM-ACC', secteur:'ADM', code:'ACC-1', name:'Grand Hall Accueil\n& Contrôle Alpha', x:280, y:470, w:200, h:105, cat:'admin', clr:'L1', dim:'200 × 105 × 18',
       interior:'desk', factions:['ADM','SCI','LOG','SEC'], rp:['Vaste hall d’arrivée depuis Noyau A pour fluidifier 50 joueurs sans bouchon.'], combat:['Portiques scanners + Checkpoint P1 à l’Est.']},

      // INGÉNIERIE & RÉSEAU (SUD-OUEST)
      {id:'ING-ATEL', secteur:'ING', code:'ING-1', name:'Grand Atelier\nIngénierie', x:45, y:710, w:210, h:135, cat:'log', clr:'ING', dim:'210 × 135 × 16',
       interior:'crates', factions:['LOG'], rp:['Établis, pièces blindées, kits de réparation Portcam et portes.'], combat:['Couverture industrielle complète.']},
      {id:'ING-HVAC', secteur:'ING', code:'ING-HVAC', name:'Sous-Station Élec\n& Contrôle HVAC', x:295, y:710, w:205, h:135, cat:'tech', clr:'ING-L3', dim:'205 × 135 × 16',
       interior:'racks', factions:['LOG','HOSTILE'], rp:['Contrôle central de verrouillage de tous les conduits d’aération !'], combat:['Objectif clé pour bloquer ou ouvrir les vents.']},
      {id:'ING-DORM', secteur:'ING', code:'ING-VEST', name:'Vestiaires &\nBriefing Ingé', x:45, y:875, w:210, h:120, cat:'log', clr:'ING', dim:'210 × 120 × 14',
       interior:'barracks', factions:['LOG'], rp:['Spawn/vestiaires dédiés aux grades Ingénieurs avec outils par grade.'], combat:['Repli sûr en Sud-Ouest.']},
      {id:'ING-POMP', secteur:'ING', code:'ING-PMP', name:'Relais Pompes\n& Ventilation', x:295, y:875, w:205, h:120, cat:'tech', clr:'ING', dim:'205 × 120 × 15',
       interior:'pipes', factions:['LOG','HOSTILE'], rp:['Gaine de descente technique vers le Niv. −3 (Pompes & Géothermie).'], combat:['Connecté au réseau de conduits Sud.']},
      {id:'INF-SRV', secteur:'INF', code:'SRV-1', name:'Salle Serveurs &\nCybersécurité', x:545, y:710, w:175, h:135, cat:'tech', clr:'L3', dim:'175 × 135 × 15',
       interior:'racks', factions:['LOG','ADM','HOSTILE'], rp:['Baies serveurs gérant badges, Portcam et logs du site.'], combat:['Cible majeure piratage/défense près du Noyau D.']},
      {id:'INF-CAM', secteur:'INF', code:'SRV-CAM', name:'Hub Câblage &\nRelais Portcam', x:545, y:875, w:175, h:120, cat:'tech', clr:'ING-L3', dim:'175 × 120 × 14',
       interior:'racks', factions:['LOG','SEC'], rp:['Contrôle alimentation des caméras secteur par secteur.'], combat:['Proche du Noyau D.']},

      // SÉCURITÉ (SD + MTF SÉPARÉS)
      {id:'SEC-TIR', secteur:'SEC', code:'SEC-TIR', name:'Stand de Tir &\nParcours Tactique', x:525, y:45, w:215, h:105, cat:'sec', clr:'L2', dim:'215 × 105 × 16',
       interior:'range', factions:['SEC'], rp:['Couloirs de tir + salle CQB d’entraînement pour recrues SD/MTF.'], combat:['Hors axes principaux.']},
      {id:'SEC-QG', secteur:'SEC', code:'SEC-QG', name:'QG Sécurité &\nDispatch CCTV', x:817, y:45, w:165, h:110, cat:'sec', clr:'L2', dim:'165 × 110 × 16',
       interior:'control', factions:['SEC','ADM'], rp:['Mur géant d’écrans Portcam, dispatch radio et alarme générale au-dessus du Noyau C.'], combat:['Poste de commandement Sécurité.']},
      {id:'SEC-MTF', secteur:'SEC', code:'SD-ELITE', name:'Relais Tactique MTF\n& Élite Sécurité', x:1005, y:45, w:165, h:110, cat:'sec', clr:'L3', dim:'165 × 110 × 16',
       interior:'armory', factions:['SEC'], rp:['Armurerie d’intervention rapide et relais souterrain quand les MTF arrivent de leur Complexe Externe.'], combat:['Accès rapide au Noyau C vers −2 et −3.']},
      {id:'SEC-BRF', secteur:'SEC', code:'SEC-CMD', name:'Salle Crise &\nBriefing Tactique', x:1190, y:45, w:150, h:110, cat:'sec', clr:'L3', dim:'150 × 110 × 15',
       interior:'meeting', factions:['SEC'], rp:['Coordination sur place entre Chefs SD et officiers MTF lors des brèches et raids.'], combat:['Juste au-dessus du Médical.']},
      {id:'SEC-BRIG', secteur:'SEC', code:'SEC-BRIG', name:'Cellules Brig\n& Salle Fouille', x:525, y:205, w:145, h:115, cat:'sec', clr:'L2', dim:'145 × 115 × 14',
       interior:'brig', factions:['SEC','CD','ADM'], rp:['Cellules disciplinaires juste en face des Interrogatoires (ADM-INT).'], combat:['Surveille l’entrée Ouest Sécurité.']},
      {id:'SEC-SD', secteur:'SEC', code:'SD-ARM', name:'Armurerie & Spawn\nSécurité (SD)', x:690, y:205, w:155, h:115, cat:'sec', clr:'L2', dim:'155 × 115 × 15',
       interior:'armory', factions:['SEC'], rp:['Spawn & casiers Sécurité Standard (Cadet → Officier) juste à l’Ouest du Noyau C.'], combat:['Déploiement immédiat vers CDC ou LCZ.']},

      // MÉDICAL (3 SALLES COMPLÈTES)
      {id:'MED-TRI', secteur:'MED', code:'MED-1', name:'Infirmerie :\nTriage & Soins', x:955, y:205, w:165, h:115, cat:'med', clr:'MED', dim:'165 × 115 × 15',
       interior:'medical', factions:['LOG','SEC','SCI','ADM'], rp:['6 lits de soins, accueil blessés et examen médical des CD.'], combat:['Au carrefour Sécurité / LCZ / Logistique.']},
      {id:'MED-CHIR', secteur:'MED', code:'MED-OP', name:'Bloc Opératoire\n& Labo Bio-Médical', x:1140, y:205, w:150, h:115, cat:'med', clr:'MED-L3', dim:'150 × 115 × 15',
       interior:'medical', factions:['LOG','SCI'], rp:['Chirurgie avancée + création de sérums/antidotes avec les Scientifiques.'], combat:['Soutien médical avancé.']},
      {id:'MED-QUAR', secteur:'MED', code:'MED-BIO', name:'Quarantaine &\nPharmacie L3', x:1310, y:205, w:165, h:115, cat:'med', clr:'MED-L3', dim:'165 × 115 × 15',
       interior:'chamber', factions:['LOG','SCI'], rp:['Sas d’isolement pathogène + réserve pharmaceutique par grade.'], combat:['Relié au conduit HVAC Est.']},

      // CENTRE : GRAND PÔLE SOCIAL & SCIENTIFIQUE (ZÉRO SCP SUR −1 !)
      {id:'ADM-VIE', secteur:'ATRIUM', code:'VIE-1', name:'Grand Atrium &\nCafétéria Centrale', x:640, y:414, w:200, h:86, cat:'admin', clr:'L1', dim:'200 × 86 × 18',
       interior:'cafe', factions:['ADM','SCI','LOG','SEC'], rp:['Immense cantine & place centrale pour les 50 joueurs, totalement à l’abri des SCPs !'], combat:['Piliers de cover au carrefour principal.']},
      {id:'ADM-LOUNGE', secteur:'ATRIUM', code:'VIE-2', name:'Salon Détente &\nSalle Conférence Staff', x:860, y:414, w:155, h:86, cat:'admin', clr:'L1', dim:'155 × 86 × 15',
       interior:'meeting', factions:['ADM','SCI','LOG','SEC'], rp:['Espace détente RP, tableaux d’affichage des missions et réunions d’équipes.'], combat:['Double sortie Nord/Sud.']},
      {id:'SCI-DIR', secteur:'SCI', code:'SCI-HQ', name:'Direction Scientifique\n& Briefing Recherche', x:1035, y:414, w:155, h:86, cat:'lab', clr:'L3', dim:'155 × 86 × 15',
       interior:'meeting', factions:['SCI','ADM'], rp:['Bureaux des Chefs de Recherche, validation des protocoles avant descente en −2 / −3.'], combat:['Proche du Noyau B et de l’aile Médicale.']},
      {id:'SCI-CHIM', secteur:'SCI', code:'SCI-PREP', name:'Préparation &\nAnalyse Échantillons', x:640, y:540, w:165, h:95, cat:'lab', clr:'L2', dim:'165 × 95 × 15',
       interior:'lab', factions:['SCI','MED'], rp:['Analyses non-anormales, microscopie et préparation d’expériences avant descente en −2.'], combat:['Aucun spécimen vivant stocké ici.']},
      {id:'SCI-BUR', secteur:'SCI', code:'SCI-DOC', name:'Bureaux Chercheurs\n& Archives Tests', x:825, y:540, w:175, h:95, cat:'lab', clr:'L1', dim:'175 × 95 × 15',
       interior:'meeting', factions:['SCI','ADM'], rp:['Rédaction des rapports, attribution des Classe-D et gestion des grades Scientifiques.'], combat:['Couloir central du personnel.']},
      {id:'SCI-SURE', secteur:'SCI', code:'SCI-ARM', name:'Équipement Terrain\n& Briefing Escorte', x:1020, y:540, w:170, h:95, cat:'lab', clr:'L2', dim:'170 × 95 × 15',
       interior:'lockers', factions:['SCI','SEC'], rp:['Combinaisons, dosimètres et jonction Scientifiques + Escorte avant descente vers −2 / −3.'], combat:['Accès rapide vers le Noyau B et la zone CDC.']},

      // LOGISTIQUE (EST)
      {id:'LOG-ENT', secteur:'LOG', code:'LOG-ENT', name:'Grand Entrepôt\n& Quai Fret', x:1315, y:365, w:175, h:175, cat:'log', clr:'LOG', dim:'175 × 175 × 22',
       interior:'crates', factions:['LOG','SEC'], rp:['Collé au Monte-charge Noyau B : palettes, caisses munitions et ravitaillement.'], combat:['Superbe arène de combat avec passerelle haute.']},
      {id:'LOG-ARM', secteur:'LOG', code:'LOG-MUN', name:'Stockage Munitions\n& Matériel Lourd', x:1525, y:365, w:165, h:175, cat:'log', clr:'LOG-L3', dim:'165 × 175 × 18',
       interior:'racks', factions:['LOG','SEC'], rp:['Réserve blindée de caisses pour approvisionner Armureries SD/MTF.'], combat:['Couverture lourde.']},
      {id:'LOG-INT', secteur:'LOG', code:'LOG-INT', name:'Intendance &\nDistribution', x:1315, y:565, w:175, h:100, cat:'log', clr:'LOG', dim:'175 × 100 × 14',
       interior:'desk', factions:['LOG','SCI','SEC'], rp:['Guichet d’équipement par grade et ravitaillement cantines.'], combat:['Tampon au-dessus du CDC.']},
      {id:'LOG-BUR', secteur:'LOG', code:'LOG-BUR', name:'Logistique Bureau\n& Vestiaires', x:1525, y:565, w:165, h:100, cat:'log', clr:'LOG', dim:'165 × 100 × 14',
       interior:'barracks', factions:['LOG'], rp:['Spawn & bureaux des différents grades Logistique.'], combat:['Bout d’aile Est.']},
      {id:'LOG-CONC', secteur:'LOG', code:'CONC-1', name:'Conciergerie &\nEntretien Site', x:1525, y:710, w:165, h:85, cat:'log', clr:'LOG-L2', dim:'165 × 85 × 14',
       interior:'lockers', factions:['LOG'], rp:['Local des Agents d’Entretien / Concierges (rattaché au pôle Logistique & Maintenance) : chariots, produits, balais et clés L1–L2.'], combat:['Accès discret vers les couloirs CDC, Médical et Maintenance.']},

      // ZONE CARCÉRALE COMPLÈTE (SUD-EST — POUR 15-20 CLASSE-D)
      {id:'CDC-SAS', secteur:'CDC', code:'SAS-D', name:'Sas Transfert\nEscorte CD', x:1000, y:710, w:130, h:90, cat:'sec', clr:'L2', dim:'130 × 90 × 15',
       interior:'airlock', factions:['SEC','SCI','CD'], rp:['Sas double porte faisant face directement aux Salles de Tests (TST-1A/B).'], combat:['Axe frontal des révoltes.']},
      {id:'CDC-CTRL', secteur:'CDC', code:'CDC-PC', name:'Passerelle &\nContrôle CDC', x:1130, y:710, w:150, h:90, cat:'sec', clr:'L2', dim:'150 × 90 × 12',
       interior:'control', factions:['SEC'], rp:['Poste surélevé blindé commandant portes cellules, alarme émeute et interphone.'], combat:['Vue dominante sur le bloc cellulaire.']},
      {id:'CDC-GARDE', secteur:'CDC', code:'CDC-GD', name:'Poste Garde &\nAnti-Émeute CDC', x:1280, y:710, w:150, h:90, cat:'sec', clr:'L2', dim:'150 × 90 × 14',
       interior:'armory', factions:['SEC'], rp:['Réserve matraques, boucliers et tazers pour les gardes affectés à la CDC.'], combat:['Permet une réaction rapide sans quitter le secteur.']},
      {id:'CDC-VIE', entrees:2, porte:'nord', secteur:'CDC', code:'CDC-VIE', name:'Grande Cour, Cantine,\nDouches & Atelier CD', x:985, y:800, w:325, h:170, cat:'cdc', clr:'CD', dim:'325 × 170 × 20',
       interior:'cafe', factions:['CD','LOG','SEC'], rp:['Cœur de vie des 15–20 Classe-D (55 250 st²) : grande cour centrale, ligne jaune face à SAS-D, tables de réfectoire, sport, douches & blanchisserie/atelier.'], combat:['Plus grand espace du secteur CDC ; porte Maintenance Ouest (MNT-D) + trappe conduit caché Sud vers Noyau D.']},
      {id:'CDC-BLOC', secteur:'CDC', code:'CDC-1', name:'Bloc Cellules CD\n(2 Niveaux)', x:1310, y:800, w:205, h:180, cat:'cdc', clr:'CD', dim:'205 × 180 × 22',
       interior:'cells', factions:['CD','SEC'], rp:['Bloc compact sur 2 étages pour 15–20 lits/cellules ; les CD sortent directement vers la Grande Cour (CDC-VIE) sans y stagner.'], combat:['Double accès : Nord depuis Garde/Anti-Émeute (CDC-GD) et Ouest vers la Grande Cour.']},
      {id:'CDC-ISO', secteur:'CDC', code:'CDC-ISO', name:'Mitard &\nIsolement', x:1515, y:800, w:105, h:180, cat:'cdc', clr:'CD-L2', dim:'105 × 180 × 15',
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
      {d:'M 240 142 V 720 M 1325 142 V 720 M 240 330 H 1325 M 300 720 H 1265', w:22},   // ailes Ouest/Est dédiées, accès uniquement par leur porte (y:330)
      // Anneau intérieur encadrant les Salles Tests (X:615 et X:985)
      {d:'M 615 330 V 720 M 985 330 V 720', w:20},
      // Axe complet Ouest ↔ Noyau A ↔ Tests ↔ Noyau B ↔ Est (Y:460)
      {d:'M 488 460 H 525 M 600 460 H 615 M 785 460 H 815 M 985 460 H 1000 M 1075 460 H 1112', w:22},
      // Raccords Noyaux C et D (axe central entre TST-2A & TST-2B jusqu'à LCZ-PC)
      {d:'M 800 220 V 257 M 800 313 V 570', w:20},
      {d:'M 800 703 V 720', w:22},
      // Nord Garde, Médical Léger, Décon autour de Noyau C (800, 285) aligné sur X:615 et X:985
      {d:'M 615 260 V 330 M 985 260 V 330', w:20},
      // Aile Ouest Confinement Léger (L-01..L-06)
      {d:'M 220 142 H 260 M 220 297 H 240 M 220 457 H 240 M 220 617 H 260', w:18},
      // Aile Est Confinement Moyen / Euclide (M-01..M-06)
      {d:'M 1305 142 H 1345 M 1325 305 H 1345 M 1325 460 H 1345 M 1305 617 H 1345', w:18},
      // Sud Support & Réception Classe-D
      {d:'M 377 720 V 745 M 622 720 V 745 M 977 720 V 745 M 1212 720 V 745', w:18}
    ],
    cloisons: [],
    ouvertures: [],
    fenetres: [],
    lumieres: [],
    elements: [],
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
      {x:800,y:720,deg:0,label:'CAM-26 (Sas Réception CD)'},
      {x:240,y:480,deg:270,label:'CAM-27 (Aile Ouest Léger)'},
      {x:1325,y:480,deg:270,label:'CAM-28 (Aile Est Moyen)'},
      {x:576,y:460,deg:180,label:'CAM-29 (Checkpoint SAS-A)'},
      {x:1023,y:460,deg:0,label:'CAM-30 (Checkpoint SAS-B)'},
      {x:800,y:386,deg:270,label:'CAM-31 (Checkpoint GAR)'},
      {x:332,y:330,deg:180,label:'CAM-32 (Checkpoint LÉGER)'},
      {x:1233,y:330,deg:0,label:'CAM-33 (Checkpoint MOYEN)'},
      {x:760,y:720,deg:340,label:'CAM-34 (Checkpoint ESC-CD)'},
    ],
    covers: [
      {x:415,y:325,w:26,h:10},{x:1150,y:325,w:26,h:10},
      {x:495,y:715,w:26,h:10},{x:1080,y:715,w:26,h:10},
      {x:235,y:400,w:10,h:26},{x:1320,y:400,w:10,h:26}
    ],
    doors: [
      {x:506,y:460,v:true,badge:'SAS-A',clr:'L2',pos:'top', compact:true, type:'AIRLOCK', name:'Sas Scientifique Ouest (SAS-A2)', note:'Sas double porte L2 entre Noyau A et le couloir des Salles de Tests TST-2A/2B.'},
      {x:1093,y:460,v:true,badge:'SAS-B',clr:'L2',pos:'top', compact:true, type:'FRET', name:'Sas Fret & Matériel Est (SAS-B2)', note:'Sas logistique large entre Monte-charge Noyau B et l’aile Euclide.'},
      {x:800,y:316,v:false,badge:'GAR',clr:'L2',pos:'right', type:'CHK', name:'Checkpoint Garde Noyau C (−2)', note:'Checkpoint sécurité L2 sous le Poste de Garde GAR-2 contrôlant le couloir central −2.'},
      {x:800,y:706,v:false,badge:'ESC-CD',clr:'L2',pos:'right', type:'AIRLOCK', name:'Sas Réception Classe-D (−2)', note:'Sas double porte asservi à la sortie du Noyau D pour fouiller et trier les Classe-D avant tests.'},
      {x:262,y:330,v:true,badge:'LÉGER',clr:'L2',pos:'right', type:'KEYCARD', name:'Porte Secteur Confinement Léger', note:'Porte blindée L2 isolant l’aile Ouest (L-01..L-06 dont SCP-914) en cas d’alerte.'},
      {x:1303,y:330,v:true,badge:'MOYEN',clr:'L3',pos:'left', type:'BLAST', name:'Porte Blindée Secteur Euclide', note:'Porte blindée renforcée L3 isolant l’aile Est (M-01..M-06 dont SCP-173 et SCP-035).'}
    ],
    rooms: [
      // NORD-CENTRE : GARDE + MÉDICAL + DÉCON
      {id:'LCZ-MED', secteur:'LCZ-SOUTIEN', code:'MED-2', name:'Infirmerie Légère\n& Premiers Soins', x:525, y:165, w:155, h:95, cat:'med', clr:'MED-L2', dim:'155 × 95 × 14',
       interior:'medical', factions:['MED','SEC','SCI'], rp:['Soins rapides pour morsures/contusions lors des tests Sûrs et Euclide.'], combat:['Flanc Ouest du Noyau C.']},
      {id:'LCZ-TAC', secteur:'LCZ-SOUTIEN', code:'GAR-2', name:'Poste de Garde\n& Armurerie −2', x:700, y:120, w:200, h:100, cat:'sec', clr:'L2-L3', dim:'200 × 100 × 15',
       interior:'armory', factions:['SEC'], rp:['Poste d’escorte SD sur le Noyau C : contrôle des couloirs Léger/Moyen et matériel non-létal/létal.'], combat:['Point d’appui central si émeute Classe-D en test.']},
      {id:'LCZ-DECON', secteur:'LCZ-SOUTIEN', code:'DEC-2', name:'Sas Décontamination\nBiologique', x:920, y:165, w:155, h:95, cat:'med', clr:'L2', dim:'155 × 95 × 14',
       interior:'airlock', factions:['MED','SCI','SEC'], rp:['Douches de décontamination à la sortie de l’aile Euclide (M-01..M-06).'], combat:['Flanc Est du Noyau C.']},

      // CENTRE : SAS A + 2 SALLES DE TESTS + SUPERVISION + SAS B
      {id:'LCZ-SAS-A', passage:true, secteur:'LCZ-TESTS', code:'SAS-A2', name:'Sas Accès\nScientifique Ouest', x:525, y:425, w:75, h:75, cat:'sec', clr:'L2', dim:'75 × 75 × 15',
       interior:'airlock', factions:['SCI','SEC','ADM'], rp:['Sas relié au Noyau A pour les chercheurs descendant depuis −1.'], combat:['Chokepoint sur le flanc Ouest des labos.']},
      {id:'SCI-TEST1', secteur:'LCZ-TESTS', code:'TST-2A', name:'Salle Tests\nLégers & Sûrs A', x:635, y:365, w:150, h:190, cat:'lab', clr:'L2', dim:'150 × 190 × 18',
       interior:'arena', factions:['SCI','SEC','CD'], rp:['Salle d’expériences pour SCP Sûrs/Légers avec vitre blindée et sas Classe-D.'], combat:['Évite les embouteillages à 50 joueurs grâce aux 2 salles jumelles.']},
      {id:'SCI-TEST2', secteur:'LCZ-TESTS', code:'TST-2B', name:'Salle Tests\nEuclide B', x:815, y:365, w:150, h:190, cat:'lab', clr:'L3', dim:'150 × 190 × 20',
       interior:'arena', factions:['SCI','SEC','CD','ADM'], rp:['Salle renforcée dédiée aux tests Moyens/Euclide (035, 173, etc.) avec sas d’isolement.'], combat:['4 points d’accès contrôlés + galerie haute.']},
      {id:'LCZ-PC', secteur:'LCZ-TESTS', code:'LCZ-PC', name:'Galerie Supervision\n& Contrôle Tests', x:710, y:570, w:180, h:65, cat:'lab', clr:'L2', dim:'180 × 65 × 14',
       interior:'control', factions:['SCI','SEC'], rp:['Consoles de verrouillage des sas TST-2A/2B, caméras et interphones.'], combat:['Surplombe l’arrivée Classe-D via le Noyau D.']},
      {id:'LCZ-SAS-B', passage:true, secteur:'LCZ-TESTS', code:'SAS-B2', name:'Sas Logistique &\nMatériel Est', x:1000, y:425, w:75, h:75, cat:'log', clr:'L2', dim:'75 × 75 × 16',
       interior:'airlock', factions:['LOG','SEC'], rp:['Sas matériel relié au Monte-charge Noyau B pour les caisses et cages Euclide.'], combat:['Lien rapide vers les chambres Est.']},

      // AILE OUEST : 6 CHAMBRES CONFINEMENT LÉGER (L-01..L-06)
      {id:'L-01', secteur:'LEGER', code:'L-01', name:'L-01 · Pacifique\n(type SCP-999 / 131)', x:45, y:75, w:175, h:135, cat:'light', clr:'L1-L2', dim:'175 × 135 × 15',
       interior:'chamber', factions:['SCI','CD','SEC'], rp:['Cellule vitrée chaleureuse et interactive pour anomalies pacifiques/explorables.'], combat:['Secteur Nord-Ouest calme.']},
      {id:'L-02', secteur:'LEGER', code:'L-02', name:'L-02 · Machine Raffinage\n(type SCP-914)', x:45, y:225, w:175, h:145, cat:'light', clr:'L2', dim:'175 × 145 × 16',
       interior:'chamber_hex', factions:['SCI','CD','SEC'], rp:['Cabines Entrée/Sortie + sélecteur de réglage (Rough → Very Fine) pour cartes/objets.'], combat:['Objectif prioritaire en révolte ou infiltration.']},
      {id:'L-03', secteur:'LEGER', code:'L-03', name:'L-03 · Coffre Objets Sûrs\n(500 / 714 / 1025)', x:45, y:385, w:175, h:145, cat:'light', clr:'L2', dim:'175 × 145 × 15',
       interior:'racks', factions:['SCI','SEC'], rp:['Casiers individuels blindés pour artefacts Sûrs et table d’examen.'], combat:['Très convoité lors d’un raid pour ses objets.']},
      {id:'L-04', secteur:'LEGER', code:'L-04', name:'L-04 · Enceinte Bio-Sûre\n& Botanique Légère', x:45, y:545, w:175, h:145, cat:'light', clr:'L2', dim:'175 × 145 × 15',
       interior:'chamber', factions:['SCI','LOG'], rp:['Serre confinée pour végétaux/champignons anormaux non-létaux.'], combat:['Proche couloir Sud-Ouest.']},
      {id:'L-05', secteur:'LEGER', code:'L-05', name:'L-05 · Distributeur &\nFluide Anormal (294)', x:260, y:75, w:165, h:135, cat:'light', clr:'L1-L2', dim:'165 × 135 × 15',
       interior:'chamber', factions:['SCI','CD','SEC'], rp:['Alcôve sécurisée abritant un distributeur ou bassin fluide interactif.'], combat:['Reliée à la gaine Nord.']},
      {id:'L-06', secteur:'LEGER', code:'L-06', name:'L-06 · Chambre Sensorielle\n& Acoustique Sûre', x:260, y:545, w:165, h:145, cat:'light', clr:'L2', dim:'165 × 145 × 15',
       interior:'chamber', factions:['SCI','CD','SEC'], rp:['Enceinte acoustique/optique modulable pour anomalies sensorielles légères.'], combat:['Proche du stockage matériel Sud.']},

      // AILE EST : 6 CHAMBRES CONFINEMENT MOYEN / EUCLIDE (M-01..M-06)
      {id:'M-01', secteur:'MOYEN', code:'M-01', name:'M-01 · Masque Possessif\n(type SCP-035)', x:1155, y:75, w:150, h:135, cat:'medium', clr:'L3', dim:'150 × 135 × 16',
       interior:'chamber_hex', factions:['SCI','CD','SEC'], rp:['Vitrine blindée sous atmosphère contrôlée avec sas double et gaz neutralisant.'], combat:['Proche gaine Nord-Est.']},
      {id:'M-02', secteur:'MOYEN', code:'M-02', name:'M-02 · Sculpture Réactive\n(type SCP-173)', x:1345, y:75, w:170, h:145, cat:'medium', clr:'L2-L3', dim:'170 × 145 × 18',
       interior:'chamber', factions:['SCI','CD','SEC'], rp:['Sas de nettoyage à 3 personnes + passerelle d’observation haute vitrée.'], combat:['Zone isolée au −2 (loin de l’infirmerie et de l’entrepôt).']},
      {id:'M-03', secteur:'MOYEN', code:'M-03', name:'M-03 · Espace Anormal\n(type SCP-3008 / Portails)', x:1345, y:235, w:170, h:140, cat:'medium', clr:'L3', dim:'170 × 140 × 18',
       interior:'chamber_hex', factions:['SCI','SEC','CD'], rp:['Porte/seuil d’anomalie spatiale stable de classe Euclide avec balises de retour.'], combat:['Goulet facile à verrouiller côté couloir Est.']},
      {id:'M-04', secteur:'MOYEN', code:'M-04', name:'M-04 · Humanoïde Euclide\n(Cellule Surveillée)', x:1345, y:390, w:170, h:140, cat:'medium', clr:'L2-L3', dim:'170 × 140 × 16',
       interior:'chamber', factions:['SCI','SEC','CD'], rp:['Quartier humanoïde moyen avec sas de fouille, interphone et verrou magnétique.'], combat:['Fait face au Sas B2.']},
      {id:'M-05', secteur:'MOYEN', code:'M-05', name:'M-05 · Entité Visuelle /\nMémétique Moyenne', x:1155, y:545, w:150, h:145, cat:'medium', clr:'L3', dim:'150 × 145 × 16',
       interior:'chamber', factions:['SCI','SEC'], rp:['Filtres optiques et vitre polarisante pour anomalie cognitive/visuelle Euclide.'], combat:['Angle Sud-Est intérieur.']},
      {id:'M-06', secteur:'MOYEN', code:'M-06', name:'M-06 · Quarantaine Organique\nEuclide', x:1345, y:545, w:170, h:145, cat:'medium', clr:'L3', dim:'170 × 145 × 17',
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
      {d:'M 240 142 V 720 M 1325 142 V 720 M 240 330 H 1325 M 300 720 H 1265 M 1200 330 V 720', w:22},   // ailes Ouest/Est dédiées, accès uniquement par leur porte (y:330)
      // Axe horizontal central Y:460 + montées alignées X:560 et X:1035 (du Nord MED/LOCK au Réacteur)
      {d:'M 488 460 H 1112 M 560 260 V 490 M 1035 260 V 490', w:22},
      // Raccords Noyaux C et D + entrées Ouest/Est de TST-3
      {d:'M 800 220 V 257 M 800 313 V 345', w:20},
      {d:'M 800 620 V 647 M 800 703 V 720', w:22},
      // Nord Médical Lourd & Lockdown autour de Noyau C (800, 285)
      // Aile Ouest (H-01..H-05)
      {d:'M 220 142 H 240 M 220 297 H 240 M 220 457 H 240 M 220 617 H 260', w:18},
      // Aile Est (H-06..H-10)
      {d:'M 1305 142 H 1345 M 1325 305 H 1345 M 1325 460 H 1345 M 1325 617 H 1345', w:18},
      // Sud Égouts, Géothermie, Tunnel Secours & Ogive Alpha
      {d:'M 377 720 V 745 M 622 720 V 745 M 977 720 V 745 M 1212 720 V 745', w:18}
    ],
    cloisons: [],
    ouvertures: [],
    fenetres: [],
    lumieres: [],
    elements: [],
    vents: [
      {d:'M 265 820 H 95 V 480 H 432', label:'Collecteur Égouts Profonds (depuis Surface DRAIN / futur IC)'},
      {d:'M 800 703 V 915 H 1212 V 890', label:'Gaine blindée Câbles Haute Tension → Ogive Alpha'},
      {d:'M 220 142 H 700 M 900 142 H 1155', label:'Galerie technique supérieure Keter (Contournement Bastion TAC-3)'}
    ],
    cameras: [
      {x:560,y:330,deg:0,label:'CAM-31 (Carrefour TST-3)'},
      {x:560,y:460,deg:0,label:'CAM-32 (Cœur Réacteur Ouest)'},
      {x:1035,y:460,deg:180,label:'CAM-33 (Cœur Réacteur Est)'},
      {x:800,y:720,deg:0,label:'CAM-34 (Noyau D Profond)'},
      {x:1212,y:720,deg:180,label:'CAM-35 (Sas Ogive Alpha)'},
      {x:240,y:480,deg:270,label:'CAM-36 (Aile Ouest Keter)'},
      {x:1325,y:480,deg:270,label:'CAM-37 (Aile Est Keter)'},
      {x:592,y:460,deg:180,label:'CAM-38 (Checkpoint SAS-A3)'},
      {x:1008,y:460,deg:0,label:'CAM-39 (Checkpoint SAS-B3)'},
      {x:800,y:386,deg:270,label:'CAM-40 (Checkpoint TAC-3)'},
      {x:332,y:330,deg:180,label:'CAM-41 (Checkpoint BL-O)'},
      {x:1233,y:330,deg:0,label:'CAM-42 (Checkpoint BL-E)'},
      {x:377,y:802,deg:270,label:'CAM-43 (Checkpoint EAUX)'},
      {x:1212,y:802,deg:270,label:'CAM-44 (Checkpoint OGIVE)'},
      {x:760,y:720,deg:340,label:'CAM-45 (Checkpoint SAS-D3)'},
    ],
    covers: [
      {x:415,y:325,w:26,h:10},{x:1150,y:325,w:26,h:10},
      {x:495,y:715,w:26,h:10},{x:1080,y:715,w:26,h:10},
      {x:235,y:400,w:10,h:26},{x:1320,y:400,w:10,h:26}
    ],
    doors: [
      {x:800,y:706,v:false,badge:'SAS-D3',clr:'L3',pos:'right', type:'AIRLOCK', name:'Sas Secours Noyau D (−3)', note:'Sas entre le Noyau D et la galerie Sud HCZ : l’escalier de secours ne débouche plus librement en zone lourde.'},
      {x:522,y:460,v:true,badge:'SAS-A3',clr:'L3',pos:'top', type:'AIRLOCK', name:'Sas Blindé Lourd Ouest (HCZ)', note:'Sas pressurisé épais L3 protégeant l’accès entre Noyau A, Contrôle Réacteur et HCZ.'},
      {x:1078,y:460,v:true,badge:'SAS-B3',clr:'L3',pos:'top', type:'AIRLOCK', name:'Sas Fret Blindé Lourd Est (HCZ)', note:'Double porte blindée large L3 entre Monte-charge Noyau B et les Générateurs −3.'},
      {x:800,y:316,v:false,badge:'TAC-3',clr:'L3',pos:'right', type:'CHK', name:'Checkpoint Tactique Bastion MTF (−3)', note:'Checkpoint blindé lourd L4 entre Noyau C / Bastion TAC-3 et l’Arène Cross-Test TST-3.'},
      {x:262,y:330,v:true,badge:'BL-O',clr:'L4',pos:'right', type:'BLAST', name:'Porte Anti-Souffle Keter Ouest', note:'Massive porte blast hydraulique (commandée depuis LOCK-3) isolant H-01..H-05 (096, 049, 106).'},
      {x:1303,y:330,v:true,badge:'BL-E',clr:'L4',pos:'left', type:'BLAST', name:'Porte Anti-Souffle Keter Est', note:'Massive porte blast hydraulique (commandée depuis LOCK-3) isolant H-06..H-10 (079, 682, 939).'},
      {x:377,y:732,v:false,badge:'EAUX',clr:'ING',pos:'right', type:'KEYCARD', name:'Porte Étanche Égouts Profonds', note:'Cloison étanche à badge ING/L3 fermant le passage entre couloir Sud −3 et EAUX-3.'},
      {x:1212,y:732,v:false,badge:'OGIVE',clr:'L5',pos:'right', type:'BLAST', name:'Porte Sas Bunker Ogive Alpha (L5)', note:'Porte blindée ultime L5 à double validation (Directeur + Chef Sécu) devant l’Ogive Alpha.'}
    ],
    rooms: [
      // NORD-CENTRE : MÉDICAL LOURD + BASTION MTF + LOCKDOWN
      {id:'HCZ-MED', secteur:'HCZ-SOUTIEN', code:'MED-3', name:'Infirmerie Lourde &\nDécontamination −3', x:525, y:165, w:155, h:95, cat:'med', clr:'MED-L4', dim:'155 × 95 × 14',
       interior:'medical', factions:['MED','SEC'], rp:['Traumatologie lourde MTF, soins Hazmat et sas de stérilisation biologique.'], combat:['Flanc Ouest du Noyau C.']},
      {id:'HCZ-TAC', secteur:'HCZ-SOUTIEN', code:'TAC-3', name:'Bastion MTF &\nArmurerie Lourde −3', x:700, y:120, w:200, h:100, cat:'sec', clr:'L4', dim:'200 × 100 × 16',
       interior:'armory', factions:['SEC','ADM'], rp:['Armurerie lourde MTF (boucliers, fusils lourds, kits de reconfinement Keter) sur Noyau C.'], combat:['Point de départ des contre-attaques majeures.']},
      {id:'HCZ-LOCK', secteur:'HCZ-SOUTIEN', code:'LOCK-3', name:'Poste Contrôle Lockdown\n& Alerte Keter', x:920, y:165, w:155, h:95, cat:'sec', clr:'L4', dim:'155 × 95 × 14',
       interior:'control', factions:['SEC','ADM'], rp:['Fermeture des portes blast Ouest/Est et suivi des capteurs de confinement lourd.'], combat:['Flanc Est du Noyau C.']},

      // CENTRE : ARÈNE CROSS-TEST LOURD + RÉACTEUR & ÉNERGIE
      {id:'HCZ-ARENA', code:'TST-3', name:'Arène Cross-Test Lourd\n& Reconfinement', x:635, y:345, w:330, h:100, cat:'lab', clr:'L4', dim:'330 × 100 × 24',
       interior:'arena', factions:['SCI','SEC','ADM','CD'], rp:['Grande arène blindée pour tests Keter ou capture de brèches + passerelle O5.'], combat:['Surplombe directement l’axe Noyau A ↔ B.']},
      {id:'TEC-MAINT', secteur:'REACTEUR', code:'MNT-3', name:'Contrôle Réacteur\n& Délestage', x:505, y:490, w:115, h:120, cat:'log', clr:'ING-L3', dim:'115 × 120 × 15',
       interior:'control', factions:['LOG','SEC'], rp:['Poste vitré supervisant le Cœur Réacteur : gestion de l’énergie et des sas du Site.'], combat:['À l’Est du Noyau A.']},
      {id:'TEC-REAC', secteur:'REACTEUR', code:'REAC-3', name:'Cœur Réacteur Principal\n& Turbines', x:635, y:485, w:330, h:135, cat:'tech', clr:'ING-L3', dim:'330 × 135 × 28',
       interior:'reactor', factions:['LOG','HOSTILE','SEC'], rp:['Centre vital du site : couper le cœur déclenche un Blackout général et menace les chambres Keter.'], combat:['Passerelles sur 2 hauteurs : théâtre de combats épiques.']},
      {id:'TEC-GEN', secteur:'REACTEUR', code:'GEN-3', name:'Générateurs Secours\n& Batteries', x:980, y:490, w:115, h:120, cat:'tech', clr:'ING', dim:'115 × 120 × 16',
       interior:'racks', factions:['LOG'], rp:['Groupes électrogènes et batteries de secours alimentant l’éclairage d’urgence.'], combat:['À l’Ouest du Noyau B.']},

      // AILE OUEST : 5 CHAMBRES LOURDES (H-01..H-05)
      {id:'H-01', secteur:'KETER-OUEST', code:'H-01', name:'H-01 · Cellule Aveugle\n(type SCP-096)', x:45, y:75, w:175, h:135, cat:'heavy', clr:'L4', dim:'175 × 135 × 20',
       interior:'blind_cell', factions:['SCI','SEC','CD'], rp:['ZÉRO vitre directe ! Cube d’acier opaque + double sas anti-regard + capteurs de mouvement.'], combat:['Séparée physiquement de 049 : confinement strict anti-regard.']},
      {id:'H-02', secteur:'KETER-OUEST', code:'H-02', name:'H-02 · Quartier Chirurgical\n(type SCP-049)', x:45, y:225, w:175, h:145, cat:'heavy', clr:'L4', dim:'175 × 145 × 18',
       interior:'surgical', factions:['SCI','SEC','CD'], rp:['Cellule humanoïde + table d’opération vitrée + sas d’isolement 049-2.'], combat:['Permet tests médicaux et gestion des infectés séparément de 096.']},
      {id:'H-03', secteur:'KETER-OUEST', code:'H-03', name:'H-03 · Cube Isolé\n(type SCP-106)', x:45, y:385, w:175, h:145, cat:'heavy', clr:'L4', dim:'175 × 145 × 24',
       interior:'chamber_hex', factions:['SCI','SEC','CD'], rp:['Cube magnétique suspendu sur électro-aimants + passerelle + console de rappel.'], combat:['Grande hauteur verticale pour protocole de reconfinement.']},
      {id:'H-04', secteur:'KETER-OUEST', code:'H-04', name:'H-04 · Chambre Cryo\n& Thermique Lourde', x:45, y:545, w:175, h:145, cat:'heavy', clr:'L3-L4', dim:'175 × 145 × 18',
       interior:'chamber', factions:['SCI','LOG','SEC'], rp:['Enceinte cryogénique directement couplée au refroidissement du Réacteur.'], combat:['Chute de confinement si blackout prolongé.']},
      {id:'H-05', secteur:'KETER-OUEST', code:'H-05', name:'H-05 · Ruche &\nPathogène Lourd (008/610)', x:260, y:545, w:165, h:145, cat:'heavy', clr:'L4', dim:'165 × 145 × 18',
       interior:'chamber', factions:['SCI','MED','SEC'], rp:['Enceinte biologique L4 avec incinérateur d’urgence et double sas pressurisé.'], combat:['Ouvre sur le couloir Sud-Ouest HCZ.']},

      // AILE EST : 5 CHAMBRES LOURDES (H-06..H-10)
      {id:'H-06', secteur:'KETER-EST', code:'H-06', name:'H-06 · Cage Faraday\nIA Isolée (079)', x:1155, y:75, w:150, h:135, cat:'heavy', clr:'L4', dim:'150 × 135 × 16',
       interior:'racks', factions:['SCI','LOG','HOSTILE'], rp:['Serveur ancien isolé du réseau ; pont câble débrayable manuellement.'], combat:['Rebrancher le pont = piratage des portes du site !']},
      {id:'H-07', secteur:'KETER-EST', code:'H-07', name:'H-07 · Cuve Blindée\nKeter Majeur (682)', x:1345, y:75, w:170, h:145, cat:'heavy', clr:'L4-L5', dim:'170 × 145 × 26',
       interior:'chamber_hex', factions:['SCI','SEC','CD'], rp:['Fosse d’acide/béton armé + passerelle supérieure + vannes d’inondation.'], combat:['Demande une escouade MTF complète pour reconfinement.']},
      {id:'H-08', secteur:'KETER-EST', code:'H-08', name:'H-08 · Enceinte\nChimique / Pression', x:1345, y:235, w:170, h:140, cat:'heavy', clr:'L3-L4', dim:'170 × 140 × 18',
       interior:'chamber', factions:['SCI','LOG'], rp:['Chambre pressurisée à gaz neutre avec sas de décompression.'], combat:['Cuves extérieures comme couvertures.']},
      {id:'H-09', secteur:'KETER-EST', code:'H-09', name:'H-09 · Fosse Sombre\nAcoustique (939)', x:1345, y:390, w:170, h:140, cat:'heavy', clr:'L4', dim:'170 × 140 × 20',
       interior:'chamber', factions:['SCI','SEC','CD'], rp:['Enceinte sombre insonorisée à plusieurs niveaux avec capteurs sonores.'], combat:['Très tendu pendant un blackout !']},
      {id:'H-10', secteur:'KETER-EST', code:'H-10', name:'H-10 · Anomalie\nSpatiale [Hook MS]', x:1345, y:545, w:170, h:145, cat:'hook', clr:'L4 / MS', dim:'170 × 145 × 22',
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

