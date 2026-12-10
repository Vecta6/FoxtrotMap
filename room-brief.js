// Fiche de construction d'une salle : texte prêt à donner à une IA (ou un builder) pour
// monter le gros œuvre dans Roblox Studio — rôle, zones intérieures, dimensions, ouvertures.
// Volontairement SANS mobilier : uniquement la structure (sol, murs, cloisons, ouvertures, hauteurs).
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
const CAT_LABEL = {admin:'Administration / Personnel', cdc:'Classe-D', heavy:'Confinement lourd (Keter)', hook:'Extension future', lab:'Recherche',
  light:'Confinement léger (Safe)', log:'Logistique', med:'Médical', medium:'Confinement moyen (Euclide)', sec:'Sécurité', surf:'Surface', tech:'Technique'};
const DEFAULT_HEIGHT = {heavy: 24, medium: 18, light: 16, tech: 18, surf: 18};
const DOOR_W = {STD:6, BADGE:6, SECURE:7, MED:8, CONT:8, CELL:6, TECH:6};

function briefHeight(r){
  const m = String(r.dim || '').match(/(\d+)\s*×\s*(\d+)\s*×\s*(\d+)/);
  return m ? +m[3] : (DEFAULT_HEIGHT[r.cat] || 15);
}

// Texte de la fiche. purpose : texte « à quoi sert » ; doors : portes de la salle (room-doors.js) ;
// typeOf : roomDoorType ; checkpoints : portes du plan (badges)
function buildRoomBrief(floor, r, {purpose, doors = [], typeOf, checkpoints = []} = {}){
  const H = briefHeight(r), lvl = floor.level === 'mtf' ? 'Complexe MTF (extérieur)' : `Niveau ${floor.level}`;
  const name = r.name.replace(/\n/g, ' ');
  const L = [];
  L.push(`SALLE ${r.code || r.id} — ${name.replace(new RegExp('^' + (r.code || r.id).replace(/[-.]/g, '\\$&') + '\\s*·\\s*'), '')}`);
  L.push(`${lvl}${r.secteur ? ' · secteur ' + r.secteur : ''} · ${CAT_LABEL[r.cat] || r.cat} · accès ${r.clr || 'libre'}`);
  L.push('');
  L.push('RÔLE');
  L.push(purpose || '');
  L.push('');
  L.push('CE QU’ON Y TROUVE (structure, sans mobilier)');
  L.push(INTERIOR_ZONES[r.interior] || INTERIOR_ZONES.none);
  L.push('');
  L.push('DIMENSIONS (intérieures, en studs)');
  L.push(`- Emprise : ${r.w} (est-ouest) × ${r.h} (nord-sud), soit ${r.w * r.h} studs²`);
  L.push(`- Hauteur sous plafond : ${H}`);
  L.push(`- Murs : 2 à 3 studs d’épaisseur${['light','medium','heavy','cdc'].includes(r.cat) ? ' (3 à 4 studs, béton blindé)' : ''} ; dalle de sol et plafond pleins`);
  L.push(`- Position sur le plan : coin nord-ouest en (${r.x}, ${r.y}), coin sud-est en (${r.x + r.w}, ${r.y + r.h})`);
  L.push('');
  L.push('OUVERTURES');
  if(r.passage) L.push('- Salle traversée par le couloir : une ouverture sur chaque mur où arrive le couloir.');
  const t = typeOf ? typeOf(r) : 'STD';
  doors.forEach((d, i) => {
    const along = d.side === 'nord' || d.side === 'sud' ? `à ${Math.round(d.x - r.x)} studs du coin ouest` : `à ${Math.round(d.y - r.y)} studs du coin nord`;
    // de l'autre côté : une salle collée, sinon le couloir
    const o = {nord:[d.x, r.y - 4], sud:[d.x, r.y + r.h + 4], ouest:[r.x - 4, d.y], est:[r.x + r.w + 4, d.y]}[d.side];
    const other = floor.rooms.find(q => q !== r && o[0] >= q.x && o[0] <= q.x + q.w && o[1] >= q.y && o[1] <= q.y + q.h);
    L.push(`- ${i === 0 ? 'Porte principale' : 'Porte'} mur ${d.side}, centrée ${along} : ${DOOR_W[t] || 6} × ${t === 'CONT' || t === 'SECURE' ? 10 : 9} studs (${t}), donne sur ${other ? 'la salle ' + (other.code || other.id) : 'le couloir'}`);
  });
  for(const c of checkpoints){
    const onWall = c.x >= r.x - 6 && c.x <= r.x + r.w + 6 && c.y >= r.y - 6 && c.y <= r.y + r.h + 6;
    if(onWall) L.push(`- Contrôle « ${c.name || c.badge} » dans un mur de la salle : badge ${c.clr} (${c.type})`);
  }
  if(!doors.length && !r.passage) L.push('- Aucune porte calculée (emplacement réservé).');
  // salles collées : murs mitoyens
  const near = floor.rooms.filter(o => o !== r && o.x <= r.x + r.w + 2 && o.x + o.w >= r.x - 2 && o.y <= r.y + r.h + 2 && o.y + o.h >= r.y - 2)
    .map(o => `${o.code || o.id} (${o.name.replace(/\n/g, ' ')})`);
  if(near.length){ L.push(''); L.push('MURS MITOYENS'); L.push('- Collée à : ' + near.join(', ')); }
  L.push('');
  L.push('CONSIGNE');
  L.push('Construire uniquement le gros œuvre : sol, murs, cloisons et zones décrites, ouvertures aux bonnes positions et dimensions. Ne placer aucun mobilier ni décor.');
  return L.join('\n');
}

if(typeof module !== 'undefined') module.exports = {buildRoomBrief, INTERIOR_ZONES, briefHeight};
