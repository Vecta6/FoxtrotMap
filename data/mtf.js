// Complexe Externe MTF & O5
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
      {d:'M 475 536 H 975 M 722 382 V 678 M 542 250 V 382', w:20},
      // Allée Nord (Stand CQB, Garage, Infirmerie, Centre Radio)
      {d:'M 437 250 H 795 M 795 235 V 382 M 490 235 V 250 M 437 250 V 265 M 660 250 V 265', w:18},
      // Connexion Miradors Ouest
      {d:'M 244 163 V 380 M 244 540 V 785 M 244 250 H 437 M 244 690 H 407', w:16},   // miradors reliés à la base, plus par le portail
      // Sud FOB (Héliport, Mess)
      {d:'M 640 678 V 700 M 887 678 V 700', w:18},
      // Secteur Est O5 & Alpha-1 (isolé derrière Sas L5 O5-SAS à Y:460)
      {d:'M 975 460 H 1115', w:20},   // traverse le sas (porte O5-L5 sur son mur Ouest)
      {d:'M 1115 460 H 1128 V 386 H 1335 M 1320 460 H 1355', w:20, kind:'tunnel'},   // couloirs intérieurs de l'aile O5   // Sas O5 → couloir intérieur sans traverser le Conseil ; Héliport O5 uniquement via VIP-A1
      {d:'M 1335 292 V 590 M 1320 292 H 1355', w:18, kind:'tunnel'}
    ],
    cloisons: [],
    ouvertures: [],
    fenetres: [],
    lumieres: [],
    elements: [],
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
      {x:975,y:678,deg:0,label:'CAM-M6 (Aire VIP / Blindés O5)'},
      {x:220,y:530,deg:270,label:'CAM-M7 (Checkpoint FOB-1)'},
      {x:310,y:530,deg:270,label:'CAM-M8 (Checkpoint CHK-M)'},
      {x:1405,y:590,deg:180,label:'CAM-M9 (Checkpoint VIP-A1)'},
    ],
    covers: [
      {x:580,y:377,w:26,h:10},{x:820,y:377,w:26,h:10},
      {x:580,y:673,w:26,h:10},{x:820,y:673,w:26,h:10},
      {x:470,y:485,w:10,h:24},{x:970,y:410,w:10,h:24}
    ],
    doors: [
      {x:220,y:460,v:true,badge:'FOB-1',clr:'L3',pos:'top', type:'GATE', name:'Portail Blindé & Herse FOB', note:'Double herse + portail blindé lourd contrôlant la route entre Gate B et le camp MTF.'},
      {x:310,y:460,v:true,badge:'CHK-M',clr:'L3',pos:'bottom', type:'CHK', name:'Checkpoint Militaire Entrée FOB', note:'Poste de contrôle gardé (L3) devant CHK-FOB filtrant piétons et véhicules entrant dans le camp.'},
      {x:1030,y:460,v:true,badge:'O5-L5',clr:'L5',pos:'top', type:'BLAST', name:'Sas Blindé Biométrique O5 (L5)', note:'Lourde porte blast biométrique L5 isolant complètement l’aile Conseil O5 & Alpha-1 du camp MTF.'},
      {x:1335,y:590,v:false,badge:'VIP-A1',clr:'L5',pos:'right', type:'KEYCARD', name:'Porte Blindée Escorte VIP O5', note:'Porte blindée L5 réservée aux O5 et Alpha-1 entre leurs quartiers et l’Héliport Privé.'}
    ],
    rooms: [
      // CONNEXION SITE FOXTROT & PÉRIMÈTRE OUEST
      {id:'MTF-LINK', code:'VERS GATE B', name:'Autoroute Est\n← Site Foxtrot (150 st)', x:30, y:345, w:145, h:85, cat:'surf', clr:'L2', dim:'Liaison 150 st',
       interior:'none', factions:['SEC','ADM','LOG'], rp:['Axe routier reliant directement Gate B de Site Foxtrot à l’Avant-Poste MTF (15–20s en blindé).'], combat:['Zone de transit convois & renforts Code Rouge.']},
      {id:'MTF-T1', code:'MIR-F1', name:'Mirador\nN-O FOB', x:215, y:105, w:58, h:58, cat:'sec', clr:'L3', dim:'58 × 58 × 28',
       interior:'tower', factions:['SEC'], rp:['Tour de guet surveillant l’approche depuis Gate B et le périmètre Nord.'], combat:['Couvre le portail principal contre les raids.']},
      {id:'MTF-T2', code:'MIR-F2', name:'Mirador\nS-O FOB', x:215, y:785, w:58, h:58, cat:'sec', clr:'L3', dim:'58 × 58 × 28',
       interior:'tower', factions:['SEC'], rp:['Tour de guet Sud couvrant la route et le Générateur FOB.'], combat:['Feu croisé avec MIR-F1.']},
      {id:'MTF-PORT', passage:true, code:'PORT-FOB', name:'Portail FOB\n& Sas Blindé', x:220, y:400, w:90, h:120, cat:'sec', clr:'L3', dim:'90 × 120 × 20',
       interior:'gate', factions:['SEC','ADM'], rp:['Double herse blindée contrôlant l’accès routier au Complexe MTF externe.'], combat:['Premier verrou anti-intrusion extérieur.']},
      {id:'MTF-CHK', passage:true, code:'CHK-FOB', name:'Poste Contrôle &\nBadges MTF', x:345, y:410, w:100, h:100, cat:'sec', clr:'L3', dim:'100 × 100 × 15',
       interior:'desk', factions:['SEC','ADM'], rp:['Vérification des identités avant d’entrer dans le camp MTF ou l’aile O5.'], combat:['Sas piéton et briefing d’entrée.']},

      // NORD FOB : ENTRAÎNEMENT, GARAGE, MÉDICAL & RADIO
      {id:'MTF-CQB', secteur:'MTF-OPS', code:'MTF-CQB', name:'Stand de Tir &\nParcours CQB MTF', x:345, y:105, w:290, h:130, cat:'sec', clr:'L3', dim:'290 × 130 × 16',
       interior:'range', factions:['SEC'], rp:['Cibles mouvantes et parcours CQB pour occuper et entraîner les MTF hors alerte !'], combat:['Armes d’exercice & couverture tactique.']},
      {id:'MTF-GAR', secteur:'MTF-OPS', code:'MTF-GAR', name:'Garage Blindés &\nConvois d’Intervention', x:660, y:105, w:270, h:130, cat:'log', clr:'L3', dim:'270 × 130 × 20',
       interior:'parking', factions:['SEC','LOG'], rp:['Véhicules blindés légers et fourgons tactiques prêts à partir vers Gate B en 15 secondes.'], combat:['Couvertures véhicules pour défendre la cour Nord.']},
      {id:'MTF-MED', secteur:'MTF-CASERNE', code:'MTF-MED', name:'Infirmerie Campagne\n& Soins MTF', x:345, y:265, w:185, h:95, cat:'med', clr:'MED', dim:'185 × 95 × 14',
       interior:'medical', factions:['LOG','SEC'], rp:['Soins rapides pour les opérateurs revenant d’une brèche en Surface ou du −3.'], combat:['Proche du portail d’entrée.']},
      {id:'MTF-RAD', secteur:'MTF-OPS', code:'MTF-RAD', name:'Centre Radio, Drones\n& Supervision CCTV Site', x:555, y:265, w:210, h:95, cat:'sec', clr:'L3', dim:'210 × 95 × 15',
       interior:'control', factions:['SEC','ADM'], rp:['Écrans Portcam reliés en direct à Site Foxtrot pour suivre émeutes et brèches depuis l’extérieur !'], combat:['Déclenche le déploiement MTF vers Gate B.']},

      // CENTRE FOB : CASERNE, ARMURERIE, BRIEFING & LOGISTIQUE
      {id:'MTF-CAS', secteur:'MTF-CASERNE', code:'MTF-CAS', name:'Caserne, Vestiaires &\nSpawn Principal MTF', x:505, y:402, w:205, h:123, cat:'sec', clr:'L3', dim:'205 × 123 × 16',
       interior:'barracks', factions:['SEC'], rp:['Spawn principal MTF (Nu-7, E-11…) à l’extérieur du complexe, fidèle au Lore SCP !'], combat:['Accès direct vers l’Armurerie et le Garage.']},
      {id:'MTF-ARM', secteur:'MTF-CASERNE', code:'MTF-ARM2', name:'Armurerie Lourde MTF\n& Boucliers / Kits', x:735, y:402, w:195, h:123, cat:'sec', clr:'L3-L4', dim:'195 × 123 × 16',
       interior:'armory', factions:['SEC'], rp:['Fusils d’assaut, boucliers balistiques, kits SCRAMBLE (096) et grenades de reconfinement.'], combat:['Cœur matériel du FOB MTF.']},
      {id:'MTF-BRF', secteur:'MTF-CASERNE', code:'MTF-CMD', name:'Salle Opérations &\nBriefing Tactique MTF', x:505, y:548, w:205, h:110, cat:'sec', clr:'L3', dim:'205 × 110 × 15',
       interior:'meeting', factions:['SEC','ADM'], rp:['Table holo/carte du Site Foxtrot pour planifier les assauts ou reconfinements avant départ.'], combat:['Face au Héliport tactique.']},
      {id:'MTF-STO', secteur:'MTF-CASERNE', code:'MTF-LOG', name:'Dépôt Munitions &\nRavitaillement FOB', x:735, y:548, w:195, h:110, cat:'log', clr:'LOG-L3', dim:'195 × 110 × 16',
       interior:'crates', factions:['LOG','SEC'], rp:['Réserve munitions et ravitaillement autonome du complexe MTF externe.'], combat:['Point de livraison des convois logistiques.']},

      // SUD FOB : GÉNÉRATEUR, HÉLIPORT & MESS
      {id:'MTF-GEN', code:'FOB-GEN', name:'Générateur Autonome\n& Antennes Sécurisées', x:335, y:700, w:145, h:150, cat:'tech', clr:'ING-L3', dim:'145 × 150 × 16',
       interior:'racks', factions:['LOG','HOSTILE'], rp:['Alimentation électrique indépendante de Site Foxtrot (reste allumée même si REAC-3 tombe !).'], combat:['Cible secondaire en cas de raid externe.']},
      {id:'MTF-HELI', code:'HELI-MTF', name:'Double Héliport Tactique\nDéploiement MTF', x:505, y:700, w:270, h:150, cat:'surf', clr:'L3', dim:'270 × 150 × —',
       interior:'helipad', factions:['SEC','ADM'], rp:['Déploiement héliporté rapide vers l’Héliport principal de Site Foxtrot en cas d’urgence absolue.'], combat:['Aire dégagée Sud du camp.']},
      {id:'MTF-DORM', secteur:'MTF-CASERNE', code:'MTF-VIE', name:'Mess & Détente\nOpérateurs MTF', x:800, y:700, w:175, h:150, cat:'admin', clr:'L3', dim:'175 × 150 × 14',
       interior:'cafe', factions:['SEC'], rp:['Cantine et zone repos des opérateurs entre deux interventions.'], combat:['Proche du Sas VIP O5.']},

      // EST : AILE COMMANDEMENT O5 & ESCORTE ALPHA-1 (NIVEAU L5)
      {id:'O5-SAS', passage:true, code:'SAS-O5', name:'Sas L5\nSecteur O5', x:1030, y:418, w:85, h:84, cat:'sec', clr:'L5', dim:'85 × 84 × 16',
       interior:'airlock', factions:['ADM','SEC'], rp:['Verrou blindé L5 isolant totalement l’aile O5 & Alpha-1 du reste du camp MTF.'], combat:['Seuls les O5 et leur garde Alpha-1 passent librement.']},
      {id:'O5-A1', secteur:'O5', code:'A1-POST', name:'Base & Armurerie\nAlpha-1 « Red Right Hand »', x:1145, y:215, w:175, h:155, cat:'sec', clr:'L5', dim:'175 × 155 × 16',
       interior:'armory', factions:['SEC','ADM'], rp:['Spawn & équipement d’élite de l’escorte personnelle du Conseil O5 (Alpha-1).'], combat:['Protège l’accès aux bureaux O5 et organise les escortes VIP vers Site Foxtrot.']},
      {id:'O5-BRF', secteur:'O5', code:'O5-SAL', name:'Salle du Conseil O5\n& Visio Directeur Site', x:1145, y:402, w:175, h:155, cat:'admin', clr:'L5', dim:'175 × 155 × 16',
       interior:'meeting', factions:['ADM'], rp:['Table du Conseil O5 pour voter décisions critiques, cross-tests Keter et codes d’urgence à distance.'], combat:['Centre politique de la Fondation hors danger CD.']},
      {id:'O5-BUR', secteur:'O5', code:'O5-QG', name:'Quartiers Privés O5\n& Coffre L5', x:1355, y:215, w:135, h:155, cat:'admin', clr:'L5', dim:'135 × 155 × 15',
       interior:'offices', factions:['ADM'], rp:['Spawn O5 sécurisé à l’extérieur + dossiers classifiés niveau Thaumiel/O5.'], combat:['Zone retranchée extrême Est.']},
      {id:'O5-SYS', secteur:'O5', code:'O5-SYS', name:'Supervision Globale\nCCTV & Protocole Ogive', x:1355, y:402, w:135, h:155, cat:'tech', clr:'L5', dim:'135 × 155 × 15',
       interior:'control', factions:['ADM','SEC'], rp:['Monitoring global de Site Foxtrot + autorisation à distance Code Noir / évacuation.'], combat:['Doublon exécutif ultra-sécurisé de ADM-DIR (−1).']},
      {id:'O5-HELI', code:'HELI-VIP', name:'Héliport Privé & Convoi\nBlindé O5 / Alpha-1', x:1145, y:590, w:345, h:175, cat:'surf', clr:'L5', dim:'345 × 175 × —',
       interior:'helipad', factions:['ADM','SEC'], rp:['Héliport & garage blindé privé pour lancer des visites d’inspection officielles vers Gate B / ACC-0.'], combat:['Extraction immédiate des O5 si le FOB était attaqué.']}
    ]
  };
