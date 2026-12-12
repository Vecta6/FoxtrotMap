# Site SCP Foxtrot — Blueprint & Conception Map Roblox

Plan architectural interactif du **Site Foxtrot** et du **Complexe Externe MTF / O5** (conçu pour ~50 joueurs, RP & combat).

## Contenu du dépôt
- **`plan-site-scp-foxtrot.html`** : **Complexe Principal** — 4 niveaux interactifs (`Niveau 0` Surface, `−1` Personnel / Admin / Support / CDC, `−2` Confinement Léger & Moyen, `−3` Confinement Lourd / Réacteur / Égouts — 110 zones).
- **`complexe-mtf.html`** : **Complexe Externe MTF & O5** — Avant-poste tactique (FOB) hors périmètre face à Gate B, avec Caserne, CQB, Garage, Héliport et aile L5 isolée Conseil O5 + Alpha-1 (22 zones).
- **`blueprint.css` & `engine.js`** : moteur graphique SVG interactif partagé (zoom `Ctrl + Molette` sous le curseur, pincement et glisser au doigt sur mobile, double-clic pour revenir à 100 %, filtres par faction, scénarios RP et inspecteur de salle).
- **`room-doors.js`** : calcule la porte de chaque salle (au bout du couloir qui arrive sur son mur, sinon face au couloir qui la longe). Pour forcer un côté : `porte:'nord' | 'sud' | 'est' | 'ouest'` sur la salle.
- **`data/`** : les données du plan, séparées du moteur — `common.js` (palette, portes, noyaux, scénarios), `principal.js` (Niv. 0 à −3), `mtf.js` (FOB), `purposes.js` (descriptions des salles).
- **`tools/access-graph.js`** : graphe d’accès du site (couloirs coupés par les checkpoints, salles et noyaux qui relient les zones, étages reliés par les cages des noyaux). Sert à détecter les checkpoints contournables et les zones sensibles à plusieurs entrées.
- **`tools/validate.js`** : vérifie les données (IDs, chevauchements, limites, types de portes, comptes de zones, portes sur un couloir, salles reliées au réseau, couloirs qui traversent une salle, salles d’un même `secteur` regroupées en un seul bloc, chaque salle a une porte — `passage:true` marque les checkpoints/portails/sas traversés volontairement). Lancer `node tools/validate.js` ; exécuté automatiquement par GitHub Actions à chaque push.
- **`index.html`** : redirection automatique vers `plan-site-scp-foxtrot.html` pour l’hébergement via **GitHub Pages**.

## Mettre en ligne facilement (GitHub Pages)
1. Ouvre les paramètres du dépôt sur GitHub : **Settings → Pages**.
2. Dans **Build and deployment**, choisis **Deploy from a branch** → branche **`main`**, dossier **`/ (root)`**, puis **Save**.
3. Ton équipe pourra consulter le plan directement sur `https://vecta6.github.io/FoxtrotMap/`.

## Fiches de construction

Chaque salle a une fiche de construction (rôle, pièces intérieures, style et couleurs du secteur, dimensions, ouvertures, murs mitoyens, sans mobilier), visible dans l’inspecteur avec un bouton Copier, et exportée pour toutes les salles dans `docs/fiches-construction.md` via `node tools/export-briefs.js`. Les zones intérieures par type d’aménagement sont dans `room-brief.js`.

## Service MapManager (`server/`)
La carte est servie par un service Node (sans dépendance), joignable uniquement via le portail
(Vecta6/FoxtrotPortail), qui transmet l'utilisateur dans les en-têtes `X-Portail-*`.

- Données : base SQLite (`DB_FILE`, volume `/data`). Au premier démarrage, `data/*.js` du dépôt est importé ;
  ensuite **la base fait foi** : modifier `data/` dans le dépôt n'a plus d'effet sur une base existante.
- `GET /data/<fichier>.js` : dernière version. `GET /api/map` : `{ version, files }`.
- `POST /api/map` `{ base, message, files }` (rôles `EDIT_ROLES`, défaut `builder,admin`) :
  409 si `base` est périmée, 422 si `tools/validate.js` refuse, sinon nouvelle version.
- `GET /api/versions` (avec un résumé des changements de chaque version), `GET /api/versions/<id>`,
  `POST /api/versions/<id>/restore` (admin : crée une nouvelle version identique à l'ancienne).
- Aperçu en lecture seule d'une ancienne version : `…/v/<id>/plan-site-scp-foxtrot.html`.
- Variables : `PORTAIL_SECRET` (obligatoire, identique à `MAPMANAGER_SECRET` du portail), `PORT` (4000), `DB_FILE`.
- Local : `DEV=1 node server/server.mjs` (utilisateur admin fictif, pas de secret).

## Éditeur de carte (`editor/`)
Visible seulement via le MapManager, pour les rôles `builder` / `admin` : bouton **✎ Éditer la carte** en bas de la page.
- **Espace de travail** : en édition, la page devient barre (étages, recherche, annuler / rétablir, enregistrer), outils à
  gauche, plan ajusté à l'écran, réglages à droite, gestes utiles en bas. « Affichage » rouvre les calques et filtres.
- **Une seule sélection** : salles, portes, couloirs et caméras se cliquent et se glissent sans changer de mode. Les outils
  (Salle `S`, Couloir `C`, Porte `P`, Caméra `K`) ajoutent un élément puis reviennent à la sélection (`V`). Clic droit :
  ajouter à cet endroit, ou actions sur l'élément. `?` affiche tous les raccourcis.
- Salle : glisser pour déplacer, bords ou coins pour redimensionner. Grille de 1, 5, 10 ou 20 studs, et alignement sur les
  bords des autres salles (traits roses ; Alt le désactive). Flèches : un pas (Maj : 4 pas).
- Téléphone (moins de 760 px) : outils en bas, réglages sous le plan. Un doigt déplace la vue, deux doigts zooment, un appui
  sélectionne ; seul l'élément déjà sélectionné se déplace au doigt. Appui long : menu du clic droit (selon le navigateur).
- Molette : zoom sous la souris ; Espace + glisser : déplacer la vue ; `0` : étage entier ; `/` : chercher une salle.
- Ctrl+Z / Ctrl+Maj+Z : annuler / rétablir. Ctrl+D : dupliquer. Suppr. Ctrl+S : enregistrer (description proposée).
- Réglages : l'essentiel d'abord (nom, secteur, accès, taille), le reste sous « Réglages avancés ».
- **Analyse** : après chaque modification, la carte passe `tools/validate.js` sur le serveur, sans être enregistrée.
  Le bouton affiche le nombre d'erreurs (✖, elles bloquent l'enregistrement) et d'avertissements (⚠) ; les problèmes sont
  entourés sur la carte (rouge / jaune), et un clic dans la liste y mène. « Sur la carte » masque le calque.
  `validate.js` donne les positions avec `FOXTROT_ISSUES=1` (ligne `@issues`).
- **À plusieurs** (`server/collab.mjs`, `editor/collab.js`) : tous les éditeurs travaillent sur un même brouillon, en direct
  (curseurs, sélections, pastilles avec le nom ; cliquer une pastille mène à la personne). Les changements se fusionnent
  propriété par propriété (la dernière valeur reçue l'emporte) ; Ctrl+Z n'annule que ses propres gestes. Le brouillon est
  gardé en base (table `draft`) : il survit aux départs, aux coupures et aux redéploiements. Descente par flux SSE
  (`api/collab/stream`), montée par `POST api/collab/push` ; aucune dépendance.
  Une seule instance du MapManager doit tourner (les connexions sont en mémoire).
- **Enregistrer** : crée une version avec le brouillon de tout le monde ; message obligatoire, refusé si la validation échoue.
  « ← Quitter » propose d'enregistrer, de garder le brouillon ou de tout abandonner (retour à la dernière version, pour tous). Restaurer une version demande un brouillon vide.
- **Couloirs** : glisser un segment pour le décaler
  (les segments voisins restent droits), glisser une extrémité ronde pour l'allonger, « + » au milieu d'un segment pour
  ajouter un point (puis glisser une moitié pour faire un décalage), Alt+clic sur un point pour le supprimer, Maj+clic sur
  un segment pour le retirer. Largeur, type (route, tunnel) et tracé SVG modifiables dans l'inspecteur.
  Outil Couloir : cliquer le départ puis chaque coude (angles droits automatiques, aimantation sur l'axe des couloirs
  voisins) ; commencer sur une extrémité du couloir sélectionné le prolonge. Double-clic ou Entrée : terminer, Échap : annuler.
- **Outil Salle** : clique-glisse un rectangle ; la salle est créée vierge (`NOUV-1`…), à renommer
  dans l'inspecteur (le code suit l'identifiant ; accès et hauteur suivent la catégorie). Elle doit longer un couloir.
- **Outil Porte** : choisis le type (checkpoint, portail, sas, anti-souffle, fret, porte à badge) puis clique sur un couloir,
  la porte se pose en travers ; règle son nom et son accès.
- **Portes fixées aux couloirs** : déplacer un couloir (ou un segment) emmène ses portes ; glisser une porte la fait
  coulisser dans l'axe du couloir, ou sauter sur un autre couloir, et elle se tourne toute seule. Couper ou supprimer
  un couloir ne supprime pas ses portes : l'éditeur signale celles qui n'ont plus de couloir.
- **Accès des salles** : déplacer ou redimensionner une salle étire les bouts de couloir qui arrivent sur ses murs, tant
  qu'elle reste en face d'eux. Si elle sort de leur axe, les couloirs restent à leur place et l'analyse le signale.
- **Branches reliées** : quand un couloir se décale, les branches qui s'y raccordent s'allongent ou raccourcissent pour
  rester connectées (avec leurs portes) ; un couloir qui le prolongeait tout droit reçoit un coude.
- **Couloirs indépendants** : un objet du fichier peut regrouper des morceaux qui ne se touchent pas ; l'éditeur les
  sépare, et n'écrit cette séparation que si l'un des morceaux est modifié. Maj+clic coupe un couloir en deux.
- **Caméras** : glisser une caméra pour la déplacer, la poignée jaune pour l'orienter (pas de 5°) ;
  le champ réellement pris en compte par la validation (130 studs, ±20°) est dessiné en jaune. Les checkpoints sont
  entourés en vert s'ils sont filmés, en rouge sinon (caméra sélectionnée). Outil Caméra puis un clic : la caméra est numérotée et tournée
  vers le checkpoint le plus proche.
- **🕘 Historique** : liste des versions (auteur, date, message, lignes changées, salles/portes concernées),
  « Aperçu » pour voir la carte telle qu'elle était, « Restaurer » (admin, double clic de confirmation).
- `editor/literal.js` réécrit uniquement les objets modifiés dans `data/*.js` : commentaires et mise en forme conservés.

## Vue des membres

Sans droit de modification, le serveur ne donne que `membre.html` (+ `.js`, `.css`) et `/api/plan` ; pages de travail, données brutes et versions répondent 404.
L'équipe l'ouvre avec « 👁 Vue membre » (version enregistrée, pas le brouillon).

- `tools/plan-membres.js` fabrique ce plan : liste blanche, sans conduits, caméras, couvertures, scénarios, notes ni cotes.
- `editor/textes-membres.js` : textes proposés par salle, et règle de visibilité automatique (secteur « hook » caché, accès L5 classifié).
- Dans l'éditeur, « Vue des membres » règle la clé `membres` (`oui`, `classe`, `non`) et la clé `public` (texte ; `||mot||` est caviardé par le serveur).
