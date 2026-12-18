# Fiches de construction — Site Foxtrot

Une fiche par salle : rôle, pièces intérieures, style et couleurs, dimensions et ouvertures.
Les fiches à jour (avec les salles ajoutées dans l’éditeur) se téléchargent depuis la carte : bouton « Télécharger (.md) ».
Générées par `node tools/export-briefs.js` depuis les données du plan (1 px = 1 stud).

## Niveau 0

```text
SALLE BAR-0 — Barrage Routier Avancé Ouest
Niveau 0 · Sécurité · accès L1

RÔLE
Premier poste de contrôle sur la route forestière avant Gate A.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Poste de garde traversé par la voie : guérite fermée et vitrée d’un côté de la voie, passage véhicules au centre, passage piéton séparé par un muret.
Pièces à cloisonner : 1 guérite de contrôle vitrée.

AMBIANCE
- Couleur du secteur : bleu (#60A5FA) ; murs : Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles ; éclairage : blanc froid, accents bleus
- Signalétique : code « BAR-0 » et accès « L1 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

ÉLÉMENTS À CONSTRUIRE (positions depuis le coin nord-ouest : X vers l’est, Z vers le sud, en studs)
- Chaussée traversant la zone sur toute sa longueur (110 studs), largeur 20 studs, centrée ; barrière levante ou herse à chaque extrémité
- Trottoir piéton de 4 studs séparé de la chaussée par un muret de 1.5 stud
- Guérite de contrôle : 10 × 8 studs au sol, dans un angle de la zone, le long d’un bord ; volume fermé de 10 studs de haut, vitré côté chaussée, porte côté trottoir
- Clôture ou muret périmétrique de 3 studs de haut sur les bords qui ne touchent ni couloir ni bâtiment, avec une ouverture devant chaque porte
- Mâts d’éclairage de 14 studs de haut environ tous les 40 studs le long des bords, projecteur RGB 225, 238, 255 (SpotLight vers le sol, Range 40)

FINITIONS (paramètres Roblox)
- Sol : Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98, dalle continue sur toute l’emprise
- Bâtiments : murs Material Concrete RGB 163, 157, 145, épaisseur 1 à 2 studs, bande de la couleur du secteur (#60A5FA) à 4 studs du sol, toit plat Material Concrete RGB 92, 88, 82
- Marquages au sol : Material SmoothPlastic, blanc RGB 235, 235, 230 ou jaune RGB 230, 190, 40, épaisseur 0.1 stud

À NE PAS FAIRE
- Pas de toit, de plafond ni de grand mur qui couvre ou enferme la zone : c’est une zone à ciel ouvert. Seuls les bâtiments listés ci-dessus ont leurs propres murs et leur toit.
- Aucun autre bâtiment que ceux listés ci-dessus, et pas plus grands que les tailles indiquées.
- Ne pas laisser de grande surface vide : répartir caisses, plots, barrières, panneaux et véhicules de décor entre les éléments.

DIMENSIONS (en studs)
- Emprise : 95 (est-ouest) × 110 (nord-sud), soit 10450 studs² : surface au sol à ciel ouvert, pas un bâtiment
- Position sur le plan : coin nord-ouest en (25, 525), coin sud-est en (120, 635)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Pas de plafond : seuls les petits bâtiments listés ont un toit.
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Salle traversée par le couloir : une ouverture sur chaque mur où arrive le couloir.
- Contrôle « Barrière Routière Ouest (BAR-0) » dans un mur de la salle : badge L1 (GATE)

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la dalle au sol et uniquement les éléments listés, aux tailles indiquées, sans couvrir la zone. Respecter strictement l’emprise et les dimensions.
```

```text
SALLE RAD-0 — Station Radar & Météo Nord-Ouest
Niveau 0 · Technique · accès L2

RÔLE
Antennes radar de détection aérienne / périmètre extérieur.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Salle technique : allées parallèles de 4 à 6 studs entre des emplacements de baies, faux plancher, accès par une seule porte.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : gris (#94A3B8) ; murs : Béton ou tôle gris neutre, marquages techniques, gaines et conduites apparentes le long des murs ; éclairage : néons blancs
- Signalétique : code « RAD-0 » et accès « L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 10 sur les murs nord et sud, 7 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3 studs de haut, 0.15 stud de saillie, Material Metal, RGB 80, 86, 94 (gris désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 20.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material Metal (caillebotis) ou Concrete RGB 120, 120, 118 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 240, 245, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 26, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#94A3B8), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 165 (est-ouest) × 115 (nord-sud), soit 18975 studs²
- Hauteur sous plafond : 22
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (35, 110), coin sud-est en (200, 225)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = 22
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur sud, centrée à 45 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE POST-E — Avant-Poste Routier Est
Niveau 0 · Sécurité · accès L2

RÔLE
Contrôle des convois lourds arrivant par l’autoroute Est.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Poste de garde traversé par la voie : guérite fermée et vitrée d’un côté de la voie, passage véhicules au centre, passage piéton séparé par un muret.
Pièces à cloisonner : 1 guérite de contrôle vitrée.

AMBIANCE
- Couleur du secteur : bleu (#60A5FA) ; murs : Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles ; éclairage : blanc froid, accents bleus
- Signalétique : code « POST-E » et accès « L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

ÉLÉMENTS À CONSTRUIRE (positions depuis le coin nord-ouest : X vers l’est, Z vers le sud, en studs)
- Chaussée traversant la zone sur toute sa longueur (110 studs), largeur 20 studs, centrée ; barrière levante ou herse à chaque extrémité
- Trottoir piéton de 4 studs séparé de la chaussée par un muret de 1.5 stud
- Guérite de contrôle : 10 × 8 studs au sol, dans un angle de la zone, le long d’un bord ; volume fermé de 10 studs de haut, vitré côté chaussée, porte côté trottoir
- Clôture ou muret périmétrique de 3 studs de haut sur les bords qui ne touchent ni couloir ni bâtiment, avec une ouverture devant chaque porte
- Mâts d’éclairage de 14 studs de haut environ tous les 40 studs le long des bords, projecteur RGB 225, 238, 255 (SpotLight vers le sol, Range 40)

FINITIONS (paramètres Roblox)
- Sol : Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98, dalle continue sur toute l’emprise
- Bâtiments : murs Material Concrete RGB 163, 157, 145, épaisseur 1 à 2 studs, bande de la couleur du secteur (#60A5FA) à 4 studs du sol, toit plat Material Concrete RGB 92, 88, 82
- Marquages au sol : Material SmoothPlastic, blanc RGB 235, 235, 230 ou jaune RGB 230, 190, 40, épaisseur 0.1 stud

À NE PAS FAIRE
- Pas de toit, de plafond ni de grand mur qui couvre ou enferme la zone : c’est une zone à ciel ouvert. Seuls les bâtiments listés ci-dessus ont leurs propres murs et leur toit.
- Aucun autre bâtiment que ceux listés ci-dessus, et pas plus grands que les tailles indiquées.
- Ne pas laisser de grande surface vide : répartir caisses, plots, barrières, panneaux et véhicules de décor entre les éléments.

DIMENSIONS (en studs)
- Emprise : 100 (est-ouest) × 110 (nord-sud), soit 11000 studs² : surface au sol à ciel ouvert, pas un bâtiment
- Position sur le plan : coin nord-ouest en (1835, 525), coin sud-est en (1935, 635)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Pas de plafond : seuls les petits bâtiments listés ont un toit.
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Salle traversée par le couloir : une ouverture sur chaque mur où arrive le couloir.

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la dalle au sol et uniquement les éléments listés, aux tailles indiquées, sans couvrir la zone. Respecter strictement l’emprise et les dimensions.
```

```text
SALLE GATE A — Portail A Sas Routier
Niveau 0 · Sécurité · accès L1

RÔLE
Sas double blindé contrôlant véhicules civils et bus CD.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Poste de garde traversé par la voie : guérite fermée et vitrée d’un côté de la voie, passage véhicules au centre, passage piéton séparé par un muret.
Pièces à cloisonner : 1 guérite de contrôle vitrée.

AMBIANCE
- Couleur du secteur : bleu (#60A5FA) ; murs : Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles ; éclairage : blanc froid, accents bleus
- Signalétique : code « GATE A » et accès « L1 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

ÉLÉMENTS À CONSTRUIRE (positions depuis le coin nord-ouest : X vers l’est, Z vers le sud, en studs)
- Chaussée traversant la zone sur toute sa longueur (120 studs), largeur 20 studs, centrée ; barrière levante ou herse à chaque extrémité
- Trottoir piéton de 4 studs séparé de la chaussée par un muret de 1.5 stud
- Guérite de contrôle : 10 × 8 studs au sol, dans un angle de la zone, le long d’un bord ; volume fermé de 10 studs de haut, vitré côté chaussée, porte côté trottoir
- Clôture ou muret périmétrique de 3 studs de haut sur les bords qui ne touchent ni couloir ni bâtiment, avec une ouverture devant chaque porte
- Mâts d’éclairage de 14 studs de haut environ tous les 40 studs le long des bords, projecteur RGB 225, 238, 255 (SpotLight vers le sol, Range 40)

FINITIONS (paramètres Roblox)
- Sol : Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98, dalle continue sur toute l’emprise
- Bâtiments : murs Material Concrete RGB 163, 157, 145, épaisseur 1 à 2 studs, bande de la couleur du secteur (#60A5FA) à 4 studs du sol, toit plat Material Concrete RGB 92, 88, 82
- Marquages au sol : Material SmoothPlastic, blanc RGB 235, 235, 230 ou jaune RGB 230, 190, 40, épaisseur 0.1 stud

À NE PAS FAIRE
- Pas de toit, de plafond ni de grand mur qui couvre ou enferme la zone : c’est une zone à ciel ouvert. Seuls les bâtiments listés ci-dessus ont leurs propres murs et leur toit.
- Aucun autre bâtiment que ceux listés ci-dessus, et pas plus grands que les tailles indiquées.
- Ne pas laisser de grande surface vide : répartir caisses, plots, barrières, panneaux et véhicules de décor entre les éléments.

DIMENSIONS (en studs)
- Emprise : 90 (est-ouest) × 120 (nord-sud), soit 10800 studs² : surface au sol à ciel ouvert, pas un bâtiment
- Position sur le plan : coin nord-ouest en (210, 520), coin sud-est en (300, 640)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Pas de plafond : seuls les petits bâtiments listés ont un toit.
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur est, centrée à 60 studs du coin nord : modèle « Portail grillagé (route) 20 × 12 studs » (STD), donne sur le couloir
- Porte mur nord, centrée à 45 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (STD), donne sur le couloir
- Contrôle « Portail Blindé Gate A » dans un mur de la salle : badge L1 (GATE)

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la dalle au sol et uniquement les éléments listés, aux tailles indiquées, sans couvrir la zone. Respecter strictement l’emprise et les dimensions.
```

```text
SALLE PARC — Grand Parking Personnel & Bus
Niveau 0 · Surface · accès L1

RÔLE
Véhicules de fonction, fourgons CD et zone de rassemblement.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Aire de stationnement : dalle ouverte, voies de circulation de 20 studs, aucun cloisonnement.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : bleu ciel (#7DD3FC) ; murs : Béton extérieur gris, bardage métallique, merlons de sacs de sable ou murs anti-souffle près des accès ; éclairage : projecteurs extérieurs
- Signalétique : code « PARC » et accès « L1 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

ÉLÉMENTS À CONSTRUIRE (positions depuis le coin nord-ouest : X vers l’est, Z vers le sud, en studs)
- 6 rangées de places de 10 × 20 studs tracées au sol (lignes blanches de 0.5 stud), séparées par des voies de circulation de 20 studs avec flèches peintes
- Environ 19 places par rangée ; laisser une voie de 20 studs le long de l’entrée
- Guérite du parking : 8 × 8 studs au sol, dans un angle de la zone, le long d’un bord ; un volume vitré de 9 studs de haut près de l’entrée
- Clôture ou muret périmétrique de 3 studs de haut sur les bords qui ne touchent ni couloir ni bâtiment, avec une ouverture devant chaque porte
- Mâts d’éclairage de 14 studs de haut environ tous les 40 studs le long des bords, projecteur RGB 255, 245, 230 (SpotLight vers le sol, Range 40)

FINITIONS (paramètres Roblox)
- Sol : Material Asphalt ou Concrete RGB 120, 120, 118, dalle continue sur toute l’emprise
- Bâtiments : murs Material Concrete RGB 163, 157, 145, épaisseur 1 à 2 studs, bande de la couleur du secteur (#7DD3FC) à 4 studs du sol, toit plat Material Concrete RGB 92, 88, 82
- Marquages au sol : Material SmoothPlastic, blanc RGB 235, 235, 230 ou jaune RGB 230, 190, 40, épaisseur 0.1 stud

À NE PAS FAIRE
- Pas de toit, de plafond ni de grand mur qui couvre ou enferme la zone : c’est une zone à ciel ouvert. Seuls les bâtiments listés ci-dessus ont leurs propres murs et leur toit.
- Aucun autre bâtiment que ceux listés ci-dessus, et pas plus grands que les tailles indiquées.
- Ne pas laisser de grande surface vide : répartir caisses, plots, barrières, panneaux et véhicules de décor entre les éléments.

DIMENSIONS (en studs)
- Emprise : 215 (est-ouest) × 140 (nord-sud), soit 30100 studs² : surface au sol à ciel ouvert, pas un bâtiment
- Position sur le plan : coin nord-ouest en (345, 270), coin sud-est en (560, 410)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Pas de plafond : seuls les petits bâtiments listés ont un toit.
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur sud, centrée à 165 studs du coin ouest : modèle « Portail grillagé (route) 20 × 12 studs » (STD), donne sur le couloir
- Porte mur sud, centrée à 132 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (STD), donne sur le couloir
- Porte mur ouest, centrée à 70 studs du coin nord : modèle « Porte à poignée 5 × 7.5 studs » (STD), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la dalle au sol et uniquement les éléments listés, aux tailles indiquées, sans couvrir la zone. Respecter strictement l’emprise et les dimensions.
```

```text
SALLE ACC-0 — Douane, Scanners & Accueil Surface
Niveau 0 · secteur SURF-DOUANE · Administration / Personnel · accès L1

RÔLE
Spawn initial nouveaux arrivants, portiques de sécurité et remise badges L1.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Hall d’accueil : grand volume ouvert avec un comptoir maçonné face à l’entrée et une zone d’attente ; une pièce arrière fermée pour le personnel.
Pièces à cloisonner : 1 hall + 1 pièce arrière réservée au personnel d’environ 15 × 12 studs.

AMBIANCE
- Couleur du secteur : vert sapin (#52B788) ; murs : Murs lisses beige clair ou blanc cassé, plinthes et bandeau à hauteur des yeux en vert sapin, cloisons vitrées possibles entre les bureaux ; éclairage : lumière chaude et uniforme
- Signalétique : code « ACC-0 » et accès « L1 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 7 sur les murs nord et sud, 6 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3.5 studs de haut, 0.15 stud de saillie, Material SmoothPlastic, RGB 62, 120, 84 (vert sapin désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 14.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : dalles 6 × 6 studs, Material Slate, RGB 170, 165, 155, joints 0.1 stud RGB 120, 116, 108 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 236, 210, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 20, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#52B788), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 115 (est-ouest) × 100 (nord-sud), soit 11500 studs²
- Hauteur sous plafond : 16
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (420, 530), coin sud-est en (535, 630)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = 16
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur ouest, centrée à 50 studs du coin nord : modèle « Porte à poignée 5 × 7.5 studs » (STD), donne sur le couloir
- Porte mur est, centrée à 50 studs du coin nord : modèle « Porte à poignée 5 × 7.5 studs » (STD), donne sur le couloir
- Porte mur nord, centrée à 57 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (STD), donne sur le couloir
- Porte mur sud, centrée à 57 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (STD), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE VIP-0 — Bureau Douane & Attente VIP
Niveau 0 · secteur SURF-DOUANE · Administration / Personnel · accès L2

RÔLE
Accueil des inspecteurs/O5 et salle d’attente administrative Surface.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Plateau de bureaux : un couloir intérieur dessert plusieurs bureaux fermés par des cloisons légères (environ 10 × 12 studs chacun).
Pièces à cloisonner : 8 bureaux fermés d’environ 10 × 12 studs desservis par un couloir intérieur de 6 studs.

AMBIANCE
- Couleur du secteur : vert sapin (#52B788) ; murs : Murs lisses beige clair ou blanc cassé, plinthes et bandeau à hauteur des yeux en vert sapin, cloisons vitrées possibles entre les bureaux ; éclairage : lumière chaude et uniforme
- Signalétique : code « VIP-0 » et accès « L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 9 sur les murs nord et sud, 7 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3.5 studs de haut, 0.15 stud de saillie, Material SmoothPlastic, RGB 62, 120, 84 (vert sapin désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 13.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : dalles 6 × 6 studs, Material Slate, RGB 170, 165, 155, joints 0.1 stud RGB 120, 116, 108 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 236, 210, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 19, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#52B788), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 140 (est-ouest) × 105 (nord-sud), soit 14700 studs²
- Hauteur sous plafond : 15
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (395, 685), coin sud-est en (535, 790)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = 15
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 82 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (BADGE), donne sur le couloir
- Porte mur ouest, centrée à 53 studs du coin nord : modèle « Porte à poignée 5 × 7.5 studs » (BADGE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE MIR-NO — Mirador Nord-Ouest
Niveau 0 · Sécurité · accès L2

RÔLE
Tour de guet couvrant Gate A, Parking et Station Radar.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Tour de guet : base fermée avec escalier ou échelle, plateforme d’observation en hauteur ouverte sur les quatre côtés par des baies, garde-corps.
Pièces à cloisonner : 1 base fermée + 1 plateforme haute.

AMBIANCE
- Couleur du secteur : bleu (#60A5FA) ; murs : Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles ; éclairage : blanc froid, accents bleus
- Signalétique : code « MIR-NO » et accès « L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 4 sur les murs nord et sud, 4 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Metal, RGB 44, 72, 110 (bleu désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 28.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 225, 238, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 34, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#60A5FA), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 60 (est-ouest) × 60 (nord-sud), soit 3600 studs²
- Hauteur sous plafond : 30
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (270, 90), coin sud-est en (330, 150)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = 30
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur sud, centrée à 30 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (BADGE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE ARM-0 — Armurerie & Vestiaires Surface
Niveau 0 · secteur SURF-GARNISON · Sécurité · accès L2

RÔLE
Réserve munitions et gilets pour défendre la Surface sans redescendre en −1.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Armurerie : zone de distribution derrière un comptoir grillagé près de l’entrée, réserve fermée à l’arrière (murs renforcés), une seule porte vers la réserve.
Pièces à cloisonner : 1 zone de distribution + 1 réserve fermée aux murs renforcés.

AMBIANCE
- Couleur du secteur : bleu (#60A5FA) ; murs : Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles ; éclairage : blanc froid, accents bleus
- Signalétique : code « ARM-0 » et accès « L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 9 sur les murs nord et sud, 6 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Metal, RGB 44, 72, 110 (bleu désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 13.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 225, 238, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 19, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#60A5FA), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 150 (est-ouest) × 100 (nord-sud), soit 15000 studs²
- Hauteur sous plafond : 15
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (735, 225), coin sud-est en (885, 325)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = 15
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur sud, centrée à 75 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (BADGE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE CMD-0 — Garnison & QG Défense Surface
Niveau 0 · secteur SURF-GARNISON · Sécurité · accès L2

RÔLE
Caserne Surface, briefing périmètre et écrans Portcam directement sur Noyau C.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Dortoir / vestiaires : un grand volume pour les couchages ou casiers, et un bloc sanitaires fermé dans un angle.
Pièces à cloisonner : 1 chambrée ou zone casiers + 1 bloc sanitaires (douches et toilettes) d’environ 63 × 15 studs.

AMBIANCE
- Couleur du secteur : bleu (#60A5FA) ; murs : Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles ; éclairage : blanc froid, accents bleus
- Signalétique : code « CMD-0 » et accès « L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 12 sur les murs nord et sud, 7 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Metal, RGB 44, 72, 110 (bleu désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 16.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 225, 238, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 22, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#60A5FA), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 190 (est-ouest) × 105 (nord-sud), soit 19950 studs²
- Hauteur sous plafond : 18
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (905, 205), coin sud-est en (1095, 310)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = 18
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur sud, centrée à 95 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (BADGE), donne sur le couloir
- Porte mur sud, centrée à 25 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (BADGE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE MED-0 — Infirmerie Campagne Surface
Niveau 0 · secteur SURF-GARNISON · Médical · accès MED

RÔLE
Poste médical de terrain pour soigner les défenseurs et évacués en Surface.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Salle de soins : grand volume avec des boxes séparés par des cloisons basses ; une pièce fermée pour la réserve de matériel.
Pièces à cloisonner : 8 boxes de soins d’environ 10 × 10 studs + 1 réserve fermée.

AMBIANCE
- Couleur du secteur : turquoise (#2DD4BF) ; murs : Panneaux lisses blancs lavables, bandeau turquoise, angles arrondis, cloisons vitrées entre les espaces de soin ; éclairage : blanc neutre très lumineux
- Signalétique : code « MED-0 » et accès « MED » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 9 sur les murs nord et sud, 6 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3 studs de haut, 0.15 stud de saillie, Material SmoothPlastic, RGB 30, 130, 120 (turquoise désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 13.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material SmoothPlastic, RGB 215, 225, 222, sans joint (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 245, 252, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 19, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#2DD4BF), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 150 (est-ouest) × 100 (nord-sud), soit 15000 studs²
- Hauteur sous plafond : 15
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1115, 225), coin sud-est en (1265, 325)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = 15
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur sud, centrée à 75 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (MED), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE MIR-NE — Mirador Nord-Est
Niveau 0 · Sécurité · accès L2

RÔLE
Tour de guet surveillant Gate B, le dépôt et la forêt Nord-Est.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Tour de guet : base fermée avec escalier ou échelle, plateforme d’observation en hauteur ouverte sur les quatre côtés par des baies, garde-corps.
Pièces à cloisonner : 1 base fermée + 1 plateforme haute.

AMBIANCE
- Couleur du secteur : bleu (#60A5FA) ; murs : Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles ; éclairage : blanc froid, accents bleus
- Signalétique : code « MIR-NE » et accès « L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 4 sur les murs nord et sud, 4 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Metal, RGB 44, 72, 110 (bleu désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 28.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 225, 238, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 34, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#60A5FA), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 60 (est-ouest) × 60 (nord-sud), soit 3600 studs²
- Hauteur sous plafond : 30
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1630, 90), coin sud-est en (1690, 150)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = 30
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur sud, centrée à 50 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (BADGE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE DEP-0 — Dépôt Conteneurs & Munitions Surface
Niveau 0 · secteur SURF-LOG · Logistique · accès LOG

RÔLE
Zone de stockage extérieur et conteneurs avant descente par Noyau B.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Entrepôt : grand volume libre sans poteau au centre, quai de chargement surélevé (1 à 2 studs) côté accès véhicules, petite pièce de bureau dans un angle.
Pièces à cloisonner : 1 grand volume de stockage + 1 bureau de quai d’environ 12 × 10 studs.

AMBIANCE
- Couleur du secteur : vert olive (#A3E635) ; murs : Bardage métallique ondulé ou béton, bandes de signalisation vert olive, poteaux protégés en jaune/noir ; éclairage : projecteurs industriels
- Signalétique : code « DEP-0 » et accès « LOG » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 11 sur les murs nord et sud, 8 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Concrete, RGB 90, 110, 40 (vert olive désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 16.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : béton industriel, Material Concrete, RGB 150, 150, 145, allées peintes en jaune de 1 stud (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 248, 235, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 22, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#A3E635), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 170 (est-ouest) × 130 (nord-sud), soit 22100 studs²
- Hauteur sous plafond : 18
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1410, 170), coin sud-est en (1580, 300)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = 18
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur ouest, centrée à 65 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir
- Porte mur est, centrée à 65 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir
- Porte mur sud, centrée à 82 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE GAR-0 — Hangar Blindés & Quai Fret
Niveau 0 · secteur SURF-LOG · Logistique · accès L2

RÔLE
En retrait au Nord de la chaussée Gate B pour décharger les camions vers Noyau B sans bloquer les convois.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Entrepôt : grand volume libre sans poteau au centre, quai de chargement surélevé (1 à 2 studs) côté accès véhicules, petite pièce de bureau dans un angle.
Pièces à cloisonner : 1 grand volume de stockage + 1 bureau de quai d’environ 12 × 10 studs.

AMBIANCE
- Couleur du secteur : vert olive (#A3E635) ; murs : Bardage métallique ondulé ou béton, bandes de signalisation vert olive, poteaux protégés en jaune/noir ; éclairage : projecteurs industriels
- Signalétique : code « GAR-0 » et accès « L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 10 sur les murs nord et sud, 7 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Concrete, RGB 90, 110, 40 (vert olive désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 20.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : béton industriel, Material Concrete, RGB 150, 150, 145, allées peintes en jaune de 1 stud (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 248, 235, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 26, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#A3E635), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 165 (est-ouest) × 115 (nord-sud), soit 18975 studs²
- Hauteur sous plafond : 22
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1410, 350), coin sud-est en (1575, 465)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = 22
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 82 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir
- Porte mur sud, centrée à 82 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE CONV-0 — Aire Convois & Stationnement Blindés
Niveau 0 · Surface · accès L2

RÔLE
Zone de stationnement des convois MTF et camions arrivés par Gate B au cœur de la Cour Tactique.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Aire de stationnement : dalle ouverte, voies de circulation de 20 studs, aucun cloisonnement.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : bleu ciel (#7DD3FC) ; murs : Béton extérieur gris, bardage métallique, merlons de sacs de sable ou murs anti-souffle près des accès ; éclairage : projecteurs extérieurs
- Signalétique : code « CONV-0 » et accès « L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

ÉLÉMENTS À CONSTRUIRE (positions depuis le coin nord-ouest : X vers l’est, Z vers le sud, en studs)
- 2 rangées de places de 10 × 20 studs tracées au sol (lignes blanches de 0.5 stud), séparées par des voies de circulation de 20 studs avec flèches peintes
- Environ 17 places par rangée ; laisser une voie de 20 studs le long de l’entrée
- Guérite du parking : 8 × 8 studs au sol, dans un angle de la zone, le long d’un bord ; un volume vitré de 9 studs de haut près de l’entrée
- Clôture ou muret périmétrique de 3 studs de haut sur les bords qui ne touchent ni couloir ni bâtiment, avec une ouverture devant chaque porte
- Mâts d’éclairage de 14 studs de haut environ tous les 40 studs le long des bords, projecteur RGB 255, 245, 230 (SpotLight vers le sol, Range 40)

FINITIONS (paramètres Roblox)
- Sol : Material Asphalt ou Concrete RGB 120, 120, 118, dalle continue sur toute l’emprise
- Bâtiments : murs Material Concrete RGB 163, 157, 145, épaisseur 1 à 2 studs, bande de la couleur du secteur (#7DD3FC) à 4 studs du sol, toit plat Material Concrete RGB 92, 88, 82
- Marquages au sol : Material SmoothPlastic, blanc RGB 235, 235, 230 ou jaune RGB 230, 190, 40, épaisseur 0.1 stud

À NE PAS FAIRE
- Pas de toit, de plafond ni de grand mur qui couvre ou enferme la zone : c’est une zone à ciel ouvert. Seuls les bâtiments listés ci-dessus ont leurs propres murs et leur toit.
- Aucun autre bâtiment que ceux listés ci-dessus, et pas plus grands que les tailles indiquées.
- Ne pas laisser de grande surface vide : répartir caisses, plots, barrières, panneaux et véhicules de décor entre les éléments.

DIMENSIONS (en studs)
- Emprise : 195 (est-ouest) × 70 (nord-sud), soit 13650 studs² : surface au sol à ciel ouvert, pas un bâtiment
- Position sur le plan : coin nord-ouest en (1045, 675), coin sud-est en (1240, 745)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Pas de plafond : seuls les petits bâtiments listés ont un toit.
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 97 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (BADGE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la dalle au sol et uniquement les éléments listés, aux tailles indiquées, sans couvrir la zone. Respecter strictement l’emprise et les dimensions.
```

```text
SALLE GATE B — Portail B Blindé Est
Niveau 0 · Sécurité · accès L3

RÔLE
Porte blindée lourde pour convois logistiques et renforts MTF.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Poste de garde traversé par la voie : guérite fermée et vitrée d’un côté de la voie, passage véhicules au centre, passage piéton séparé par un muret.
Pièces à cloisonner : 1 guérite de contrôle vitrée.

AMBIANCE
- Couleur du secteur : bleu (#60A5FA) ; murs : Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles ; éclairage : blanc froid, accents bleus
- Signalétique : code « GATE B » et accès « L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

ÉLÉMENTS À CONSTRUIRE (positions depuis le coin nord-ouest : X vers l’est, Z vers le sud, en studs)
- Chaussée traversant la zone sur toute sa longueur (120 studs), largeur 20 studs, centrée ; barrière levante ou herse à chaque extrémité
- Trottoir piéton de 4 studs séparé de la chaussée par un muret de 1.5 stud
- Guérite de contrôle : 10 × 8 studs au sol, dans un angle de la zone, le long d’un bord ; volume fermé de 10 studs de haut, vitré côté chaussée, porte côté trottoir
- Clôture ou muret périmétrique de 3 studs de haut sur les bords qui ne touchent ni couloir ni bâtiment, avec une ouverture devant chaque porte
- Mâts d’éclairage de 14 studs de haut environ tous les 40 studs le long des bords, projecteur RGB 225, 238, 255 (SpotLight vers le sol, Range 40)

FINITIONS (paramètres Roblox)
- Sol : Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98, dalle continue sur toute l’emprise
- Bâtiments : murs Material Concrete RGB 163, 157, 145, épaisseur 1 à 2 studs, bande de la couleur du secteur (#60A5FA) à 4 studs du sol, toit plat Material Concrete RGB 92, 88, 82
- Marquages au sol : Material SmoothPlastic, blanc RGB 235, 235, 230 ou jaune RGB 230, 190, 40, épaisseur 0.1 stud

À NE PAS FAIRE
- Pas de toit, de plafond ni de grand mur qui couvre ou enferme la zone : c’est une zone à ciel ouvert. Seuls les bâtiments listés ci-dessus ont leurs propres murs et leur toit.
- Aucun autre bâtiment que ceux listés ci-dessus, et pas plus grands que les tailles indiquées.
- Ne pas laisser de grande surface vide : répartir caisses, plots, barrières, panneaux et véhicules de décor entre les éléments.

DIMENSIONS (en studs)
- Emprise : 95 (est-ouest) × 120 (nord-sud), soit 11400 studs² : surface au sol à ciel ouvert, pas un bâtiment
- Position sur le plan : coin nord-ouest en (1665, 520), coin sud-est en (1760, 640)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Pas de plafond : seuls les petits bâtiments listés ont un toit.
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 15 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (SECURE), donne sur le couloir
- Porte mur sud, centrée à 15 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (SECURE), donne sur le couloir
- Contrôle « Portail Lourd Gate B » dans un mur de la salle : badge L1 (GATE)

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la dalle au sol et uniquement les éléments listés, aux tailles indiquées, sans couvrir la zone. Respecter strictement l’emprise et les dimensions.
```

```text
SALLE HELI — Héliport Double & Tour de Contrôle
Niveau 0 · Surface · accès L2

RÔLE
2 pistes hélico + hangar d’extraction VIP/MTF en cas d’alerte Code Noir.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Héliport : dalle surélevée avec plateforme circulaire de 40 studs minimum dégagée, petit abri fermé en bordure.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : bleu ciel (#7DD3FC) ; murs : Béton extérieur gris, bardage métallique, merlons de sacs de sable ou murs anti-souffle près des accès ; éclairage : projecteurs extérieurs
- Signalétique : code « HELI » et accès « L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

ÉLÉMENTS À CONSTRUIRE (positions depuis le coin nord-ouest : X vers l’est, Z vers le sud, en studs)
- Plateforme d’atterrissage 01 : disque de 40 studs de diamètre, surélevé de 1 stud, centré en (88.5, 104.5) ; cercle blanc de 1 stud à 2 studs du bord, grand « H » peint au centre, numéro « 01 » ; 4 projecteurs au sol autour, rampe d’accès de 6 studs
- Plateforme d’atterrissage 02 : disque de 40 studs de diamètre, surélevé de 1 stud, centré en (176.5, 104.5) ; cercle blanc de 1 stud à 2 studs du bord, grand « H » peint au centre, numéro « 02 » ; 4 projecteurs au sol autour, rampe d’accès de 6 studs
- Tour de contrôle : 16 × 16 studs au sol, dans un angle de la zone, le long d’un bord ; rez-de-chaussée fermé de 10 studs de haut (porte + escalier intérieur), cabine vitrée à l’étage de Y = 10 à Y = 18 avec baies sur les 4 côtés tournées vers les pistes, toit plat débordant de 1 stud
- Hangar d’extraction : 40 × 30 studs au sol, dans l’angle opposé ; un seul volume de 14 studs de haut, grande porte coulissante de 20 × 12 studs côté pistes
- Clôture ou muret périmétrique de 3 studs de haut sur les bords qui ne touchent ni couloir ni bâtiment, avec une ouverture devant chaque porte
- Mâts d’éclairage de 14 studs de haut environ tous les 40 studs le long des bords, projecteur RGB 255, 245, 230 (SpotLight vers le sol, Range 40)

FINITIONS (paramètres Roblox)
- Sol : Material Asphalt ou Concrete RGB 120, 120, 118, dalle continue sur toute l’emprise
- Bâtiments : murs Material Concrete RGB 163, 157, 145, épaisseur 1 à 2 studs, bande de la couleur du secteur (#7DD3FC) à 4 studs du sol, toit plat Material Concrete RGB 92, 88, 82
- Marquages au sol : Material SmoothPlastic, blanc RGB 235, 235, 230 ou jaune RGB 230, 190, 40, épaisseur 0.1 stud

À NE PAS FAIRE
- Pas de toit, de plafond ni de grand mur qui couvre ou enferme la zone : c’est une zone à ciel ouvert. Seuls les bâtiments listés ci-dessus ont leurs propres murs et leur toit.
- Aucun autre bâtiment que ceux listés ci-dessus, et pas plus grands que les tailles indiquées.
- Ne pas laisser de grande surface vide : répartir caisses, plots, barrières, panneaux et véhicules de décor entre les éléments.

DIMENSIONS (en studs)
- Emprise : 265 (est-ouest) × 190 (nord-sud), soit 50350 studs² : surface au sol à ciel ouvert, pas un bâtiment
- Position sur le plan : coin nord-ouest en (1380, 745), coin sud-est en (1645, 935)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Pas de plafond : seuls les petits bâtiments listés ont un toit.
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 130 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (BADGE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la dalle au sol et uniquement les éléments listés, aux tailles indiquées, sans couvrir la zone. Respecter strictement l’emprise et les dimensions.
```

```text
SALLE MIR-SO — Mirador Sud-Ouest
Niveau 0 · Sécurité · accès L2

RÔLE
Surveille la station de pompage et les bois Sud-Ouest.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Tour de guet : base fermée avec escalier ou échelle, plateforme d’observation en hauteur ouverte sur les quatre côtés par des baies, garde-corps.
Pièces à cloisonner : 1 base fermée + 1 plateforme haute.

AMBIANCE
- Couleur du secteur : bleu (#60A5FA) ; murs : Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles ; éclairage : blanc froid, accents bleus
- Signalétique : code « MIR-SO » et accès « L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 4 sur les murs nord et sud, 4 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Metal, RGB 44, 72, 110 (bleu désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 28.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 225, 238, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 34, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#60A5FA), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 60 (est-ouest) × 60 (nord-sud), soit 3600 studs²
- Hauteur sous plafond : 30
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (270, 1045), coin sud-est en (330, 1105)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = 30
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 30 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (BADGE), donne sur le couloir
- Porte mur est, centrée à 30 studs du coin nord : modèle « Porte à poignée 5 × 7.5 studs » (BADGE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE DRAIN — Station Pompage & Collecteur Égouts
Niveau 0 · Technique · accès L2

RÔLE
Station de pompage reliée aux égouts du −3 : sert d’objectif technique en Surface et de future sortie/entrée secrète pour les Classe-D et IC.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Local technique : grand volume avec passages techniques le long des murs, plafond haut pour les conduites, caillebotis en mezzanine possible.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : gris (#94A3B8) ; murs : Béton ou tôle gris neutre, marquages techniques, gaines et conduites apparentes le long des murs ; éclairage : néons blancs
- Signalétique : code « DRAIN » et accès « L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 11 sur les murs nord et sud, 7 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3 studs de haut, 0.15 stud de saillie, Material Metal, RGB 80, 86, 94 (gris désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 13.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material Metal (caillebotis) ou Concrete RGB 120, 120, 118 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 240, 245, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 19, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#94A3B8), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 175 (est-ouest) × 115 (nord-sud), soit 20125 studs²
- Hauteur sous plafond : 15
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (500, 880), coin sud-est en (675, 995)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = 15
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur sud, centrée à 87 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE EVAC — Grand Bunker d’Évacuation
Niveau 0 · Administration / Personnel · accès L1

RÔLE
Bunker de repli relié au Noyau D : sert à mettre à l’abri les 50 joueurs non-combattants lors d’une alerte Ogive ou brèche totale.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Bunker : grand volume aux murs épais (4 studs), plafond bas renforcé, une seule entrée en chicane, bloc sanitaires fermé.
Pièces à cloisonner : 1 grand abri + 1 bloc sanitaires + 1 réserve.

AMBIANCE
- Couleur du secteur : vert sapin (#52B788) ; murs : Murs lisses beige clair ou blanc cassé, plinthes et bandeau à hauteur des yeux en vert sapin, cloisons vitrées possibles entre les bureaux ; éclairage : lumière chaude et uniforme
- Signalétique : code « EVAC » et accès « L1 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 13 sur les murs nord et sud, 7 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3.5 studs de haut, 0.15 stud de saillie, Material SmoothPlastic, RGB 62, 120, 84 (vert sapin désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 16.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : dalles 6 × 6 studs, Material Slate, RGB 170, 165, 155, joints 0.1 stud RGB 120, 116, 108 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 236, 210, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 22, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#52B788), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 210 (est-ouest) × 110 (nord-sud), soit 23100 studs²
- Hauteur sous plafond : 18
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (895, 885), coin sud-est en (1105, 995)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = 18
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 105 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (STD), donne sur le couloir
- Contrôle « Porte Anti-Souffle Bunker Évacuation » dans un mur de la salle : badge L1 (BLAST), modèle « Airlock (petit) 20.4 × 10.8 studs »

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE HT-0 — Transformateurs & Générateur Surface
Niveau 0 · Technique · accès L3

RÔLE
Alimentation projecteurs, miradors et portails automatiques Surface.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Salle technique : allées parallèles de 4 à 6 studs entre des emplacements de baies, faux plancher, accès par une seule porte.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : gris (#94A3B8) ; murs : Béton ou tôle gris neutre, marquages techniques, gaines et conduites apparentes le long des murs ; éclairage : néons blancs
- Signalétique : code « HT-0 » et accès « L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 9 sur les murs nord et sud, 7 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3 studs de haut, 0.15 stud de saillie, Material Metal, RGB 80, 86, 94 (gris désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 14.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material Metal (caillebotis) ou Concrete RGB 120, 120, 118 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 240, 245, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 20, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#94A3B8), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 145 (est-ouest) × 115 (nord-sud), soit 16675 studs²
- Hauteur sous plafond : 16
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1145, 880), coin sud-est en (1290, 995)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = 16
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur sud, centrée à 72 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE MIR-SE — Mirador Sud-Est
Niveau 0 · Sécurité · accès L2

RÔLE
Surveille l’Héliport et la lisière Sud-Est.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Tour de guet : base fermée avec escalier ou échelle, plateforme d’observation en hauteur ouverte sur les quatre côtés par des baies, garde-corps.
Pièces à cloisonner : 1 base fermée + 1 plateforme haute.

AMBIANCE
- Couleur du secteur : bleu (#60A5FA) ; murs : Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles ; éclairage : blanc froid, accents bleus
- Signalétique : code « MIR-SE » et accès « L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 4 sur les murs nord et sud, 4 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Metal, RGB 44, 72, 110 (bleu désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 28.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 225, 238, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 34, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#60A5FA), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 60 (est-ouest) × 60 (nord-sud), soit 3600 studs²
- Hauteur sous plafond : 30
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1630, 1045), coin sud-est en (1690, 1105)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = 30
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 50 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (BADGE), donne sur le couloir
- Porte mur ouest, centrée à 30 studs du coin nord : modèle « Porte à poignée 5 × 7.5 studs » (BADGE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE EXT-IC — [Futur IC] Forêt & Avant-Poste
Niveau 0 · Extension future · accès FUTUR

RÔLE
Emplacement réservé Insurrection du Chaos (base camouflée Sud-Ouest).

CE QU’ON Y TROUVE (organisation, sans mobilier)
Volume libre sans cloisonnement intérieur.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : violet (#C084FC) ; murs : Emplacement réservé : murs bruts sans finition ; éclairage : à définir
- Signalétique : code « EXT-IC » et accès « FUTUR » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 12 sur les murs nord et sud, 9 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Pas de soubassement ni de filet : le mur descend jusqu’à la plinthe
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 13.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material Concrete brut (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 255, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 19, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#C084FC), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 185 (est-ouest) × 145 (nord-sud), soit 26825 studs²
- Hauteur sous plafond : 15
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (25, 850), coin sud-est en (210, 995)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = 15
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Aucune porte calculée (emplacement réservé).

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE EXT-MS — [Futur Main Serpent] Zone Boisée / Faille
Niveau 0 · Extension future · accès FUTUR

RÔLE
Emplacement réservé Main du Serpent hors périmètre Nord-Est.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Volume libre sans cloisonnement intérieur.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : violet (#C084FC) ; murs : Emplacement réservé : murs bruts sans finition ; éclairage : à définir
- Signalétique : code « EXT-MS » et accès « FUTUR » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 11 sur les murs nord et sud, 8 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Pas de soubassement ni de filet : le mur descend jusqu’à la plinthe
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 13.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material Concrete brut (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 255, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 19, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#C084FC), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 180 (est-ouest) × 135 (nord-sud), soit 24300 studs²
- Hauteur sous plafond : 15
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1755, 65), coin sud-est en (1935, 200)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = 15
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Aucune porte calculée (emplacement réservé).

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

## Niveau -1

```text
SALLE ADM-DIR — Aile Direction & Bureau Visite O5
Niveau -1 · secteur ADM · Administration / Personnel · accès L4-L5

RÔLE
Coin Nord-Ouest ultra-sécurisé : Bureau du Directeur de Site, bureau d’accueil O5 en visite et terminal Lockdown.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Plateau de bureaux : un couloir intérieur dessert plusieurs bureaux fermés par des cloisons légères (environ 10 × 12 studs chacun).
Pièces à cloisonner : 8 bureaux fermés d’environ 10 × 12 studs desservis par un couloir intérieur de 6 studs.

AMBIANCE
- Couleur du secteur : vert sapin (#52B788) ; murs : Murs lisses beige clair ou blanc cassé, plinthes et bandeau à hauteur des yeux en vert sapin, cloisons vitrées possibles entre les bureaux ; éclairage : lumière chaude et uniforme
- Signalétique : code « ADM-DIR » et accès « L4-L5 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 13 sur les murs nord et sud, 7 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3.5 studs de haut, 0.15 stud de saillie, Material SmoothPlastic, RGB 62, 120, 84 (vert sapin désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 14.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : dalles 6 × 6 studs, Material Slate, RGB 170, 165, 155, joints 0.1 stud RGB 120, 116, 108 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 236, 210, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 20, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#52B788), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 215 (est-ouest) × 115 (nord-sud), soit 24725 studs²
- Hauteur sous plafond : 16
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (45, 45), coin sud-est en (260, 160)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -8
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 6 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur sud, centrée à 200 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (SECURE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE ADM-VIP — Salle Conseil & Conférences
Niveau -1 · secteur ADM · Administration / Personnel · accès L4

RÔLE
Réunions haut commandement, réceptions officielles VIP.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Grande salle d’un seul volume, plafond plus haut, avec éventuellement une petite pièce annexe fermée (archives / bureau) dans un angle.
Pièces à cloisonner : 1 salle principale + 1 petite pièce annexe (archives ou bureau) d’environ 12 × 12 studs.

AMBIANCE
- Couleur du secteur : vert sapin (#52B788) ; murs : Murs lisses beige clair ou blanc cassé, plinthes et bandeau à hauteur des yeux en vert sapin, cloisons vitrées possibles entre les bureaux ; éclairage : lumière chaude et uniforme
- Signalétique : code « ADM-VIP » et accès « L4 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 10 sur les murs nord et sud, 6 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3.5 studs de haut, 0.15 stud de saillie, Material SmoothPlastic, RGB 62, 120, 84 (vert sapin désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 13.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : dalles 6 × 6 studs, Material Slate, RGB 170, 165, 155, joints 0.1 stud RGB 120, 116, 108 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 236, 210, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 19, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#52B788), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 155 (est-ouest) × 100 (nord-sud), soit 15500 studs²
- Hauteur sous plafond : 15
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (45, 205), coin sud-est en (200, 305)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -9
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 7 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur est, centrée à 50 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (SECURE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE ADM-ETH — Comité d’Éthique & Tribunal
Niveau -1 · secteur ADM · Administration / Personnel · accès L3

RÔLE
Tribunal du Comité d’Éthique : sert au RP judiciaire/administratif (juger abus de Classe-D, erreurs de protocole, auditions).

CE QU’ON Y TROUVE (organisation, sans mobilier)
Grande salle d’un seul volume, plafond plus haut, avec éventuellement une petite pièce annexe fermée (archives / bureau) dans un angle.
Pièces à cloisonner : 1 salle principale + 1 petite pièce annexe (archives ou bureau) d’environ 12 × 12 studs.

AMBIANCE
- Couleur du secteur : vert sapin (#52B788) ; murs : Murs lisses beige clair ou blanc cassé, plinthes et bandeau à hauteur des yeux en vert sapin, cloisons vitrées possibles entre les bureaux ; éclairage : lumière chaude et uniforme
- Signalétique : code « ADM-ETH » et accès « L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 10 sur les murs nord et sud, 7 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3.5 studs de haut, 0.15 stud de saillie, Material SmoothPlastic, RGB 62, 120, 84 (vert sapin désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 13.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : dalles 6 × 6 studs, Material Slate, RGB 170, 165, 155, joints 0.1 stud RGB 120, 116, 108 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 236, 210, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 19, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#52B788), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 155 (est-ouest) × 115 (nord-sud), soit 17825 studs²
- Hauteur sous plafond : 15
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (315, 45), coin sud-est en (470, 160)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -9
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 7 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur sud, centrée à 77 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (SECURE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE ADM-INT — Salles d’Interrogatoires
Niveau -1 · secteur ADM · Administration / Personnel · accès L3

RÔLE
Salles d’interrogatoires avec vitre sans tain : sert à questionner suspects, espions présumés ou Classe-D après émeute.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Deux pièces d’interrogatoire fermées (environ 12 × 12 studs) avec, entre elles, une salle d’observation commune reliée à chacune par une vitre sans tain.
Pièces à cloisonner : 2 salles d’interrogatoire d’environ 12 × 12 studs + 1 salle d’observation commune.

AMBIANCE
- Couleur du secteur : vert sapin (#52B788) ; murs : Murs lisses beige clair ou blanc cassé, plinthes et bandeau à hauteur des yeux en vert sapin, cloisons vitrées possibles entre les bureaux ; éclairage : lumière chaude et uniforme
- Signalétique : code « ADM-INT » et accès « L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 10 sur les murs nord et sud, 6 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3.5 studs de haut, 0.15 stud de saillie, Material SmoothPlastic, RGB 62, 120, 84 (vert sapin désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 12.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : dalles 6 × 6 studs, Material Slate, RGB 170, 165, 155, joints 0.1 stud RGB 120, 116, 108 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 236, 210, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 18, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#52B788), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 155 (est-ouest) × 100 (nord-sud), soit 15500 studs²
- Hauteur sous plafond : 14
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (315, 205), coin sud-est en (470, 305)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -10
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 8 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 77 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (SECURE), donne sur le couloir
- Porte mur ouest, centrée à 50 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (SECURE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE ADM-RH — Bureaux Admin & Accréditations
Niveau -1 · secteur ADM · Administration / Personnel · accès L2

RÔLE
Gestion des grades, badges L1–L4 et dossiers du personnel.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Plateau de bureaux : un couloir intérieur dessert plusieurs bureaux fermés par des cloisons légères (environ 10 × 12 studs chacun).
Pièces à cloisonner : 8 bureaux fermés d’environ 10 × 12 studs desservis par un couloir intérieur de 6 studs.

AMBIANCE
- Couleur du secteur : vert sapin (#52B788) ; murs : Murs lisses beige clair ou blanc cassé, plinthes et bandeau à hauteur des yeux en vert sapin, cloisons vitrées possibles entre les bureaux ; éclairage : lumière chaude et uniforme
- Signalétique : code « ADM-RH » et accès « L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 10 sur les murs nord et sud, 7 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3.5 studs de haut, 0.15 stud de saillie, Material SmoothPlastic, RGB 62, 120, 84 (vert sapin désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 12.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : dalles 6 × 6 studs, Material Slate, RGB 170, 165, 155, joints 0.1 stud RGB 120, 116, 108 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 236, 210, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 18, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#52B788), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 165 (est-ouest) × 105 (nord-sud), soit 17325 studs²
- Hauteur sous plafond : 14
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (45, 345), coin sud-est en (210, 450)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -10
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 8 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur est, centrée à 52 studs du coin nord : modèle « Porte à poignée 5 × 7.5 studs » (BADGE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE ADM-BRF — Briefing & Salle de Crise
Niveau -1 · secteur ADM · Administration / Personnel · accès L3

RÔLE
Table tactique centrale et monitoring des alertes du site.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Grande salle d’un seul volume, plafond plus haut, avec éventuellement une petite pièce annexe fermée (archives / bureau) dans un angle.
Pièces à cloisonner : 1 salle principale + 1 petite pièce annexe (archives ou bureau) d’environ 12 × 12 studs.

AMBIANCE
- Couleur du secteur : vert sapin (#52B788) ; murs : Murs lisses beige clair ou blanc cassé, plinthes et bandeau à hauteur des yeux en vert sapin, cloisons vitrées possibles entre les bureaux ; éclairage : lumière chaude et uniforme
- Signalétique : code « ADM-BRF » et accès « L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 10 sur les murs nord et sud, 6 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3.5 studs de haut, 0.15 stud de saillie, Material SmoothPlastic, RGB 62, 120, 84 (vert sapin désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 13.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : dalles 6 × 6 studs, Material Slate, RGB 170, 165, 155, joints 0.1 stud RGB 120, 116, 108 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 236, 210, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 19, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#52B788), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 165 (est-ouest) × 100 (nord-sud), soit 16500 studs²
- Hauteur sous plafond : 15
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (45, 470), coin sud-est en (210, 570)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -9
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 7 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur est, centrée à 50 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (SECURE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE ADM-ARC — Archives & Coffre L3
Niveau -1 · secteur ADM · Administration / Personnel · accès L3

RÔLE
Archives papier et données classifiées du Site Foxtrot.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Salle technique : allées parallèles de 4 à 6 studs entre des emplacements de baies, faux plancher, accès par une seule porte.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : vert sapin (#52B788) ; murs : Murs lisses beige clair ou blanc cassé, plinthes et bandeau à hauteur des yeux en vert sapin, cloisons vitrées possibles entre les bureaux ; éclairage : lumière chaude et uniforme
- Signalétique : code « ADM-ARC » et accès « L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 10 sur les murs nord et sud, 5 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3.5 studs de haut, 0.15 stud de saillie, Material SmoothPlastic, RGB 62, 120, 84 (vert sapin désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 12.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : dalles 6 × 6 studs, Material Slate, RGB 170, 165, 155, joints 0.1 stud RGB 120, 116, 108 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 236, 210, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 18, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#52B788), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 165 (est-ouest) × 80 (nord-sud), soit 13200 studs²
- Hauteur sous plafond : 14
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (45, 585), coin sud-est en (210, 665)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -10
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 8 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur est, centrée à 40 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (SECURE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE DORM-1 — Dortoirs & Quartiers Staff
Niveau -1 · secteur ADM · Administration / Personnel · accès L1

RÔLE
Lits, casiers et salle de repos pour le RP quotidien à 50 joueurs.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Dortoir / vestiaires : un grand volume pour les couchages ou casiers, et un bloc sanitaires fermé dans un angle.
Pièces à cloisonner : 1 chambrée ou zone casiers + 1 bloc sanitaires (douches et toilettes) d’environ 55 × 15 studs.

AMBIANCE
- Couleur du secteur : vert sapin (#52B788) ; murs : Murs lisses beige clair ou blanc cassé, plinthes et bandeau à hauteur des yeux en vert sapin, cloisons vitrées possibles entre les bureaux ; éclairage : lumière chaude et uniforme
- Signalétique : code « DORM-1 » et accès « L1 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 10 sur les murs nord et sud, 6 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3.5 studs de haut, 0.15 stud de saillie, Material SmoothPlastic, RGB 62, 120, 84 (vert sapin désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 12.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : dalles 6 × 6 studs, Material Slate, RGB 170, 165, 155, joints 0.1 stud RGB 120, 116, 108 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 236, 210, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 18, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#52B788), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 165 (est-ouest) × 100 (nord-sud), soit 16500 studs²
- Hauteur sous plafond : 14
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (280, 345), coin sud-est en (445, 445)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -10
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 8 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur ouest, centrée à 52 studs du coin nord : modèle « Porte à poignée 5 × 7.5 studs » (STD), donne sur le couloir
- Porte mur sud, centrée à 82 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (STD), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE ACC-1 — Grand Hall Accueil & Contrôle Alpha
Niveau -1 · secteur ADM · Administration / Personnel · accès L1

RÔLE
Vaste hall d’arrivée depuis Noyau A pour fluidifier 50 joueurs sans bouchon.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Hall d’accueil : grand volume ouvert avec un comptoir maçonné face à l’entrée et une zone d’attente ; une pièce arrière fermée pour le personnel.
Pièces à cloisonner : 1 hall + 1 pièce arrière réservée au personnel d’environ 15 × 12 studs.

AMBIANCE
- Couleur du secteur : vert sapin (#52B788) ; murs : Murs lisses beige clair ou blanc cassé, plinthes et bandeau à hauteur des yeux en vert sapin, cloisons vitrées possibles entre les bureaux ; éclairage : lumière chaude et uniforme
- Signalétique : code « ACC-1 » et accès « L1 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 13 sur les murs nord et sud, 7 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3.5 studs de haut, 0.15 stud de saillie, Material SmoothPlastic, RGB 62, 120, 84 (vert sapin désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 16.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : dalles 6 × 6 studs, Material Slate, RGB 170, 165, 155, joints 0.1 stud RGB 120, 116, 108 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 236, 210, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 22, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#52B788), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 200 (est-ouest) × 105 (nord-sud), soit 21000 studs²
- Hauteur sous plafond : 18
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (280, 470), coin sud-est en (480, 575)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -6
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 4 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur est, centrée à 50 studs du coin nord : modèle « Porte à poignée 5 × 7.5 studs » (STD), donne sur le couloir
- Porte mur nord, centrée à 82 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (STD), donne sur le couloir
- Porte mur ouest, centrée à 50 studs du coin nord : modèle « Porte à poignée 5 × 7.5 studs » (STD), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE ING-1 — Grand Atelier Ingénierie
Niveau -1 · secteur ING · Logistique · accès ING

RÔLE
Établis, pièces blindées, kits de réparation Portcam et portes.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Entrepôt : grand volume libre sans poteau au centre, quai de chargement surélevé (1 à 2 studs) côté accès véhicules, petite pièce de bureau dans un angle.
Pièces à cloisonner : 1 grand volume de stockage + 1 bureau de quai d’environ 12 × 10 studs.

AMBIANCE
- Couleur du secteur : vert olive (#A3E635) ; murs : Bardage métallique ondulé ou béton, bandes de signalisation vert olive, poteaux protégés en jaune/noir ; éclairage : projecteurs industriels
- Signalétique : code « ING-1 » et accès « ING » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 13 sur les murs nord et sud, 8 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Concrete, RGB 90, 110, 40 (vert olive désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 14.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : béton industriel, Material Concrete, RGB 150, 150, 145, allées peintes en jaune de 1 stud (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 248, 235, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 20, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#A3E635), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 210 (est-ouest) × 135 (nord-sud), soit 28350 studs²
- Hauteur sous plafond : 16
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (45, 710), coin sud-est en (255, 845)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -8
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 6 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur est, centrée à 67 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir
- Porte mur sud, centrée à 105 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE ING-HVAC — Sous-Station Élec & Contrôle HVAC
Niveau -1 · secteur ING · Technique · accès ING-L3

RÔLE
Contrôle central de toute la ventilation : sert aux Ingénieurs à verrouiller/déverrouiller ou gazéifier les conduits (vents) pour couper la route aux fuyards et infiltrés.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Salle technique : allées parallèles de 4 à 6 studs entre des emplacements de baies, faux plancher, accès par une seule porte.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : gris (#94A3B8) ; murs : Béton ou tôle gris neutre, marquages techniques, gaines et conduites apparentes le long des murs ; éclairage : néons blancs
- Signalétique : code « ING-HVAC » et accès « ING-L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 13 sur les murs nord et sud, 8 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3 studs de haut, 0.15 stud de saillie, Material Metal, RGB 80, 86, 94 (gris désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 14.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material Metal (caillebotis) ou Concrete RGB 120, 120, 118 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 240, 245, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 20, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#94A3B8), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 205 (est-ouest) × 135 (nord-sud), soit 27675 studs²
- Hauteur sous plafond : 16
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (295, 710), coin sud-est en (500, 845)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -8
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 6 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur est, centrée à 67 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir
- Porte mur sud, centrée à 102 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE ING-VEST — Vestiaires & Briefing Ingé
Niveau -1 · secteur ING · Logistique · accès ING

RÔLE
Spawn/vestiaires dédiés aux grades Ingénieurs avec outils par grade.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Dortoir / vestiaires : un grand volume pour les couchages ou casiers, et un bloc sanitaires fermé dans un angle.
Pièces à cloisonner : 1 chambrée ou zone casiers + 1 bloc sanitaires (douches et toilettes) d’environ 70 × 15 studs.

AMBIANCE
- Couleur du secteur : vert olive (#A3E635) ; murs : Bardage métallique ondulé ou béton, bandes de signalisation vert olive, poteaux protégés en jaune/noir ; éclairage : projecteurs industriels
- Signalétique : code « ING-VEST » et accès « ING » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 13 sur les murs nord et sud, 8 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Concrete, RGB 90, 110, 40 (vert olive désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 12.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : béton industriel, Material Concrete, RGB 150, 150, 145, allées peintes en jaune de 1 stud (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 248, 235, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 18, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#A3E635), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 210 (est-ouest) × 120 (nord-sud), soit 25200 studs²
- Hauteur sous plafond : 14
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (45, 875), coin sud-est en (255, 995)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -10
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 8 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur est, centrée à 60 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir
- Porte mur nord, centrée à 105 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE ING-PMP — Relais Pompes & Ventilation
Niveau -1 · secteur ING · Technique · accès ING

RÔLE
Gaine de descente technique vers le Niv. −3 (Pompes & Géothermie).

CE QU’ON Y TROUVE (organisation, sans mobilier)
Local technique : grand volume avec passages techniques le long des murs, plafond haut pour les conduites, caillebotis en mezzanine possible.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : gris (#94A3B8) ; murs : Béton ou tôle gris neutre, marquages techniques, gaines et conduites apparentes le long des murs ; éclairage : néons blancs
- Signalétique : code « ING-PMP » et accès « ING » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 13 sur les murs nord et sud, 8 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3 studs de haut, 0.15 stud de saillie, Material Metal, RGB 80, 86, 94 (gris désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 13.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material Metal (caillebotis) ou Concrete RGB 120, 120, 118 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 240, 245, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 19, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#94A3B8), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 205 (est-ouest) × 120 (nord-sud), soit 24600 studs²
- Hauteur sous plafond : 15
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (295, 875), coin sud-est en (500, 995)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -9
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 7 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur est, centrée à 60 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir
- Porte mur nord, centrée à 102 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE SRV-1 — Salle Serveurs & Cybersécurité
Niveau -1 · secteur INF · Technique · accès L3

RÔLE
Cerveau informatique du site : sert aux pirates (IC / CD avancés) pour débloquer badges/portes ou aux Ingénieurs/Admin pour défendre le réseau.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Salle technique : allées parallèles de 4 à 6 studs entre des emplacements de baies, faux plancher, accès par une seule porte.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : gris (#94A3B8) ; murs : Béton ou tôle gris neutre, marquages techniques, gaines et conduites apparentes le long des murs ; éclairage : néons blancs
- Signalétique : code « SRV-1 » et accès « L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 11 sur les murs nord et sud, 8 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3 studs de haut, 0.15 stud de saillie, Material Metal, RGB 80, 86, 94 (gris désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 13.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material Metal (caillebotis) ou Concrete RGB 120, 120, 118 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 240, 245, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 19, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#94A3B8), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 175 (est-ouest) × 135 (nord-sud), soit 23625 studs²
- Hauteur sous plafond : 15
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (545, 710), coin sud-est en (720, 845)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -9
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 7 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur est, centrée à 67 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir
- Porte mur sud, centrée à 87 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE SRV-CAM — Hub Câblage & Relais Portcam
Niveau -1 · secteur INF · Technique · accès ING-L3

RÔLE
Relais physique des Portcam : sert à couper ou restaurer l’affichage des caméras CCTV secteur par secteur.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Salle technique : allées parallèles de 4 à 6 studs entre des emplacements de baies, faux plancher, accès par une seule porte.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : gris (#94A3B8) ; murs : Béton ou tôle gris neutre, marquages techniques, gaines et conduites apparentes le long des murs ; éclairage : néons blancs
- Signalétique : code « SRV-CAM » et accès « ING-L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 11 sur les murs nord et sud, 8 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3 studs de haut, 0.15 stud de saillie, Material Metal, RGB 80, 86, 94 (gris désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 12.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material Metal (caillebotis) ou Concrete RGB 120, 120, 118 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 240, 245, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 18, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#94A3B8), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 175 (est-ouest) × 120 (nord-sud), soit 21000 studs²
- Hauteur sous plafond : 14
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (545, 875), coin sud-est en (720, 995)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -10
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 8 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur est, centrée à 60 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir
- Porte mur nord, centrée à 87 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE SEC-TIR — Stand de Tir & Parcours Tactique
Niveau -1 · secteur SEC · Sécurité · accès L2

RÔLE
Couloirs de tir + salle CQB d’entraînement pour recrues SD/MTF.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Stand de tir : pas de tir couvert près de l’entrée, couloirs de tir séparés par des murets, mur pare-balles épais au fond.
Pièces à cloisonner : 1 pas de tir + 1 zone de tir découpée en couloirs.

AMBIANCE
- Couleur du secteur : bleu (#60A5FA) ; murs : Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles ; éclairage : blanc froid, accents bleus
- Signalétique : code « SEC-TIR » et accès « L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 13 sur les murs nord et sud, 7 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Metal, RGB 44, 72, 110 (bleu désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 14.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 225, 238, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 20, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#60A5FA), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 215 (est-ouest) × 105 (nord-sud), soit 22575 studs²
- Hauteur sous plafond : 16
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (525, 45), coin sud-est en (740, 150)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -8
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 6 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur sud, centrée à 107 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (BADGE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE SEC-QG — QG Sécurité & Dispatch CCTV
Niveau -1 · secteur SEC · Sécurité · accès L2

RÔLE
Mur géant d’écrans Portcam, dispatch radio et alarme générale au-dessus du Noyau C.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Salle de contrôle d’un seul volume ; estrade basse (1 stud) face à un mur d’écrans ; éventuelle baie vitrée donnant sur la zone surveillée.
Pièces à cloisonner : 1 salle de contrôle unique (pas de sous-pièce).

AMBIANCE
- Couleur du secteur : bleu (#60A5FA) ; murs : Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles ; éclairage : blanc froid, accents bleus
- Signalétique : code « SEC-QG » et accès « L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 10 sur les murs nord et sud, 7 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Metal, RGB 44, 72, 110 (bleu désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 14.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 225, 238, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 20, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#60A5FA), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 165 (est-ouest) × 110 (nord-sud), soit 18150 studs²
- Hauteur sous plafond : 16
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (817, 45), coin sud-est en (982, 155)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -8
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 6 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur sud, centrée à 83 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (BADGE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE SD-ELITE — Relais Tactique MTF & Élite Sécurité
Niveau -1 · secteur SEC · Sécurité · accès L3

RÔLE
Armurerie d’intervention rapide et relais souterrain quand les MTF arrivent de leur Complexe Externe.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Armurerie : zone de distribution derrière un comptoir grillagé près de l’entrée, réserve fermée à l’arrière (murs renforcés), une seule porte vers la réserve.
Pièces à cloisonner : 1 zone de distribution + 1 réserve fermée aux murs renforcés.

AMBIANCE
- Couleur du secteur : bleu (#60A5FA) ; murs : Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles ; éclairage : blanc froid, accents bleus
- Signalétique : code « SD-ELITE » et accès « L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 10 sur les murs nord et sud, 7 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Metal, RGB 44, 72, 110 (bleu désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 14.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 225, 238, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 20, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#60A5FA), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 165 (est-ouest) × 110 (nord-sud), soit 18150 studs²
- Hauteur sous plafond : 16
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1005, 45), coin sud-est en (1170, 155)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -8
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 6 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur sud, centrée à 82 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (SECURE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE SEC-CMD — Salle Crise & Briefing Tactique
Niveau -1 · secteur SEC · Sécurité · accès L3

RÔLE
Coordination sur place entre Chefs SD et officiers MTF lors des brèches et raids.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Grande salle d’un seul volume, plafond plus haut, avec éventuellement une petite pièce annexe fermée (archives / bureau) dans un angle.
Pièces à cloisonner : 1 salle principale + 1 petite pièce annexe (archives ou bureau) d’environ 12 × 12 studs.

AMBIANCE
- Couleur du secteur : bleu (#60A5FA) ; murs : Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles ; éclairage : blanc froid, accents bleus
- Signalétique : code « SEC-CMD » et accès « L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 9 sur les murs nord et sud, 7 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Metal, RGB 44, 72, 110 (bleu désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 13.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 225, 238, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 19, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#60A5FA), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 150 (est-ouest) × 110 (nord-sud), soit 16500 studs²
- Hauteur sous plafond : 15
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1190, 45), coin sud-est en (1340, 155)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -9
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 7 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur sud, centrée à 75 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (SECURE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE SEC-BRIG — Cellules Brig & Salle Fouille
Niveau -1 · secteur SEC · Sécurité · accès L2

RÔLE
Cellules disciplinaires juste en face des Interrogatoires (ADM-INT).

CE QU’ON Y TROUVE (organisation, sans mobilier)
Petites cellules de détention (environ 8 × 8 studs) alignées sur un mur, desservies par un couloir intérieur ; une pièce de fouille fermée près de l’entrée.
Pièces à cloisonner : 8 cellules d’environ 8 × 8 studs, 1 pièce de fouille.

AMBIANCE
- Couleur du secteur : bleu (#60A5FA) ; murs : Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles ; éclairage : blanc froid, accents bleus
- Signalétique : code « SEC-BRIG » et accès « L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 9 sur les murs nord et sud, 7 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Metal, RGB 44, 72, 110 (bleu désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 12.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 225, 238, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 18, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#60A5FA), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 145 (est-ouest) × 115 (nord-sud), soit 16675 studs²
- Hauteur sous plafond : 14
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (525, 205), coin sud-est en (670, 320)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -10
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 8 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 72 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (BADGE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE SD-ARM — Armurerie & Spawn Sécurité (SD)
Niveau -1 · secteur SEC · Sécurité · accès L2

RÔLE
Spawn & casiers Sécurité Standard (Cadet → Officier) juste à l’Ouest du Noyau C.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Armurerie : zone de distribution derrière un comptoir grillagé près de l’entrée, réserve fermée à l’arrière (murs renforcés), une seule porte vers la réserve.
Pièces à cloisonner : 1 zone de distribution + 1 réserve fermée aux murs renforcés.

AMBIANCE
- Couleur du secteur : bleu (#60A5FA) ; murs : Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles ; éclairage : blanc froid, accents bleus
- Signalétique : code « SD-ARM » et accès « L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 10 sur les murs nord et sud, 7 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Metal, RGB 44, 72, 110 (bleu désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 13.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 225, 238, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 19, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#60A5FA), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 155 (est-ouest) × 115 (nord-sud), soit 17825 studs²
- Hauteur sous plafond : 15
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (690, 205), coin sud-est en (845, 320)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -9
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 7 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 77 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (BADGE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE MED-1 — Infirmerie : Triage & Soins
Niveau -1 · secteur MED · Médical · accès MED

RÔLE
6 lits de soins, accueil blessés et examen médical des CD.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Salle de soins : grand volume avec des boxes séparés par des cloisons basses ; une pièce fermée pour la réserve de matériel.
Pièces à cloisonner : 8 boxes de soins d’environ 10 × 10 studs + 1 réserve fermée.

AMBIANCE
- Couleur du secteur : turquoise (#2DD4BF) ; murs : Panneaux lisses blancs lavables, bandeau turquoise, angles arrondis, cloisons vitrées entre les espaces de soin ; éclairage : blanc neutre très lumineux
- Signalétique : code « MED-1 » et accès « MED » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 10 sur les murs nord et sud, 7 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3 studs de haut, 0.15 stud de saillie, Material SmoothPlastic, RGB 30, 130, 120 (turquoise désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 13.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material SmoothPlastic, RGB 215, 225, 222, sans joint (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 245, 252, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 19, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#2DD4BF), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 165 (est-ouest) × 115 (nord-sud), soit 18975 studs²
- Hauteur sous plafond : 15
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (955, 205), coin sud-est en (1120, 320)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -9
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 7 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur sud, centrée à 82 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (MED), donne sur le couloir
- Porte mur est, centrée à 57 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (MED), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE MED-OP — Bloc Opératoire & Labo Bio-Médical
Niveau -1 · secteur MED · Médical · accès MED-L3

RÔLE
Chirurgie avancée + création de sérums/antidotes avec les Scientifiques.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Salle de soins : grand volume avec des boxes séparés par des cloisons basses ; une pièce fermée pour la réserve de matériel.
Pièces à cloisonner : 8 boxes de soins d’environ 10 × 10 studs + 1 réserve fermée.

AMBIANCE
- Couleur du secteur : turquoise (#2DD4BF) ; murs : Panneaux lisses blancs lavables, bandeau turquoise, angles arrondis, cloisons vitrées entre les espaces de soin ; éclairage : blanc neutre très lumineux
- Signalétique : code « MED-OP » et accès « MED-L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 9 sur les murs nord et sud, 7 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3 studs de haut, 0.15 stud de saillie, Material SmoothPlastic, RGB 30, 130, 120 (turquoise désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 13.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material SmoothPlastic, RGB 215, 225, 222, sans joint (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 245, 252, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 19, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#2DD4BF), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 150 (est-ouest) × 115 (nord-sud), soit 17250 studs²
- Hauteur sous plafond : 15
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1140, 205), coin sud-est en (1290, 320)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -9
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 7 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur ouest, centrée à 57 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (MED), donne sur le couloir
- Porte mur est, centrée à 57 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (MED), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE MED-BIO — Quarantaine & Pharmacie L3
Niveau -1 · secteur MED · Médical · accès MED-L3

RÔLE
Sas d’isolement pathogène + réserve pharmaceutique par grade.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Cellule de confinement fermée occupant environ les deux tiers de la surface, séparée par un mur blindé épais (3 studs) d’un couloir de service / observation le long du mur d’entrée. Baie vitrée blindée dans ce mur pour l’observation. Sas d’entrée de la cellule (petit volume à deux portes) côté couloir de service. Sol de la cellule d’un seul tenant, sans recoin.
Pièces à cloisonner : 1 cellule de confinement, 1 couloir de service / observation, 1 sas d’entrée de la cellule.

AMBIANCE
- Couleur du secteur : turquoise (#2DD4BF) ; murs : Panneaux lisses blancs lavables, bandeau turquoise, angles arrondis, cloisons vitrées entre les espaces de soin ; éclairage : blanc neutre très lumineux
- Signalétique : code « MED-BIO » et accès « MED-L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 10 sur les murs nord et sud, 7 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3 studs de haut, 0.15 stud de saillie, Material SmoothPlastic, RGB 30, 130, 120 (turquoise désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 13.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material SmoothPlastic, RGB 215, 225, 222, sans joint (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 245, 252, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 19, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#2DD4BF), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 165 (est-ouest) × 115 (nord-sud), soit 18975 studs²
- Hauteur sous plafond : 15
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1310, 205), coin sud-est en (1475, 320)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -9
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 7 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur ouest, centrée à 57 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (MED), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE VIE-1 — Grand Atrium & Cafétéria Centrale
Niveau -1 · secteur ATRIUM · Administration / Personnel · accès L1

RÔLE
Cœur social du site (totalement sans SCP) : sert de point de rencontre RP pour manger, discuter entre factions et désamorcer les temps morts entre deux alertes.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Grand volume ouvert sur deux hauteurs si possible ; zone cuisine / comptoir fermée par un mur percé d’un passe-plat sur un des grands côtés.
Pièces à cloisonner : 1 grande salle + 1 cuisine fermée avec passe-plat.

AMBIANCE
- Couleur du secteur : vert sapin (#52B788) ; murs : Murs lisses beige clair ou blanc cassé, plinthes et bandeau à hauteur des yeux en vert sapin, cloisons vitrées possibles entre les bureaux ; éclairage : lumière chaude et uniforme
- Signalétique : code « VIE-1 » et accès « L1 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 13 sur les murs nord et sud, 5 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3.5 studs de haut, 0.15 stud de saillie, Material SmoothPlastic, RGB 62, 120, 84 (vert sapin désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 16.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : dalles 6 × 6 studs, Material Slate, RGB 170, 165, 155, joints 0.1 stud RGB 120, 116, 108 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 236, 210, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 22, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#52B788), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 200 (est-ouest) × 86 (nord-sud), soit 17200 studs²
- Hauteur sous plafond : 18
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (640, 414), coin sud-est en (840, 500)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -6
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 4 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 100 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (STD), donne sur le couloir
- Porte mur sud, centrée à 100 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (STD), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE VIE-2 — Salon Détente & Salle Conférence Staff
Niveau -1 · secteur ATRIUM · Administration / Personnel · accès L1

RÔLE
Salon & tableau d’affichage : sert de zone de pause RP et de panneau des annonces/grades pour tout le personnel.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Grande salle d’un seul volume, plafond plus haut, avec éventuellement une petite pièce annexe fermée (archives / bureau) dans un angle.
Pièces à cloisonner : 1 salle principale + 1 petite pièce annexe (archives ou bureau) d’environ 12 × 12 studs.

AMBIANCE
- Couleur du secteur : vert sapin (#52B788) ; murs : Murs lisses beige clair ou blanc cassé, plinthes et bandeau à hauteur des yeux en vert sapin, cloisons vitrées possibles entre les bureaux ; éclairage : lumière chaude et uniforme
- Signalétique : code « VIE-2 » et accès « L1 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 10 sur les murs nord et sud, 5 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3.5 studs de haut, 0.15 stud de saillie, Material SmoothPlastic, RGB 62, 120, 84 (vert sapin désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 13.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : dalles 6 × 6 studs, Material Slate, RGB 170, 165, 155, joints 0.1 stud RGB 120, 116, 108 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 236, 210, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 19, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#52B788), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 155 (est-ouest) × 86 (nord-sud), soit 13330 studs²
- Hauteur sous plafond : 15
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (860, 414), coin sud-est en (1015, 500)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -9
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 7 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 77 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (STD), donne sur le couloir
- Porte mur sud, centrée à 77 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (STD), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE SCI-HQ — Direction Scientifique & Briefing Recherche
Niveau -1 · secteur SCI · Recherche · accès L3

RÔLE
Bureau des Chefs de Recherche : sert à attribuer les missions aux jeunes chercheurs, signer les feuilles de tests vers −2/−3 et coordonner le RP scientifique.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Grande salle d’un seul volume, plafond plus haut, avec éventuellement une petite pièce annexe fermée (archives / bureau) dans un angle.
Pièces à cloisonner : 1 salle principale + 1 petite pièce annexe (archives ou bureau) d’environ 12 × 12 studs.

AMBIANCE
- Couleur du secteur : violet (#C084FC) ; murs : Panneaux blancs ou gris clair, bandeau violet, grandes vitres d’observation ; éclairage : blanc froid
- Signalétique : code « SCI-HQ » et accès « L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 10 sur les murs nord et sud, 5 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3 studs de haut, 0.15 stud de saillie, Material SmoothPlastic, RGB 100, 70, 140 (violet désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 13.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material SmoothPlastic, RGB 190, 190, 195 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 235, 242, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 19, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#C084FC), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 155 (est-ouest) × 86 (nord-sud), soit 13330 studs²
- Hauteur sous plafond : 15
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1035, 414), coin sud-est en (1190, 500)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -9
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 7 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur sud, centrée à 77 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (SECURE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE SCI-PREP — Préparation & Analyse Échantillons
Niveau -1 · secteur SCI · Recherche · accès L2

RÔLE
Laboratoire sûr au −1 : sert à analyser prélèvements, fluides ou objets rapportés du −2 sans exposer le reste du personnel à un SCP vivant.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Laboratoire : volume principal avec paillasses maçonnées le long des murs, une pièce de confinement d’échantillons fermée et vitrée.
Pièces à cloisonner : 1 laboratoire principal + 1 pièce de confinement d’échantillons vitrée d’environ 12 × 12 studs.

AMBIANCE
- Couleur du secteur : violet (#C084FC) ; murs : Panneaux blancs ou gris clair, bandeau violet, grandes vitres d’observation ; éclairage : blanc froid
- Signalétique : code « SCI-PREP » et accès « L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 10 sur les murs nord et sud, 6 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3 studs de haut, 0.15 stud de saillie, Material SmoothPlastic, RGB 100, 70, 140 (violet désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 13.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material SmoothPlastic, RGB 190, 190, 195 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 235, 242, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 19, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#C084FC), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 165 (est-ouest) × 95 (nord-sud), soit 15675 studs²
- Hauteur sous plafond : 15
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (640, 540), coin sud-est en (805, 635)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -9
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 7 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur sud, centrée à 82 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (BADGE), donne sur le couloir
- Porte mur nord, centrée à 82 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (BADGE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE SCI-DOC — Bureaux Chercheurs & Archives Tests
Niveau -1 · secteur SCI · Recherche · accès L1

RÔLE
Salle administrative scientifique : sert à rédiger les rapports d’expérience, archiver les résultats et faire progresser les grades Scientifiques.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Grande salle d’un seul volume, plafond plus haut, avec éventuellement une petite pièce annexe fermée (archives / bureau) dans un angle.
Pièces à cloisonner : 1 salle principale + 1 petite pièce annexe (archives ou bureau) d’environ 12 × 12 studs.

AMBIANCE
- Couleur du secteur : violet (#C084FC) ; murs : Panneaux blancs ou gris clair, bandeau violet, grandes vitres d’observation ; éclairage : blanc froid
- Signalétique : code « SCI-DOC » et accès « L1 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 11 sur les murs nord et sud, 6 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3 studs de haut, 0.15 stud de saillie, Material SmoothPlastic, RGB 100, 70, 140 (violet désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 13.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material SmoothPlastic, RGB 190, 190, 195 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 235, 242, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 19, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#C084FC), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 175 (est-ouest) × 95 (nord-sud), soit 16625 studs²
- Hauteur sous plafond : 15
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (825, 540), coin sud-est en (1000, 635)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -9
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 7 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur sud, centrée à 87 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (STD), donne sur le couloir
- Porte mur nord, centrée à 87 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (STD), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE SCI-ARM — Équipement Terrain & Briefing Escorte
Niveau -1 · secteur SCI · Recherche · accès L2

RÔLE
Vestiaire & sas de briefing avant descente : sert aux Scientifiques à prendre combinaisons/dosimètres et rejoindre leur escorte Sécurité avant d’emprunter le Noyau B ou D.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Vestiaires : grand volume ouvert le long des murs, bloc douches et sanitaires fermé dans un angle.
Pièces à cloisonner : 1 vestiaire + 1 bloc douches et sanitaires d’environ 20 × 15 studs.

AMBIANCE
- Couleur du secteur : violet (#C084FC) ; murs : Panneaux blancs ou gris clair, bandeau violet, grandes vitres d’observation ; éclairage : blanc froid
- Signalétique : code « SCI-ARM » et accès « L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 11 sur les murs nord et sud, 6 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3 studs de haut, 0.15 stud de saillie, Material SmoothPlastic, RGB 100, 70, 140 (violet désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 13.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material SmoothPlastic, RGB 190, 190, 195 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 235, 242, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 19, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#C084FC), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 170 (est-ouest) × 95 (nord-sud), soit 16150 studs²
- Hauteur sous plafond : 15
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1020, 540), coin sud-est en (1190, 635)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -9
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 7 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur sud, centrée à 85 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (BADGE), donne sur le couloir
- Porte mur nord, centrée à 85 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (BADGE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE LOG-ENT — Grand Entrepôt & Quai Fret
Niveau -1 · secteur LOG · Logistique · accès LOG

RÔLE
Hub fret connecté au Monte-charge Noyau B : sert aux Logisticiens à réceptionner les caisses venues de Surface et préparer les livraisons internes.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Entrepôt : grand volume libre sans poteau au centre, quai de chargement surélevé (1 à 2 studs) côté accès véhicules, petite pièce de bureau dans un angle.
Pièces à cloisonner : 1 grand volume de stockage + 1 bureau de quai d’environ 12 × 10 studs.

AMBIANCE
- Couleur du secteur : vert olive (#A3E635) ; murs : Bardage métallique ondulé ou béton, bandes de signalisation vert olive, poteaux protégés en jaune/noir ; éclairage : projecteurs industriels
- Signalétique : code « LOG-ENT » et accès « LOG » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 11 sur les murs nord et sud, 11 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Concrete, RGB 90, 110, 40 (vert olive désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 20.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : béton industriel, Material Concrete, RGB 150, 150, 145, allées peintes en jaune de 1 stud (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 248, 235, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 26, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#A3E635), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 175 (est-ouest) × 175 (nord-sud), soit 30625 studs²
- Hauteur sous plafond : 22
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1315, 365), coin sud-est en (1490, 540)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -2
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur ouest, centrée à 155 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir
- Porte mur est, centrée à 87 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE LOG-MUN — Stockage Munitions & Matériel Lourd
Niveau -1 · secteur LOG · Logistique · accès LOG-L3

RÔLE
Réserve blindée de caisses pour approvisionner Armureries SD/MTF.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Salle technique : allées parallèles de 4 à 6 studs entre des emplacements de baies, faux plancher, accès par une seule porte.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : vert olive (#A3E635) ; murs : Bardage métallique ondulé ou béton, bandes de signalisation vert olive, poteaux protégés en jaune/noir ; éclairage : projecteurs industriels
- Signalétique : code « LOG-MUN » et accès « LOG-L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 10 sur les murs nord et sud, 11 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Concrete, RGB 90, 110, 40 (vert olive désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 16.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : béton industriel, Material Concrete, RGB 150, 150, 145, allées peintes en jaune de 1 stud (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 248, 235, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 22, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#A3E635), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 165 (est-ouest) × 175 (nord-sud), soit 28875 studs²
- Hauteur sous plafond : 18
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1525, 365), coin sud-est en (1690, 540)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -6
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 4 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur ouest, centrée à 87 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE LOG-INT — Intendance & Distribution
Niveau -1 · secteur LOG · Logistique · accès LOG

RÔLE
Guichet de distribution : sert à fournir rations, équipements par grade et fournitures médicales/techniques aux équipes.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Hall d’accueil : grand volume ouvert avec un comptoir maçonné face à l’entrée et une zone d’attente ; une pièce arrière fermée pour le personnel.
Pièces à cloisonner : 1 hall + 1 pièce arrière réservée au personnel d’environ 15 × 12 studs.

AMBIANCE
- Couleur du secteur : vert olive (#A3E635) ; murs : Bardage métallique ondulé ou béton, bandes de signalisation vert olive, poteaux protégés en jaune/noir ; éclairage : projecteurs industriels
- Signalétique : code « LOG-INT » et accès « LOG » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 11 sur les murs nord et sud, 6 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Concrete, RGB 90, 110, 40 (vert olive désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 12.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : béton industriel, Material Concrete, RGB 150, 150, 145, allées peintes en jaune de 1 stud (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 248, 235, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 18, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#A3E635), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 175 (est-ouest) × 100 (nord-sud), soit 17500 studs²
- Hauteur sous plafond : 14
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1315, 565), coin sud-est en (1490, 665)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -10
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 8 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur ouest, centrée à 50 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir
- Porte mur est, centrée à 50 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE LOG-BUR — Logistique Bureau & Vestiaires
Niveau -1 · secteur LOG · Logistique · accès LOG

RÔLE
Spawn & bureaux des différents grades Logistique.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Dortoir / vestiaires : un grand volume pour les couchages ou casiers, et un bloc sanitaires fermé dans un angle.
Pièces à cloisonner : 1 chambrée ou zone casiers + 1 bloc sanitaires (douches et toilettes) d’environ 55 × 15 studs.

AMBIANCE
- Couleur du secteur : vert olive (#A3E635) ; murs : Bardage métallique ondulé ou béton, bandes de signalisation vert olive, poteaux protégés en jaune/noir ; éclairage : projecteurs industriels
- Signalétique : code « LOG-BUR » et accès « LOG » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 10 sur les murs nord et sud, 6 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Concrete, RGB 90, 110, 40 (vert olive désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 12.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : béton industriel, Material Concrete, RGB 150, 150, 145, allées peintes en jaune de 1 stud (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 248, 235, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 18, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#A3E635), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 165 (est-ouest) × 100 (nord-sud), soit 16500 studs²
- Hauteur sous plafond : 14
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1525, 565), coin sud-est en (1690, 665)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -10
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 8 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur ouest, centrée à 50 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE CONC-1 — Conciergerie & Entretien Site
Niveau -1 · secteur LOG · Logistique · accès LOG-L2

RÔLE
Quartier général des Concierges / Agents d’Entretien (sous-branche Logistique & Maintenance) : sert de spawn/vestiaire, prise de matériel (balais, nettoyeurs, chariots, clés L1–L2) pour nettoyer le sang/déchets après brèche et signaler anomalies ou conduits ouverts.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Vestiaires : grand volume ouvert le long des murs, bloc douches et sanitaires fermé dans un angle.
Pièces à cloisonner : 1 vestiaire + 1 bloc douches et sanitaires d’environ 20 × 15 studs.

AMBIANCE
- Couleur du secteur : vert olive (#A3E635) ; murs : Bardage métallique ondulé ou béton, bandes de signalisation vert olive, poteaux protégés en jaune/noir ; éclairage : projecteurs industriels
- Signalétique : code « CONC-1 » et accès « LOG-L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 10 sur les murs nord et sud, 5 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Concrete, RGB 90, 110, 40 (vert olive désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 12.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : béton industriel, Material Concrete, RGB 150, 150, 145, allées peintes en jaune de 1 stud (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 248, 235, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 18, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#A3E635), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 165 (est-ouest) × 85 (nord-sud), soit 14025 studs²
- Hauteur sous plafond : 14
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1525, 710), coin sud-est en (1690, 795)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -10
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 8 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 82 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE SAS-D — Sas Transfert Escorte CD
Niveau -1 · secteur CDC · Sécurité · accès L2

RÔLE
Sas double porte faisant face directement aux Salles de Tests (TST-1A/B).

CE QU’ON Y TROUVE (organisation, sans mobilier)
Volume de sas : deux ouvertures sur des murs opposés, aucun cloisonnement intérieur, une guérite vitrée de contrôle sur un côté.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : bleu (#60A5FA) ; murs : Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles ; éclairage : blanc froid, accents bleus
- Signalétique : code « SAS-D » et accès « L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 8 sur les murs nord et sud, 6 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Metal, RGB 44, 72, 110 (bleu désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 13.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 225, 238, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 19, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#60A5FA), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 130 (est-ouest) × 90 (nord-sud), soit 11700 studs²
- Hauteur sous plafond : 15
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1000, 710), coin sud-est en (1130, 800)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -9
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 7 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 65 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (BADGE), donne sur le couloir
- Porte mur sud, centrée à 65 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (BADGE), donne sur la salle CDC-VIE
- Porte mur est, centrée à 45 studs du coin nord : modèle « Porte à poignée 5 × 7.5 studs » (BADGE), donne sur la salle CDC-PC
- Contrôle « Sas Blindé Transfert Classe-D » dans un mur de la salle : badge L2 (AIRLOCK), modèle « Airlock (petit) 20.4 × 10.8 studs »

MURS MITOYENS
- Collée à : CDC-PC (Passerelle & Contrôle CDC), CDC-VIE (Grande Cour, Cantine, Douches & Atelier CD)

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE CDC-PC — Passerelle & Contrôle CDC
Niveau -1 · secteur CDC · Sécurité · accès L2

RÔLE
Poste surélevé blindé commandant portes cellules, alarme émeute et interphone.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Salle de contrôle d’un seul volume ; estrade basse (1 stud) face à un mur d’écrans ; éventuelle baie vitrée donnant sur la zone surveillée.
Pièces à cloisonner : 1 salle de contrôle unique (pas de sous-pièce).

AMBIANCE
- Couleur du secteur : bleu (#60A5FA) ; murs : Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles ; éclairage : blanc froid, accents bleus
- Signalétique : code « CDC-PC » et accès « L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 9 sur les murs nord et sud, 6 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Metal, RGB 44, 72, 110 (bleu désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 10.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 225, 238, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 16, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#60A5FA), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 150 (est-ouest) × 90 (nord-sud), soit 13500 studs²
- Hauteur sous plafond : 12
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1130, 710), coin sud-est en (1280, 800)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -12
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 10 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur ouest, centrée à 45 studs du coin nord : modèle « Porte à poignée 5 × 7.5 studs » (BADGE), donne sur la salle SAS-D
- Porte mur est, centrée à 45 studs du coin nord : modèle « Porte à poignée 5 × 7.5 studs » (BADGE), donne sur la salle CDC-GD

MURS MITOYENS
- Collée à : SAS-D (Sas Transfert Escorte CD), CDC-GD (Poste Garde & Anti-Émeute CDC), CDC-VIE (Grande Cour, Cantine, Douches & Atelier CD)

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE CDC-GD — Poste Garde & Anti-Émeute CDC
Niveau -1 · secteur CDC · Sécurité · accès L2

RÔLE
Réserve matraques, boucliers et tazers pour les gardes affectés à la CDC.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Armurerie : zone de distribution derrière un comptoir grillagé près de l’entrée, réserve fermée à l’arrière (murs renforcés), une seule porte vers la réserve.
Pièces à cloisonner : 1 zone de distribution + 1 réserve fermée aux murs renforcés.

AMBIANCE
- Couleur du secteur : bleu (#60A5FA) ; murs : Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles ; éclairage : blanc froid, accents bleus
- Signalétique : code « CDC-GD » et accès « L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 9 sur les murs nord et sud, 6 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Metal, RGB 44, 72, 110 (bleu désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 12.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 225, 238, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 18, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#60A5FA), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 150 (est-ouest) × 90 (nord-sud), soit 13500 studs²
- Hauteur sous plafond : 14
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1280, 710), coin sud-est en (1430, 800)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -10
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 8 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur ouest, centrée à 45 studs du coin nord : modèle « Porte à poignée 5 × 7.5 studs » (BADGE), donne sur la salle CDC-PC
- Porte mur sud, centrée à 120 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (BADGE), donne sur la salle CDC-1
- Contrôle « Porte Anti-Émeute Bloc Cellules » dans un mur de la salle : badge L2 (BLAST), modèle « Airlock (petit) 20.4 × 10.8 studs »

MURS MITOYENS
- Collée à : CDC-PC (Passerelle & Contrôle CDC), CDC-VIE (Grande Cour, Cantine, Douches & Atelier CD), CDC-1 (Bloc Cellules CD (2 Niveaux))

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE CDC-VIE — Grande Cour, Cantine, Douches & Atelier CD
Niveau -1 · secteur CDC · Classe-D · accès CD

RÔLE
Cœur de vie des 15–20 Classe-D (55 250 st²) : grande cour centrale, ligne jaune face à SAS-D, tables de réfectoire, sport, douches & blanchisserie/atelier.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Grand volume ouvert sur deux hauteurs si possible ; zone cuisine / comptoir fermée par un mur percé d’un passe-plat sur un des grands côtés.
Pièces à cloisonner : 1 grande salle + 1 cuisine fermée avec passe-plat.

AMBIANCE
- Couleur du secteur : orange (#F59E0B) ; murs : Béton grège texturé avec pilastres saillants, soubassement rouille jusqu’à 4,5 studs surmonté d’un filet noir, plinthe sombre, corniche à double rainure, aucune fenêtre sur l’extérieur ; éclairage : néons blancs froids, éclairage dur
- Signalétique : code « CDC-VIE » et accès « CD » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 20 sur les murs nord et sud, 11 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4.5 studs de haut, 0.15 stud de saillie, Material Concrete, RGB 110, 55, 30 (orange désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 18.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : béton lisse, Material Concrete, RGB 196, 188, 170, une ligne jaune de 1 stud à 6 studs des portes (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 244, 225, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 24, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#F59E0B), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 325 (est-ouest) × 170 (nord-sud), soit 55250 studs²
- Hauteur sous plafond : 20
- Murs : 2 à 3 studs d’épaisseur (3 à 4 studs, béton blindé) ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (985, 800), coin sud-est en (1310, 970)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -4
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 2 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 80 studs du coin ouest : modèle « Grille de cellule 16 × 12.6 studs (passage 5.4 × 12) » (CELL), donne sur la salle SAS-D
- Porte mur ouest, centrée à 122 studs du coin nord : modèle « Grille de cellule 16 × 12.6 studs (passage 5.4 × 12) » (CELL), donne sur le couloir
- Porte mur est, centrée à 85 studs du coin nord : modèle « Grille de cellule 16 × 12.6 studs (passage 5.4 × 12) » (CELL), donne sur la salle CDC-1
- Contrôle « Sas Blindé Transfert Classe-D » dans un mur de la salle : badge L2 (AIRLOCK), modèle « Airlock (petit) 20.4 × 10.8 studs »

MURS MITOYENS
- Collée à : SAS-D (Sas Transfert Escorte CD), CDC-PC (Passerelle & Contrôle CDC), CDC-GD (Poste Garde & Anti-Émeute CDC), CDC-1 (Bloc Cellules CD (2 Niveaux))

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE CDC-1 — Bloc Cellules CD (2 Niveaux)
Niveau -1 · secteur CDC · Classe-D · accès CD

RÔLE
Bloc compact sur 2 étages pour 15–20 lits/cellules ; les CD sortent directement vers la Grande Cour (CDC-VIE) sans y stagner.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Rangées de cellules individuelles identiques (environ 8 × 10 studs chacune) de part et d’autre d’une allée centrale de 8 à 10 studs. Façades de cellules ouvertes (grilles) sur l’allée. Un poste de surveillance vitré en bout d’allée, côté entrée.
Pièces à cloisonner : 24 cellules d’environ 8 × 10 studs de part et d’autre d’une allée, 1 poste de surveillance vitré.

AMBIANCE
- Couleur du secteur : orange (#F59E0B) ; murs : Béton grège texturé avec pilastres saillants, soubassement rouille jusqu’à 4,5 studs surmonté d’un filet noir, plinthe sombre, corniche à double rainure, aucune fenêtre sur l’extérieur ; éclairage : néons blancs froids, éclairage dur
- Signalétique : code « CDC-1 » et accès « CD » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 13 sur les murs nord et sud, 11 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4.5 studs de haut, 0.15 stud de saillie, Material Concrete, RGB 110, 55, 30 (orange désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 20.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : béton lisse, Material Concrete, RGB 196, 188, 170, une ligne jaune de 1 stud à 6 studs des portes (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 244, 225, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 26, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#F59E0B), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 205 (est-ouest) × 180 (nord-sud), soit 36900 studs²
- Hauteur sous plafond : 22
- Murs : 2 à 3 studs d’épaisseur (3 à 4 studs, béton blindé) ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1310, 800), coin sud-est en (1515, 980)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -2
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 90 studs du coin ouest : modèle « Grille de cellule 16 × 12.6 studs (passage 5.4 × 12) » (CELL), donne sur la salle CDC-GD
- Porte mur ouest, centrée à 85 studs du coin nord : modèle « Grille de cellule 16 × 12.6 studs (passage 5.4 × 12) » (CELL), donne sur la salle CDC-VIE
- Porte mur est, centrée à 85 studs du coin nord : modèle « Grille de cellule 16 × 12.6 studs (passage 5.4 × 12) » (CELL), donne sur la salle CDC-ISO
- Contrôle « Porte Anti-Émeute Bloc Cellules » dans un mur de la salle : badge L2 (BLAST), modèle « Airlock (petit) 20.4 × 10.8 studs »

MURS MITOYENS
- Collée à : CDC-GD (Poste Garde & Anti-Émeute CDC), CDC-VIE (Grande Cour, Cantine, Douches & Atelier CD), CDC-ISO (Mitard & Isolement)

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE CDC-ISO — Mitard & Isolement
Niveau -1 · secteur CDC · Classe-D · accès CD-L2

RÔLE
Cellules d’isolement compactes pour CD récidivistes et fouilles poussées.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Petites cellules de détention (environ 8 × 8 studs) alignées sur un mur, desservies par un couloir intérieur ; une pièce de fouille fermée près de l’entrée.
Pièces à cloisonner : 8 cellules d’environ 8 × 8 studs, 1 pièce de fouille.

AMBIANCE
- Couleur du secteur : orange (#F59E0B) ; murs : Béton grège texturé avec pilastres saillants, soubassement rouille jusqu’à 4,5 studs surmonté d’un filet noir, plinthe sombre, corniche à double rainure, aucune fenêtre sur l’extérieur ; éclairage : néons blancs froids, éclairage dur
- Signalétique : code « CDC-ISO » et accès « CD-L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 7 sur les murs nord et sud, 11 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4.5 studs de haut, 0.15 stud de saillie, Material Concrete, RGB 110, 55, 30 (orange désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 13.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : béton lisse, Material Concrete, RGB 196, 188, 170, une ligne jaune de 1 stud à 6 studs des portes (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 244, 225, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 19, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#F59E0B), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 105 (est-ouest) × 180 (nord-sud), soit 18900 studs²
- Hauteur sous plafond : 15
- Murs : 2 à 3 studs d’épaisseur (3 à 4 studs, béton blindé) ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1515, 800), coin sud-est en (1620, 980)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -24 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -9
- Dessous de la dalle du niveau supérieur : Y = -2 ; dalle de 2 studs jusqu’à Y = 0
- Vide technique de 7 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur ouest, centrée à 85 studs du coin nord : modèle « Grille de cellule 16 × 12.6 studs (passage 5.4 × 12) » (CELL), donne sur la salle CDC-1

MURS MITOYENS
- Collée à : CDC-1 (Bloc Cellules CD (2 Niveaux))

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

## Niveau -2

```text
SALLE MED-2 — Infirmerie Légère & Premiers Soins
Niveau -2 · secteur LCZ-SOUTIEN · Médical · accès MED-L2

RÔLE
Soins rapides pour morsures/contusions lors des tests Sûrs et Euclide.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Salle de soins : grand volume avec des boxes séparés par des cloisons basses ; une pièce fermée pour la réserve de matériel.
Pièces à cloisonner : 8 boxes de soins d’environ 10 × 10 studs + 1 réserve fermée.

AMBIANCE
- Couleur du secteur : turquoise (#2DD4BF) ; murs : Panneaux lisses blancs lavables, bandeau turquoise, angles arrondis, cloisons vitrées entre les espaces de soin ; éclairage : blanc neutre très lumineux
- Signalétique : code « MED-2 » et accès « MED-L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 10 sur les murs nord et sud, 6 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3 studs de haut, 0.15 stud de saillie, Material SmoothPlastic, RGB 30, 130, 120 (turquoise désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 12.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material SmoothPlastic, RGB 215, 225, 222, sans joint (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 245, 252, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 18, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#2DD4BF), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 155 (est-ouest) × 95 (nord-sud), soit 14725 studs²
- Hauteur sous plafond : 14
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (525, 165), coin sud-est en (680, 260)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -50 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -36
- Dessous de la dalle du niveau supérieur : Y = -26 ; dalle de 2 studs jusqu’à Y = -24
- Vide technique de 10 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur sud, centrée à 90 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (MED), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE GAR-2 — Poste de Garde & Armurerie −2
Niveau -2 · secteur LCZ-SOUTIEN · Sécurité · accès L2-L3

RÔLE
Poste d’escorte SD sur le Noyau C : contrôle des couloirs Léger/Moyen et matériel non-létal/létal.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Armurerie : zone de distribution derrière un comptoir grillagé près de l’entrée, réserve fermée à l’arrière (murs renforcés), une seule porte vers la réserve.
Pièces à cloisonner : 1 zone de distribution + 1 réserve fermée aux murs renforcés.

AMBIANCE
- Couleur du secteur : bleu (#60A5FA) ; murs : Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles ; éclairage : blanc froid, accents bleus
- Signalétique : code « GAR-2 » et accès « L2-L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 13 sur les murs nord et sud, 6 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Metal, RGB 44, 72, 110 (bleu désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 13.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 225, 238, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 19, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#60A5FA), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 200 (est-ouest) × 100 (nord-sud), soit 20000 studs²
- Hauteur sous plafond : 15
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (700, 120), coin sud-est en (900, 220)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -50 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -35
- Dessous de la dalle du niveau supérieur : Y = -26 ; dalle de 2 studs jusqu’à Y = -24
- Vide technique de 9 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur sud, centrée à 100 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (SECURE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE DEC-2 — Sas Décontamination Biologique
Niveau -2 · secteur LCZ-SOUTIEN · Médical · accès L2

RÔLE
Douches de décontamination à la sortie de l’aile Euclide (M-01..M-06).

CE QU’ON Y TROUVE (organisation, sans mobilier)
Volume de sas : deux ouvertures sur des murs opposés, aucun cloisonnement intérieur, une guérite vitrée de contrôle sur un côté.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : turquoise (#2DD4BF) ; murs : Panneaux lisses blancs lavables, bandeau turquoise, angles arrondis, cloisons vitrées entre les espaces de soin ; éclairage : blanc neutre très lumineux
- Signalétique : code « DEC-2 » et accès « L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 10 sur les murs nord et sud, 6 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3 studs de haut, 0.15 stud de saillie, Material SmoothPlastic, RGB 30, 130, 120 (turquoise désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 12.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material SmoothPlastic, RGB 215, 225, 222, sans joint (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 245, 252, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 18, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#2DD4BF), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 155 (est-ouest) × 95 (nord-sud), soit 14725 studs²
- Hauteur sous plafond : 14
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (920, 165), coin sud-est en (1075, 260)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -50 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -36
- Dessous de la dalle du niveau supérieur : Y = -26 ; dalle de 2 studs jusqu’à Y = -24
- Vide technique de 10 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur sud, centrée à 65 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (MED), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE SAS-A2 — Sas Accès Scientifique Ouest
Niveau -2 · secteur LCZ-TESTS · Sécurité · accès L2

RÔLE
Sas relié au Noyau A pour les chercheurs descendant depuis −1.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Volume de sas : deux ouvertures sur des murs opposés, aucun cloisonnement intérieur, une guérite vitrée de contrôle sur un côté.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : bleu (#60A5FA) ; murs : Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles ; éclairage : blanc froid, accents bleus
- Signalétique : code « SAS-A2 » et accès « L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 5 sur les murs nord et sud, 5 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Metal, RGB 44, 72, 110 (bleu désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 13.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 225, 238, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 19, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#60A5FA), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 75 (est-ouest) × 75 (nord-sud), soit 5625 studs²
- Hauteur sous plafond : 15
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (525, 425), coin sud-est en (600, 500)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -50 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -35
- Dessous de la dalle du niveau supérieur : Y = -26 ; dalle de 2 studs jusqu’à Y = -24
- Vide technique de 9 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Salle traversée par le couloir : une ouverture sur chaque mur où arrive le couloir.

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE TST-2A — Salle Tests Légers & Sûrs A
Niveau -2 · secteur LCZ-TESTS · Recherche · accès L2

RÔLE
Sert à mener des expériences contrôlées sur les anomalies Légères/Sûres (L-01..L-06) avec des Classe-D. Le chercheur et l’escorte restent protégés derrière la vitre blindée pendant le test ; avoir TST-2A en plus de TST-2B évite les files d’attente à 50 joueurs.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Arène : très grand volume sur toute la hauteur, galerie d’observation vitrée en hauteur sur un côté, accès par sas blindé.
Pièces à cloisonner : 1 arène, 1 galerie d’observation en hauteur, 1 sas d’accès.

AMBIANCE
- Couleur du secteur : violet (#C084FC) ; murs : Panneaux blancs ou gris clair, bandeau violet, grandes vitres d’observation ; éclairage : blanc froid
- Signalétique : code « TST-2A » et accès « L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 9 sur les murs nord et sud, 12 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3 studs de haut, 0.15 stud de saillie, Material SmoothPlastic, RGB 100, 70, 140 (violet désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 16.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material SmoothPlastic, RGB 190, 190, 195 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 235, 242, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 22, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#C084FC), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 150 (est-ouest) × 190 (nord-sud), soit 28500 studs²
- Hauteur sous plafond : 18
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (635, 365), coin sud-est en (785, 555)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -50 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -32
- Dessous de la dalle du niveau supérieur : Y = -26 ; dalle de 2 studs jusqu’à Y = -24
- Vide technique de 6 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur est, centrée à 95 studs du coin nord : modèle « Porte à poignée 5 × 7.5 studs » (BADGE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE TST-2B — Salle Tests Euclide B
Niveau -2 · secteur LCZ-TESTS · Recherche · accès L3

RÔLE
Sert aux expériences sur les anomalies Moyennes / Euclide plus dangereuses (173, 035, humanoïdes…) nécessitant un sas double verrouillage et une galerie d’observation haute pour la Sécurité.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Arène : très grand volume sur toute la hauteur, galerie d’observation vitrée en hauteur sur un côté, accès par sas blindé.
Pièces à cloisonner : 1 arène, 1 galerie d’observation en hauteur, 1 sas d’accès.

AMBIANCE
- Couleur du secteur : violet (#C084FC) ; murs : Panneaux blancs ou gris clair, bandeau violet, grandes vitres d’observation ; éclairage : blanc froid
- Signalétique : code « TST-2B » et accès « L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 9 sur les murs nord et sud, 12 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3 studs de haut, 0.15 stud de saillie, Material SmoothPlastic, RGB 100, 70, 140 (violet désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 18.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material SmoothPlastic, RGB 190, 190, 195 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 235, 242, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 24, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#C084FC), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 150 (est-ouest) × 190 (nord-sud), soit 28500 studs²
- Hauteur sous plafond : 20
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (815, 365), coin sud-est en (965, 555)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -50 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -30
- Dessous de la dalle du niveau supérieur : Y = -26 ; dalle de 2 studs jusqu’à Y = -24
- Vide technique de 4 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur ouest, centrée à 95 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (SECURE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE LCZ-PC — Galerie Supervision & Contrôle Tests
Niveau -2 · secteur LCZ-TESTS · Recherche · accès L2

RÔLE
Poste de supervision des salles de tests TST-2A et TST-2B : sert à ouvrir/verrouiller les sas à distance, activer l’interphone/décontamination et surveiller les expériences depuis les caméras.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Salle de contrôle d’un seul volume ; estrade basse (1 stud) face à un mur d’écrans ; éventuelle baie vitrée donnant sur la zone surveillée.
Pièces à cloisonner : 1 salle de contrôle unique (pas de sous-pièce).

AMBIANCE
- Couleur du secteur : violet (#C084FC) ; murs : Panneaux blancs ou gris clair, bandeau violet, grandes vitres d’observation ; éclairage : blanc froid
- Signalétique : code « LCZ-PC » et accès « L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 11 sur les murs nord et sud, 4 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3 studs de haut, 0.15 stud de saillie, Material SmoothPlastic, RGB 100, 70, 140 (violet désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 12.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material SmoothPlastic, RGB 190, 190, 195 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 235, 242, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 18, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#C084FC), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 180 (est-ouest) × 65 (nord-sud), soit 11700 studs²
- Hauteur sous plafond : 14
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (710, 570), coin sud-est en (890, 635)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -50 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -36
- Dessous de la dalle du niveau supérieur : Y = -26 ; dalle de 2 studs jusqu’à Y = -24
- Vide technique de 10 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 90 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (BADGE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE SAS-B2 — Sas Logistique & Matériel Est
Niveau -2 · secteur LCZ-TESTS · Logistique · accès L2

RÔLE
Sas matériel relié au Monte-charge Noyau B pour les caisses et cages Euclide.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Volume de sas : deux ouvertures sur des murs opposés, aucun cloisonnement intérieur, une guérite vitrée de contrôle sur un côté.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : vert olive (#A3E635) ; murs : Bardage métallique ondulé ou béton, bandes de signalisation vert olive, poteaux protégés en jaune/noir ; éclairage : projecteurs industriels
- Signalétique : code « SAS-B2 » et accès « L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 5 sur les murs nord et sud, 5 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Concrete, RGB 90, 110, 40 (vert olive désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 14.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : béton industriel, Material Concrete, RGB 150, 150, 145, allées peintes en jaune de 1 stud (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 248, 235, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 20, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#A3E635), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 75 (est-ouest) × 75 (nord-sud), soit 5625 studs²
- Hauteur sous plafond : 16
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1000, 425), coin sud-est en (1075, 500)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -50 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -34
- Dessous de la dalle du niveau supérieur : Y = -26 ; dalle de 2 studs jusqu’à Y = -24
- Vide technique de 8 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Salle traversée par le couloir : une ouverture sur chaque mur où arrive le couloir.

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE L-01 — Pacifique (type SCP-999 / 131)
Niveau -2 · secteur LEGER · Confinement léger (Safe) · accès L1-L2

RÔLE
Cellule vitrée chaleureuse et interactive pour anomalies pacifiques/explorables.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Cellule de confinement fermée occupant environ les deux tiers de la surface, séparée par un mur blindé épais (3 studs) d’un couloir de service / observation le long du mur d’entrée. Baie vitrée blindée dans ce mur pour l’observation. Sas d’entrée de la cellule (petit volume à deux portes) côté couloir de service. Sol de la cellule d’un seul tenant, sans recoin.
Pièces à cloisonner : 1 cellule de confinement, 1 couloir de service / observation, 1 sas d’entrée de la cellule.

AMBIANCE
- Couleur du secteur : jaune (#FACC15) ; murs : Béton gris clair, bande jaune de confinement, signalétique Safe, vitre d’observation blindée ; éclairage : blanc neutre
- Signalétique : code « L-01 » et accès « L1-L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 11 sur les murs nord et sud, 8 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Concrete, RGB 170, 140, 30 (jaune désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 18.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material Concrete, RGB 185, 182, 172 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 246, 230, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 24, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#FACC15), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 175 (est-ouest) × 135 (nord-sud), soit 23625 studs²
- Hauteur sous plafond : 20
- Murs : 2 à 3 studs d’épaisseur (3 à 4 studs, béton blindé) ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (45, 75), coin sud-est en (220, 210)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -50 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -30
- Dessous de la dalle du niveau supérieur : Y = -26 ; dalle de 2 studs jusqu’à Y = -24
- Vide technique de 4 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur est, centrée à 67 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (CONT), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE L-02 — Machine Raffinage (type SCP-914)
Niveau -2 · secteur LEGER · Confinement léger (Safe) · accès L2

RÔLE
Cabines Entrée/Sortie + sélecteur de réglage (Rough → Very Fine) pour cartes/objets.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Volume libre sans cloisonnement intérieur.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : jaune (#FACC15) ; murs : Béton gris clair, bande jaune de confinement, signalétique Safe, vitre d’observation blindée ; éclairage : blanc neutre
- Signalétique : code « L-02 » et accès « L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 11 sur les murs nord et sud, 9 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Concrete, RGB 170, 140, 30 (jaune désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 18.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material Concrete, RGB 185, 182, 172 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 246, 230, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 24, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#FACC15), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 175 (est-ouest) × 145 (nord-sud), soit 25375 studs²
- Hauteur sous plafond : 20
- Murs : 2 à 3 studs d’épaisseur (3 à 4 studs, béton blindé) ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (45, 225), coin sud-est en (220, 370)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -50 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -30
- Dessous de la dalle du niveau supérieur : Y = -26 ; dalle de 2 studs jusqu’à Y = -24
- Vide technique de 4 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur est, centrée à 72 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (CONT), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE L-03 — Coffre Objets Sûrs (500 / 714 / 1025)
Niveau -2 · secteur LEGER · Confinement léger (Safe) · accès L2

RÔLE
Casiers individuels blindés pour artefacts Sûrs et table d’examen.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Salle technique : allées parallèles de 4 à 6 studs entre des emplacements de baies, faux plancher, accès par une seule porte.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : jaune (#FACC15) ; murs : Béton gris clair, bande jaune de confinement, signalétique Safe, vitre d’observation blindée ; éclairage : blanc neutre
- Signalétique : code « L-03 » et accès « L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 11 sur les murs nord et sud, 9 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Concrete, RGB 170, 140, 30 (jaune désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 18.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material Concrete, RGB 185, 182, 172 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 246, 230, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 24, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#FACC15), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 175 (est-ouest) × 145 (nord-sud), soit 25375 studs²
- Hauteur sous plafond : 20
- Murs : 2 à 3 studs d’épaisseur (3 à 4 studs, béton blindé) ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (45, 385), coin sud-est en (220, 530)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -50 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -30
- Dessous de la dalle du niveau supérieur : Y = -26 ; dalle de 2 studs jusqu’à Y = -24
- Vide technique de 4 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur est, centrée à 72 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (CONT), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE L-04 — Enceinte Bio-Sûre & Botanique Légère
Niveau -2 · secteur LEGER · Confinement léger (Safe) · accès L2

RÔLE
Serre confinée pour végétaux/champignons anormaux non-létaux.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Cellule de confinement fermée occupant environ les deux tiers de la surface, séparée par un mur blindé épais (3 studs) d’un couloir de service / observation le long du mur d’entrée. Baie vitrée blindée dans ce mur pour l’observation. Sas d’entrée de la cellule (petit volume à deux portes) côté couloir de service. Sol de la cellule d’un seul tenant, sans recoin.
Pièces à cloisonner : 1 cellule de confinement, 1 couloir de service / observation, 1 sas d’entrée de la cellule.

AMBIANCE
- Couleur du secteur : jaune (#FACC15) ; murs : Béton gris clair, bande jaune de confinement, signalétique Safe, vitre d’observation blindée ; éclairage : blanc neutre
- Signalétique : code « L-04 » et accès « L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 11 sur les murs nord et sud, 9 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Concrete, RGB 170, 140, 30 (jaune désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 18.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material Concrete, RGB 185, 182, 172 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 246, 230, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 24, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#FACC15), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 175 (est-ouest) × 145 (nord-sud), soit 25375 studs²
- Hauteur sous plafond : 20
- Murs : 2 à 3 studs d’épaisseur (3 à 4 studs, béton blindé) ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (45, 545), coin sud-est en (220, 690)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -50 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -30
- Dessous de la dalle du niveau supérieur : Y = -26 ; dalle de 2 studs jusqu’à Y = -24
- Vide technique de 4 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur est, centrée à 72 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (CONT), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE L-05 — Distributeur & Fluide Anormal (294)
Niveau -2 · secteur LEGER · Confinement léger (Safe) · accès L1-L2

RÔLE
Alcôve sécurisée abritant un distributeur ou bassin fluide interactif.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Cellule de confinement fermée occupant environ les deux tiers de la surface, séparée par un mur blindé épais (3 studs) d’un couloir de service / observation le long du mur d’entrée. Baie vitrée blindée dans ce mur pour l’observation. Sas d’entrée de la cellule (petit volume à deux portes) côté couloir de service. Sol de la cellule d’un seul tenant, sans recoin.
Pièces à cloisonner : 1 cellule de confinement, 1 couloir de service / observation, 1 sas d’entrée de la cellule.

AMBIANCE
- Couleur du secteur : jaune (#FACC15) ; murs : Béton gris clair, bande jaune de confinement, signalétique Safe, vitre d’observation blindée ; éclairage : blanc neutre
- Signalétique : code « L-05 » et accès « L1-L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 10 sur les murs nord et sud, 8 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Concrete, RGB 170, 140, 30 (jaune désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 18.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material Concrete, RGB 185, 182, 172 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 246, 230, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 24, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#FACC15), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 165 (est-ouest) × 135 (nord-sud), soit 22275 studs²
- Hauteur sous plafond : 20
- Murs : 2 à 3 studs d’épaisseur (3 à 4 studs, béton blindé) ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (260, 75), coin sud-est en (425, 210)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -50 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -30
- Dessous de la dalle du niveau supérieur : Y = -26 ; dalle de 2 studs jusqu’à Y = -24
- Vide technique de 4 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur ouest, centrée à 67 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (CONT), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE L-06 — Chambre Sensorielle & Acoustique Sûre
Niveau -2 · secteur LEGER · Confinement léger (Safe) · accès L2

RÔLE
Enceinte acoustique/optique modulable pour anomalies sensorielles légères.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Cellule de confinement fermée occupant environ les deux tiers de la surface, séparée par un mur blindé épais (3 studs) d’un couloir de service / observation le long du mur d’entrée. Baie vitrée blindée dans ce mur pour l’observation. Sas d’entrée de la cellule (petit volume à deux portes) côté couloir de service. Sol de la cellule d’un seul tenant, sans recoin.
Pièces à cloisonner : 1 cellule de confinement, 1 couloir de service / observation, 1 sas d’entrée de la cellule.

AMBIANCE
- Couleur du secteur : jaune (#FACC15) ; murs : Béton gris clair, bande jaune de confinement, signalétique Safe, vitre d’observation blindée ; éclairage : blanc neutre
- Signalétique : code « L-06 » et accès « L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 10 sur les murs nord et sud, 9 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Concrete, RGB 170, 140, 30 (jaune désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 18.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material Concrete, RGB 185, 182, 172 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 246, 230, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 24, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#FACC15), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 165 (est-ouest) × 145 (nord-sud), soit 23925 studs²
- Hauteur sous plafond : 20
- Murs : 2 à 3 studs d’épaisseur (3 à 4 studs, béton blindé) ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (260, 545), coin sud-est en (425, 690)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -50 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -30
- Dessous de la dalle du niveau supérieur : Y = -26 ; dalle de 2 studs jusqu’à Y = -24
- Vide technique de 4 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur ouest, centrée à 72 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (CONT), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE M-01 — Masque Possessif (type SCP-035)
Niveau -2 · secteur MOYEN · Confinement moyen (Euclide) · accès L3

RÔLE
Vitrine blindée sous atmosphère contrôlée avec sas double et gaz neutralisant.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Volume libre sans cloisonnement intérieur.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : orange foncé (#FB923C) ; murs : Béton armé épais gris moyen, bandes d’alerte orange et noir autour des ouvertures, vitre blindée renforcée ; éclairage : blanc neutre, gyrophares orange au-dessus des portes
- Signalétique : code « M-01 » et accès « L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 9 sur les murs nord et sud, 8 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4.5 studs de haut, 0.15 stud de saillie, Material Concrete, RGB 150, 75, 25 (orange foncé désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 22.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material Concrete, RGB 150, 146, 138, zone de sécurité hachurée orange et noir de 4 studs devant la cellule (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 240, 220, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 28, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#FB923C), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 150 (est-ouest) × 135 (nord-sud), soit 20250 studs²
- Hauteur sous plafond : 24
- Murs : 2 à 3 studs d’épaisseur (3 à 4 studs, béton blindé) ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1155, 75), coin sud-est en (1305, 210)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -50 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -26
- Dessous de la dalle du niveau supérieur : Y = -26 ; dalle de 2 studs jusqu’à Y = -24
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur est, centrée à 67 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (CONT), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE M-02 — Sculpture Réactive (type SCP-173)
Niveau -2 · secteur MOYEN · Confinement moyen (Euclide) · accès L2-L3

RÔLE
Sas de nettoyage à 3 personnes + passerelle d’observation haute vitrée.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Cellule de confinement fermée occupant environ les deux tiers de la surface, séparée par un mur blindé épais (3 studs) d’un couloir de service / observation le long du mur d’entrée. Baie vitrée blindée dans ce mur pour l’observation. Sas d’entrée de la cellule (petit volume à deux portes) côté couloir de service. Sol de la cellule d’un seul tenant, sans recoin.
Pièces à cloisonner : 1 cellule de confinement, 1 couloir de service / observation, 1 sas d’entrée de la cellule.

AMBIANCE
- Couleur du secteur : orange foncé (#FB923C) ; murs : Béton armé épais gris moyen, bandes d’alerte orange et noir autour des ouvertures, vitre blindée renforcée ; éclairage : blanc neutre, gyrophares orange au-dessus des portes
- Signalétique : code « M-02 » et accès « L2-L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 11 sur les murs nord et sud, 9 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4.5 studs de haut, 0.15 stud de saillie, Material Concrete, RGB 150, 75, 25 (orange foncé désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 22.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material Concrete, RGB 150, 146, 138, zone de sécurité hachurée orange et noir de 4 studs devant la cellule (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 240, 220, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 28, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#FB923C), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 170 (est-ouest) × 145 (nord-sud), soit 24650 studs²
- Hauteur sous plafond : 24
- Murs : 2 à 3 studs d’épaisseur (3 à 4 studs, béton blindé) ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1345, 75), coin sud-est en (1515, 220)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -50 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -26
- Dessous de la dalle du niveau supérieur : Y = -26 ; dalle de 2 studs jusqu’à Y = -24
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur ouest, centrée à 67 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (CONT), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE M-03 — Espace Anormal (type SCP-3008 / Portails)
Niveau -2 · secteur MOYEN · Confinement moyen (Euclide) · accès L3

RÔLE
Porte/seuil d’anomalie spatiale stable de classe Euclide avec balises de retour.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Volume libre sans cloisonnement intérieur.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : orange foncé (#FB923C) ; murs : Béton armé épais gris moyen, bandes d’alerte orange et noir autour des ouvertures, vitre blindée renforcée ; éclairage : blanc neutre, gyrophares orange au-dessus des portes
- Signalétique : code « M-03 » et accès « L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 11 sur les murs nord et sud, 9 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4.5 studs de haut, 0.15 stud de saillie, Material Concrete, RGB 150, 75, 25 (orange foncé désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 22.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material Concrete, RGB 150, 146, 138, zone de sécurité hachurée orange et noir de 4 studs devant la cellule (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 240, 220, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 28, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#FB923C), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 170 (est-ouest) × 140 (nord-sud), soit 23800 studs²
- Hauteur sous plafond : 24
- Murs : 2 à 3 studs d’épaisseur (3 à 4 studs, béton blindé) ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1345, 235), coin sud-est en (1515, 375)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -50 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -26
- Dessous de la dalle du niveau supérieur : Y = -26 ; dalle de 2 studs jusqu’à Y = -24
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur ouest, centrée à 70 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (CONT), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE M-04 — Humanoïde Euclide (Cellule Surveillée)
Niveau -2 · secteur MOYEN · Confinement moyen (Euclide) · accès L2-L3

RÔLE
Quartier humanoïde moyen avec sas de fouille, interphone et verrou magnétique.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Cellule de confinement fermée occupant environ les deux tiers de la surface, séparée par un mur blindé épais (3 studs) d’un couloir de service / observation le long du mur d’entrée. Baie vitrée blindée dans ce mur pour l’observation. Sas d’entrée de la cellule (petit volume à deux portes) côté couloir de service. Sol de la cellule d’un seul tenant, sans recoin.
Pièces à cloisonner : 1 cellule de confinement, 1 couloir de service / observation, 1 sas d’entrée de la cellule.

AMBIANCE
- Couleur du secteur : orange foncé (#FB923C) ; murs : Béton armé épais gris moyen, bandes d’alerte orange et noir autour des ouvertures, vitre blindée renforcée ; éclairage : blanc neutre, gyrophares orange au-dessus des portes
- Signalétique : code « M-04 » et accès « L2-L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 11 sur les murs nord et sud, 9 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4.5 studs de haut, 0.15 stud de saillie, Material Concrete, RGB 150, 75, 25 (orange foncé désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 22.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material Concrete, RGB 150, 146, 138, zone de sécurité hachurée orange et noir de 4 studs devant la cellule (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 240, 220, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 28, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#FB923C), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 170 (est-ouest) × 140 (nord-sud), soit 23800 studs²
- Hauteur sous plafond : 24
- Murs : 2 à 3 studs d’épaisseur (3 à 4 studs, béton blindé) ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1345, 390), coin sud-est en (1515, 530)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -50 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -26
- Dessous de la dalle du niveau supérieur : Y = -26 ; dalle de 2 studs jusqu’à Y = -24
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur ouest, centrée à 70 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (CONT), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE M-05 — Entité Visuelle / Mémétique Moyenne
Niveau -2 · secteur MOYEN · Confinement moyen (Euclide) · accès L3

RÔLE
Filtres optiques et vitre polarisante pour anomalie cognitive/visuelle Euclide.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Cellule de confinement fermée occupant environ les deux tiers de la surface, séparée par un mur blindé épais (3 studs) d’un couloir de service / observation le long du mur d’entrée. Baie vitrée blindée dans ce mur pour l’observation. Sas d’entrée de la cellule (petit volume à deux portes) côté couloir de service. Sol de la cellule d’un seul tenant, sans recoin.
Pièces à cloisonner : 1 cellule de confinement, 1 couloir de service / observation, 1 sas d’entrée de la cellule.

AMBIANCE
- Couleur du secteur : orange foncé (#FB923C) ; murs : Béton armé épais gris moyen, bandes d’alerte orange et noir autour des ouvertures, vitre blindée renforcée ; éclairage : blanc neutre, gyrophares orange au-dessus des portes
- Signalétique : code « M-05 » et accès « L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 9 sur les murs nord et sud, 9 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4.5 studs de haut, 0.15 stud de saillie, Material Concrete, RGB 150, 75, 25 (orange foncé désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 22.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material Concrete, RGB 150, 146, 138, zone de sécurité hachurée orange et noir de 4 studs devant la cellule (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 240, 220, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 28, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#FB923C), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 150 (est-ouest) × 145 (nord-sud), soit 21750 studs²
- Hauteur sous plafond : 24
- Murs : 2 à 3 studs d’épaisseur (3 à 4 studs, béton blindé) ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1155, 545), coin sud-est en (1305, 690)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -50 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -26
- Dessous de la dalle du niveau supérieur : Y = -26 ; dalle de 2 studs jusqu’à Y = -24
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur est, centrée à 72 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (CONT), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE M-06 — Quarantaine Organique Euclide
Niveau -2 · secteur MOYEN · Confinement moyen (Euclide) · accès L3

RÔLE
Enceinte biologique Euclide sous pression négative avec sas combiné.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Bloc opératoire : salle d’opération fermée au centre, sas de lavage à l’entrée, petite salle de réveil attenante.
Pièces à cloisonner : 1 salle d’opération d’environ 25 × 25 studs, 1 sas de lavage, 1 salle de réveil.

AMBIANCE
- Couleur du secteur : orange foncé (#FB923C) ; murs : Béton armé épais gris moyen, bandes d’alerte orange et noir autour des ouvertures, vitre blindée renforcée ; éclairage : blanc neutre, gyrophares orange au-dessus des portes
- Signalétique : code « M-06 » et accès « L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 11 sur les murs nord et sud, 9 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4.5 studs de haut, 0.15 stud de saillie, Material Concrete, RGB 150, 75, 25 (orange foncé désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 22.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material Concrete, RGB 150, 146, 138, zone de sécurité hachurée orange et noir de 4 studs devant la cellule (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 240, 220, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 28, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#FB923C), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 170 (est-ouest) × 145 (nord-sud), soit 24650 studs²
- Hauteur sous plafond : 24
- Murs : 2 à 3 studs d’épaisseur (3 à 4 studs, béton blindé) ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1345, 545), coin sud-est en (1515, 690)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -50 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -26
- Dessous de la dalle du niveau supérieur : Y = -26 ; dalle de 2 studs jusqu’à Y = -24
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur ouest, centrée à 72 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (CONT), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE STO-2 — Réserve Matériel Tests & Cages Légères
Niveau -2 · Logistique · accès LOG-L2

RÔLE
Matériel de tests, combinaisons et caisses d’équipement pour les 2 ailes.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Entrepôt : grand volume libre sans poteau au centre, quai de chargement surélevé (1 à 2 studs) côté accès véhicules, petite pièce de bureau dans un angle.
Pièces à cloisonner : 1 grand volume de stockage + 1 bureau de quai d’environ 12 × 10 studs.

AMBIANCE
- Couleur du secteur : vert olive (#A3E635) ; murs : Bardage métallique ondulé ou béton, bandes de signalisation vert olive, poteaux protégés en jaune/noir ; éclairage : projecteurs industriels
- Signalétique : code « STO-2 » et accès « LOG-L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 14 sur les murs nord et sud, 9 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Concrete, RGB 90, 110, 40 (vert olive désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 14.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : béton industriel, Material Concrete, RGB 150, 150, 145, allées peintes en jaune de 1 stud (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 248, 235, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 20, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#A3E635), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 225 (est-ouest) × 145 (nord-sud), soit 32625 studs²
- Hauteur sous plafond : 16
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (265, 745), coin sud-est en (490, 890)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -50 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -34
- Dessous de la dalle du niveau supérieur : Y = -26 ; dalle de 2 studs jusqu’à Y = -24
- Vide technique de 8 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 112 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE MNT-2 — Maintenance & Réseau Sas Zone −2
Niveau -2 · Technique · accès ING-L2

RÔLE
Sous-tableau électrique, ventilation et accès conduits techniques de −2.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Salle de contrôle d’un seul volume ; estrade basse (1 stud) face à un mur d’écrans ; éventuelle baie vitrée donnant sur la zone surveillée.
Pièces à cloisonner : 1 salle de contrôle unique (pas de sous-pièce).

AMBIANCE
- Couleur du secteur : gris (#94A3B8) ; murs : Béton ou tôle gris neutre, marquages techniques, gaines et conduites apparentes le long des murs ; éclairage : néons blancs
- Signalétique : code « MNT-2 » et accès « ING-L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 12 sur les murs nord et sud, 9 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3 studs de haut, 0.15 stud de saillie, Material Metal, RGB 80, 86, 94 (gris désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 13.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material Metal (caillebotis) ou Concrete RGB 120, 120, 118 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 240, 245, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 19, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#94A3B8), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 195 (est-ouest) × 145 (nord-sud), soit 28275 studs²
- Hauteur sous plafond : 15
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (525, 745), coin sud-est en (720, 890)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -50 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -35
- Dessous de la dalle du niveau supérieur : Y = -26 ; dalle de 2 studs jusqu’à Y = -24
- Vide technique de 9 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 97 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE ESC-CD — Sas Réception Classe-D & Tri Expériences
Niveau -2 · Sécurité · accès L2

RÔLE
Zone tampon entre le Noyau D et les salles de tests : sert à fouiller, aligner et répartir les Classe-D descendus du CDC (−1) avant de les confier aux Scientifiques.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Volume de sas : deux ouvertures sur des murs opposés, aucun cloisonnement intérieur, une guérite vitrée de contrôle sur un côté.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : bleu (#60A5FA) ; murs : Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles ; éclairage : blanc froid, accents bleus
- Signalétique : code « ESC-CD » et accès « L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 12 sur les murs nord et sud, 9 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Metal, RGB 44, 72, 110 (bleu désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 13.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 225, 238, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 19, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#60A5FA), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 195 (est-ouest) × 145 (nord-sud), soit 28275 studs²
- Hauteur sous plafond : 15
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (880, 745), coin sud-est en (1075, 890)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -50 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -35
- Dessous de la dalle du niveau supérieur : Y = -26 ; dalle de 2 studs jusqu’à Y = -24
- Vide technique de 9 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 97 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (BADGE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE LAB-2 — Labo Analyse Bio & Rapports −2
Niveau -2 · Recherche · accès L2

RÔLE
Autopsie légère, prélèvements après test et centralisation des dossiers −2.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Salle de soins : grand volume avec des boxes séparés par des cloisons basses ; une pièce fermée pour la réserve de matériel.
Pièces à cloisonner : 8 boxes de soins d’environ 10 × 10 studs + 1 réserve fermée.

AMBIANCE
- Couleur du secteur : violet (#C084FC) ; murs : Panneaux blancs ou gris clair, bandeau violet, grandes vitres d’observation ; éclairage : blanc froid
- Signalétique : code « LAB-2 » et accès « L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 13 sur les murs nord et sud, 9 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3 studs de haut, 0.15 stud de saillie, Material SmoothPlastic, RGB 100, 70, 140 (violet désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 13.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material SmoothPlastic, RGB 190, 190, 195 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 235, 242, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 19, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#C084FC), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 215 (est-ouest) × 145 (nord-sud), soit 31175 studs²
- Hauteur sous plafond : 15
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1105, 745), coin sud-est en (1320, 890)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -50 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -35
- Dessous de la dalle du niveau supérieur : Y = -26 ; dalle de 2 studs jusqu’à Y = -24
- Vide technique de 9 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 107 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (BADGE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

## Niveau -3

```text
SALLE MED-3 — Infirmerie Lourde & Décontamination −3
Niveau -3 · secteur HCZ-SOUTIEN · Médical · accès MED-L4

RÔLE
Traumatologie lourde MTF, soins Hazmat et sas de stérilisation biologique.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Salle de soins : grand volume avec des boxes séparés par des cloisons basses ; une pièce fermée pour la réserve de matériel.
Pièces à cloisonner : 8 boxes de soins d’environ 10 × 10 studs + 1 réserve fermée.

AMBIANCE
- Couleur du secteur : turquoise (#2DD4BF) ; murs : Panneaux lisses blancs lavables, bandeau turquoise, angles arrondis, cloisons vitrées entre les espaces de soin ; éclairage : blanc neutre très lumineux
- Signalétique : code « MED-3 » et accès « MED-L4 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 10 sur les murs nord et sud, 6 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3 studs de haut, 0.15 stud de saillie, Material SmoothPlastic, RGB 30, 130, 120 (turquoise désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 12.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material SmoothPlastic, RGB 215, 225, 222, sans joint (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 245, 252, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 18, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#2DD4BF), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 155 (est-ouest) × 95 (nord-sud), soit 14725 studs²
- Hauteur sous plafond : 14
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (525, 165), coin sud-est en (680, 260)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -80 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -66
- Dessous de la dalle du niveau supérieur : Y = -52 ; dalle de 2 studs jusqu’à Y = -50
- Vide technique de 14 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur sud, centrée à 35 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (MED), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE TAC-3 — Bastion MTF & Armurerie Lourde −3
Niveau -3 · secteur HCZ-SOUTIEN · Sécurité · accès L4

RÔLE
Armurerie lourde MTF (boucliers, fusils lourds, kits de reconfinement Keter) sur Noyau C.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Armurerie : zone de distribution derrière un comptoir grillagé près de l’entrée, réserve fermée à l’arrière (murs renforcés), une seule porte vers la réserve.
Pièces à cloisonner : 1 zone de distribution + 1 réserve fermée aux murs renforcés.

AMBIANCE
- Couleur du secteur : bleu (#60A5FA) ; murs : Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles ; éclairage : blanc froid, accents bleus
- Signalétique : code « TAC-3 » et accès « L4 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 13 sur les murs nord et sud, 6 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Metal, RGB 44, 72, 110 (bleu désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 14.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 225, 238, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 20, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#60A5FA), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 200 (est-ouest) × 100 (nord-sud), soit 20000 studs²
- Hauteur sous plafond : 16
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (700, 120), coin sud-est en (900, 220)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -80 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -64
- Dessous de la dalle du niveau supérieur : Y = -52 ; dalle de 2 studs jusqu’à Y = -50
- Vide technique de 12 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur sud, centrée à 100 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (SECURE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE LOCK-3 — Poste Contrôle Lockdown & Alerte Keter
Niveau -3 · secteur HCZ-SOUTIEN · Sécurité · accès L4

RÔLE
Poste de confinement d’urgence −3 : sert à fermer les lourdes portes blast des ailes Keter Ouest ou Est lors d’une brèche.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Salle de contrôle d’un seul volume ; estrade basse (1 stud) face à un mur d’écrans ; éventuelle baie vitrée donnant sur la zone surveillée.
Pièces à cloisonner : 1 salle de contrôle unique (pas de sous-pièce).

AMBIANCE
- Couleur du secteur : bleu (#60A5FA) ; murs : Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles ; éclairage : blanc froid, accents bleus
- Signalétique : code « LOCK-3 » et accès « L4 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 10 sur les murs nord et sud, 6 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Metal, RGB 44, 72, 110 (bleu désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 12.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 225, 238, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 18, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#60A5FA), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 155 (est-ouest) × 95 (nord-sud), soit 14725 studs²
- Hauteur sous plafond : 14
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (920, 165), coin sud-est en (1075, 260)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -80 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -66
- Dessous de la dalle du niveau supérieur : Y = -52 ; dalle de 2 studs jusqu’à Y = -50
- Vide technique de 14 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur sud, centrée à 115 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (SECURE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE TST-3 — Arène Cross-Test Lourd & Reconfinement
Niveau -3 · Recherche · accès L4

RÔLE
Grande arène de Cross-Test Keter et de capture : sert à conduire des tests majeurs validés par O5/Direction ou à attirer et reconfiner une anomalie lourde en fuite.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Arène : très grand volume sur toute la hauteur, galerie d’observation vitrée en hauteur sur un côté, accès par sas blindé.
Pièces à cloisonner : 1 arène, 1 galerie d’observation en hauteur, 1 sas d’accès.

AMBIANCE
- Couleur du secteur : violet (#C084FC) ; murs : Panneaux blancs ou gris clair, bandeau violet, grandes vitres d’observation ; éclairage : blanc froid
- Signalétique : code « TST-3 » et accès « L4 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 21 sur les murs nord et sud, 6 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3 studs de haut, 0.15 stud de saillie, Material SmoothPlastic, RGB 100, 70, 140 (violet désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 22.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material SmoothPlastic, RGB 190, 190, 195 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 235, 242, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 28, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#C084FC), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 330 (est-ouest) × 100 (nord-sud), soit 33000 studs²
- Hauteur sous plafond : 24
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (635, 345), coin sud-est en (965, 445)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -80 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -56
- Dessous de la dalle du niveau supérieur : Y = -52 ; dalle de 2 studs jusqu’à Y = -50
- Vide technique de 4 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 165 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (SECURE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE MNT-3 — Contrôle Réacteur & Délestage
Niveau -3 · secteur REACTEUR · Logistique · accès ING-L3

RÔLE
Salle de contrôle du Réacteur : sert à réguler l’énergie du Site Foxtrot, couper certains étages en urgence ou rétablir le courant après un Blackout.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Salle de contrôle d’un seul volume ; estrade basse (1 stud) face à un mur d’écrans ; éventuelle baie vitrée donnant sur la zone surveillée.
Pièces à cloisonner : 1 salle de contrôle unique (pas de sous-pièce).

AMBIANCE
- Couleur du secteur : vert olive (#A3E635) ; murs : Bardage métallique ondulé ou béton, bandes de signalisation vert olive, poteaux protégés en jaune/noir ; éclairage : projecteurs industriels
- Signalétique : code « MNT-3 » et accès « ING-L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 7 sur les murs nord et sud, 8 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Concrete, RGB 90, 110, 40 (vert olive désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 13.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : béton industriel, Material Concrete, RGB 150, 150, 145, allées peintes en jaune de 1 stud (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 248, 235, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 19, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#A3E635), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 115 (est-ouest) × 120 (nord-sud), soit 13800 studs²
- Hauteur sous plafond : 15
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (505, 490), coin sud-est en (620, 610)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -80 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -65
- Dessous de la dalle du niveau supérieur : Y = -52 ; dalle de 2 studs jusqu’à Y = -50
- Vide technique de 13 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 55 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE REAC-3 — Cœur Réacteur Principal & Turbines
Niveau -3 · secteur REACTEUR · Technique · accès ING-L3

RÔLE
Cœur énergétique du complexe : cible centrale de sabotage (couper l’alimentation met les cellules Keter sous tension de secours) et champ de bataille majeur.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Salle du réacteur : grand puits central circulaire sur toute la hauteur, coursive périphérique surélevée, salle de contrôle vitrée sur un côté.
Pièces à cloisonner : 1 puits du réacteur, 1 coursive périphérique, 1 salle de contrôle vitrée.

AMBIANCE
- Couleur du secteur : gris (#94A3B8) ; murs : Béton ou tôle gris neutre, marquages techniques, gaines et conduites apparentes le long des murs ; éclairage : néons blancs
- Signalétique : code « REAC-3 » et accès « ING-L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 21 sur les murs nord et sud, 8 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3 studs de haut, 0.15 stud de saillie, Material Metal, RGB 80, 86, 94 (gris désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 26.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material Metal (caillebotis) ou Concrete RGB 120, 120, 118 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 240, 245, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 32, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#94A3B8), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 330 (est-ouest) × 135 (nord-sud), soit 44550 studs²
- Hauteur sous plafond : 28
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (635, 485), coin sud-est en (965, 620)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -80 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -52
- Dessous de la dalle du niveau supérieur : Y = -52 ; dalle de 2 studs jusqu’à Y = -50
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur sud, centrée à 165 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE GEN-3 — Générateurs Secours & Batteries
Niveau -3 · secteur REACTEUR · Technique · accès ING

RÔLE
Générateurs diesel/batteries : sert aux Ingénieurs à maintenir l’éclairage d’urgence et les sas vitaux si REAC-3 tombe.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Salle technique : allées parallèles de 4 à 6 studs entre des emplacements de baies, faux plancher, accès par une seule porte.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : gris (#94A3B8) ; murs : Béton ou tôle gris neutre, marquages techniques, gaines et conduites apparentes le long des murs ; éclairage : néons blancs
- Signalétique : code « GEN-3 » et accès « ING » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 7 sur les murs nord et sud, 8 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3 studs de haut, 0.15 stud de saillie, Material Metal, RGB 80, 86, 94 (gris désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 14.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material Metal (caillebotis) ou Concrete RGB 120, 120, 118 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 240, 245, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 20, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#94A3B8), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 115 (est-ouest) × 120 (nord-sud), soit 13800 studs²
- Hauteur sous plafond : 16
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (980, 490), coin sud-est en (1095, 610)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -80 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -64
- Dessous de la dalle du niveau supérieur : Y = -52 ; dalle de 2 studs jusqu’à Y = -50
- Vide technique de 12 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 55 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE H-01 — Cellule Aveugle (type SCP-096)
Niveau -3 · secteur KETER-OUEST · Confinement lourd (Keter) · accès L4

RÔLE
ZÉRO vitre directe ! Cube d’acier opaque + double sas anti-regard + capteurs de mouvement.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Volume libre sans cloisonnement intérieur.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : rouge (#F87171) ; murs : Béton blindé très épais gris foncé, bandes rouges et noires, plaques d’acier rivetées autour des portes, aucune vitre directe (caméras uniquement ou vitre multi-couches) ; éclairage : éclairage rouge d’alerte et blanc faible
- Signalétique : code « H-01 » et accès « L4 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 11 sur les murs nord et sud, 8 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 5 studs de haut, 0.15 stud de saillie, Material Metal, RGB 120, 30, 30 (rouge désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 26.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 60, 60, 62 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 225, 215, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 32, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#F87171), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 175 (est-ouest) × 135 (nord-sud), soit 23625 studs²
- Hauteur sous plafond : 28
- Murs : 2 à 3 studs d’épaisseur (3 à 4 studs, béton blindé) ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (45, 75), coin sud-est en (220, 210)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -80 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -52
- Dessous de la dalle du niveau supérieur : Y = -52 ; dalle de 2 studs jusqu’à Y = -50
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur est, centrée à 67 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (CONT), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE H-02 — Quartier Chirurgical (type SCP-049)
Niveau -3 · secteur KETER-OUEST · Confinement lourd (Keter) · accès L4

RÔLE
Cellule humanoïde + table d’opération vitrée + sas d’isolement 049-2.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Bloc opératoire : salle d’opération fermée au centre, sas de lavage à l’entrée, petite salle de réveil attenante.
Pièces à cloisonner : 1 salle d’opération d’environ 25 × 25 studs, 1 sas de lavage, 1 salle de réveil.

AMBIANCE
- Couleur du secteur : rouge (#F87171) ; murs : Béton blindé très épais gris foncé, bandes rouges et noires, plaques d’acier rivetées autour des portes, aucune vitre directe (caméras uniquement ou vitre multi-couches) ; éclairage : éclairage rouge d’alerte et blanc faible
- Signalétique : code « H-02 » et accès « L4 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 11 sur les murs nord et sud, 9 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 5 studs de haut, 0.15 stud de saillie, Material Metal, RGB 120, 30, 30 (rouge désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 26.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 60, 60, 62 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 225, 215, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 32, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#F87171), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 175 (est-ouest) × 145 (nord-sud), soit 25375 studs²
- Hauteur sous plafond : 28
- Murs : 2 à 3 studs d’épaisseur (3 à 4 studs, béton blindé) ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (45, 225), coin sud-est en (220, 370)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -80 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -52
- Dessous de la dalle du niveau supérieur : Y = -52 ; dalle de 2 studs jusqu’à Y = -50
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur est, centrée à 72 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (CONT), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE H-03 — Cube Isolé (type SCP-106)
Niveau -3 · secteur KETER-OUEST · Confinement lourd (Keter) · accès L4

RÔLE
Cube magnétique suspendu sur électro-aimants + passerelle + console de rappel.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Volume libre sans cloisonnement intérieur.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : rouge (#F87171) ; murs : Béton blindé très épais gris foncé, bandes rouges et noires, plaques d’acier rivetées autour des portes, aucune vitre directe (caméras uniquement ou vitre multi-couches) ; éclairage : éclairage rouge d’alerte et blanc faible
- Signalétique : code « H-03 » et accès « L4 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 11 sur les murs nord et sud, 9 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 5 studs de haut, 0.15 stud de saillie, Material Metal, RGB 120, 30, 30 (rouge désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 26.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 60, 60, 62 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 225, 215, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 32, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#F87171), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 175 (est-ouest) × 145 (nord-sud), soit 25375 studs²
- Hauteur sous plafond : 28
- Murs : 2 à 3 studs d’épaisseur (3 à 4 studs, béton blindé) ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (45, 385), coin sud-est en (220, 530)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -80 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -52
- Dessous de la dalle du niveau supérieur : Y = -52 ; dalle de 2 studs jusqu’à Y = -50
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur est, centrée à 72 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (CONT), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE H-04 — Chambre Cryo & Thermique Lourde
Niveau -3 · secteur KETER-OUEST · Confinement lourd (Keter) · accès L3-L4

RÔLE
Enceinte cryogénique directement couplée au refroidissement du Réacteur.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Cellule de confinement fermée occupant environ les deux tiers de la surface, séparée par un mur blindé épais (3 studs) d’un couloir de service / observation le long du mur d’entrée. Baie vitrée blindée dans ce mur pour l’observation. Sas d’entrée de la cellule (petit volume à deux portes) côté couloir de service. Sol de la cellule d’un seul tenant, sans recoin.
Pièces à cloisonner : 1 cellule de confinement, 1 couloir de service / observation, 1 sas d’entrée de la cellule.

AMBIANCE
- Couleur du secteur : rouge (#F87171) ; murs : Béton blindé très épais gris foncé, bandes rouges et noires, plaques d’acier rivetées autour des portes, aucune vitre directe (caméras uniquement ou vitre multi-couches) ; éclairage : éclairage rouge d’alerte et blanc faible
- Signalétique : code « H-04 » et accès « L3-L4 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 11 sur les murs nord et sud, 9 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 5 studs de haut, 0.15 stud de saillie, Material Metal, RGB 120, 30, 30 (rouge désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 26.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 60, 60, 62 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 225, 215, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 32, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#F87171), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 175 (est-ouest) × 145 (nord-sud), soit 25375 studs²
- Hauteur sous plafond : 28
- Murs : 2 à 3 studs d’épaisseur (3 à 4 studs, béton blindé) ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (45, 545), coin sud-est en (220, 690)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -80 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -52
- Dessous de la dalle du niveau supérieur : Y = -52 ; dalle de 2 studs jusqu’à Y = -50
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur est, centrée à 72 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (CONT), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE H-05 — Ruche & Pathogène Lourd (008/610)
Niveau -3 · secteur KETER-OUEST · Confinement lourd (Keter) · accès L4

RÔLE
Enceinte biologique L4 avec incinérateur d’urgence et double sas pressurisé.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Cellule de confinement fermée occupant environ les deux tiers de la surface, séparée par un mur blindé épais (3 studs) d’un couloir de service / observation le long du mur d’entrée. Baie vitrée blindée dans ce mur pour l’observation. Sas d’entrée de la cellule (petit volume à deux portes) côté couloir de service. Sol de la cellule d’un seul tenant, sans recoin.
Pièces à cloisonner : 1 cellule de confinement, 1 couloir de service / observation, 1 sas d’entrée de la cellule.

AMBIANCE
- Couleur du secteur : rouge (#F87171) ; murs : Béton blindé très épais gris foncé, bandes rouges et noires, plaques d’acier rivetées autour des portes, aucune vitre directe (caméras uniquement ou vitre multi-couches) ; éclairage : éclairage rouge d’alerte et blanc faible
- Signalétique : code « H-05 » et accès « L4 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 10 sur les murs nord et sud, 9 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 5 studs de haut, 0.15 stud de saillie, Material Metal, RGB 120, 30, 30 (rouge désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 26.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 60, 60, 62 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 225, 215, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 32, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#F87171), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 165 (est-ouest) × 145 (nord-sud), soit 23925 studs²
- Hauteur sous plafond : 28
- Murs : 2 à 3 studs d’épaisseur (3 à 4 studs, béton blindé) ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (260, 545), coin sud-est en (425, 690)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -80 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -52
- Dessous de la dalle du niveau supérieur : Y = -52 ; dalle de 2 studs jusqu’à Y = -50
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur ouest, centrée à 72 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (CONT), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE H-06 — Cage Faraday IA Isolée (079)
Niveau -3 · secteur KETER-EST · Confinement lourd (Keter) · accès L4

RÔLE
Serveur ancien isolé du réseau ; pont câble débrayable manuellement.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Salle technique : allées parallèles de 4 à 6 studs entre des emplacements de baies, faux plancher, accès par une seule porte.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : rouge (#F87171) ; murs : Béton blindé très épais gris foncé, bandes rouges et noires, plaques d’acier rivetées autour des portes, aucune vitre directe (caméras uniquement ou vitre multi-couches) ; éclairage : éclairage rouge d’alerte et blanc faible
- Signalétique : code « H-06 » et accès « L4 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 9 sur les murs nord et sud, 8 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 5 studs de haut, 0.15 stud de saillie, Material Metal, RGB 120, 30, 30 (rouge désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 26.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 60, 60, 62 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 225, 215, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 32, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#F87171), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 150 (est-ouest) × 135 (nord-sud), soit 20250 studs²
- Hauteur sous plafond : 28
- Murs : 2 à 3 studs d’épaisseur (3 à 4 studs, béton blindé) ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1155, 75), coin sud-est en (1305, 210)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -80 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -52
- Dessous de la dalle du niveau supérieur : Y = -52 ; dalle de 2 studs jusqu’à Y = -50
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur est, centrée à 67 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (CONT), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE H-07 — Cuve Blindée Keter Majeur (682)
Niveau -3 · secteur KETER-EST · Confinement lourd (Keter) · accès L4-L5

RÔLE
Fosse d’acide/béton armé + passerelle supérieure + vannes d’inondation.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Volume libre sans cloisonnement intérieur.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : rouge (#F87171) ; murs : Béton blindé très épais gris foncé, bandes rouges et noires, plaques d’acier rivetées autour des portes, aucune vitre directe (caméras uniquement ou vitre multi-couches) ; éclairage : éclairage rouge d’alerte et blanc faible
- Signalétique : code « H-07 » et accès « L4-L5 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 11 sur les murs nord et sud, 9 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 5 studs de haut, 0.15 stud de saillie, Material Metal, RGB 120, 30, 30 (rouge désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 26.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 60, 60, 62 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 225, 215, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 32, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#F87171), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 170 (est-ouest) × 145 (nord-sud), soit 24650 studs²
- Hauteur sous plafond : 28
- Murs : 2 à 3 studs d’épaisseur (3 à 4 studs, béton blindé) ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1345, 75), coin sud-est en (1515, 220)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -80 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -52
- Dessous de la dalle du niveau supérieur : Y = -52 ; dalle de 2 studs jusqu’à Y = -50
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur ouest, centrée à 67 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (CONT), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE H-08 — Enceinte Chimique / Pression
Niveau -3 · secteur KETER-EST · Confinement lourd (Keter) · accès L3-L4

RÔLE
Chambre pressurisée à gaz neutre avec sas de décompression.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Cellule de confinement fermée occupant environ les deux tiers de la surface, séparée par un mur blindé épais (3 studs) d’un couloir de service / observation le long du mur d’entrée. Baie vitrée blindée dans ce mur pour l’observation. Sas d’entrée de la cellule (petit volume à deux portes) côté couloir de service. Sol de la cellule d’un seul tenant, sans recoin.
Pièces à cloisonner : 1 cellule de confinement, 1 couloir de service / observation, 1 sas d’entrée de la cellule.

AMBIANCE
- Couleur du secteur : rouge (#F87171) ; murs : Béton blindé très épais gris foncé, bandes rouges et noires, plaques d’acier rivetées autour des portes, aucune vitre directe (caméras uniquement ou vitre multi-couches) ; éclairage : éclairage rouge d’alerte et blanc faible
- Signalétique : code « H-08 » et accès « L3-L4 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 11 sur les murs nord et sud, 9 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 5 studs de haut, 0.15 stud de saillie, Material Metal, RGB 120, 30, 30 (rouge désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 26.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 60, 60, 62 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 225, 215, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 32, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#F87171), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 170 (est-ouest) × 140 (nord-sud), soit 23800 studs²
- Hauteur sous plafond : 28
- Murs : 2 à 3 studs d’épaisseur (3 à 4 studs, béton blindé) ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1345, 235), coin sud-est en (1515, 375)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -80 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -52
- Dessous de la dalle du niveau supérieur : Y = -52 ; dalle de 2 studs jusqu’à Y = -50
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur ouest, centrée à 70 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (CONT), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE H-09 — Fosse Sombre Acoustique (939)
Niveau -3 · secteur KETER-EST · Confinement lourd (Keter) · accès L4

RÔLE
Enceinte sombre insonorisée à plusieurs niveaux avec capteurs sonores.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Cellule de confinement fermée occupant environ les deux tiers de la surface, séparée par un mur blindé épais (3 studs) d’un couloir de service / observation le long du mur d’entrée. Baie vitrée blindée dans ce mur pour l’observation. Sas d’entrée de la cellule (petit volume à deux portes) côté couloir de service. Sol de la cellule d’un seul tenant, sans recoin.
Pièces à cloisonner : 1 cellule de confinement, 1 couloir de service / observation, 1 sas d’entrée de la cellule.

AMBIANCE
- Couleur du secteur : rouge (#F87171) ; murs : Béton blindé très épais gris foncé, bandes rouges et noires, plaques d’acier rivetées autour des portes, aucune vitre directe (caméras uniquement ou vitre multi-couches) ; éclairage : éclairage rouge d’alerte et blanc faible
- Signalétique : code « H-09 » et accès « L4 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 11 sur les murs nord et sud, 9 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 5 studs de haut, 0.15 stud de saillie, Material Metal, RGB 120, 30, 30 (rouge désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 26.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 60, 60, 62 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 225, 215, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 32, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#F87171), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 170 (est-ouest) × 140 (nord-sud), soit 23800 studs²
- Hauteur sous plafond : 28
- Murs : 2 à 3 studs d’épaisseur (3 à 4 studs, béton blindé) ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1345, 390), coin sud-est en (1515, 530)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -80 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -52
- Dessous de la dalle du niveau supérieur : Y = -52 ; dalle de 2 studs jusqu’à Y = -50
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur ouest, centrée à 70 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (CONT), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE H-10 — Anomalie Spatiale [Hook MS]
Niveau -3 · secteur KETER-EST · Extension future · accès L4 / MS

RÔLE
Faille dimensionnelle stabilisée (futur portail Main du Serpent).

CE QU’ON Y TROUVE (organisation, sans mobilier)
Volume libre sans cloisonnement intérieur.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : violet (#C084FC) ; murs : Emplacement réservé : murs bruts sans finition ; éclairage : à définir
- Signalétique : code « H-10 » et accès « L4 / MS » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 11 sur les murs nord et sud, 9 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Pas de soubassement ni de filet : le mur descend jusqu’à la plinthe
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 20.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material Concrete brut (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 255, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 26, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#C084FC), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 170 (est-ouest) × 145 (nord-sud), soit 24650 studs²
- Hauteur sous plafond : 22
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1345, 545), coin sud-est en (1515, 690)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -80 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -58
- Dessous de la dalle du niveau supérieur : Y = -52 ; dalle de 2 studs jusqu’à Y = -50
- Vide technique de 6 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Aucune porte calculée (emplacement réservé).

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE EAUX-3 — Traitement Eaux & Égouts Profonds [IC]
Niveau -3 · Technique · accès ING

RÔLE
Égouts profonds reliés à Surface DRAIN : sert à la maintenance des pompes et constituera l’axe d’infiltration souterrain de l’Insurrection du Chaos.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Local technique : grand volume avec passages techniques le long des murs, plafond haut pour les conduites, caillebotis en mezzanine possible.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : gris (#94A3B8) ; murs : Béton ou tôle gris neutre, marquages techniques, gaines et conduites apparentes le long des murs ; éclairage : néons blancs
- Signalétique : code « EAUX-3 » et accès « ING » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 14 sur les murs nord et sud, 9 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3 studs de haut, 0.15 stud de saillie, Material Metal, RGB 80, 86, 94 (gris désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 18.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material Metal (caillebotis) ou Concrete RGB 120, 120, 118 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 240, 245, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 24, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#94A3B8), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 225 (est-ouest) × 145 (nord-sud), soit 32625 studs²
- Hauteur sous plafond : 20
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (265, 745), coin sud-est en (490, 890)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -80 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -60
- Dessous de la dalle du niveau supérieur : Y = -52 ; dalle de 2 studs jusqu’à Y = -50
- Vide technique de 8 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 112 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE GEO-3 — Station Géothermique & Refroidissement
Niveau -3 · Logistique · accès ING

RÔLE
Circuit secondaire de refroidissement entretenu par les Ingénieurs.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Local technique : grand volume avec passages techniques le long des murs, plafond haut pour les conduites, caillebotis en mezzanine possible.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : vert olive (#A3E635) ; murs : Bardage métallique ondulé ou béton, bandes de signalisation vert olive, poteaux protégés en jaune/noir ; éclairage : projecteurs industriels
- Signalétique : code « GEO-3 » et accès « ING » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 12 sur les murs nord et sud, 9 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Concrete, RGB 90, 110, 40 (vert olive désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 16.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : béton industriel, Material Concrete, RGB 150, 150, 145, allées peintes en jaune de 1 stud (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 248, 235, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 22, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#A3E635), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 195 (est-ouest) × 145 (nord-sud), soit 28275 studs²
- Hauteur sous plafond : 18
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (525, 745), coin sud-est en (720, 890)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -80 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -62
- Dessous de la dalle du niveau supérieur : Y = -52 ; dalle de 2 studs jusqu’à Y = -50
- Vide technique de 10 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 97 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE TUN-3 — Tunnel d’Évacuation Secours Profond
Niveau -3 · Administration / Personnel · accès L3

RÔLE
Couloir blindé de repli vers le Noyau D ou vers le Bunker Ogive.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Bunker : grand volume aux murs épais (4 studs), plafond bas renforcé, une seule entrée en chicane, bloc sanitaires fermé.
Pièces à cloisonner : 1 grand abri + 1 bloc sanitaires + 1 réserve.

AMBIANCE
- Couleur du secteur : vert sapin (#52B788) ; murs : Murs lisses beige clair ou blanc cassé, plinthes et bandeau à hauteur des yeux en vert sapin, cloisons vitrées possibles entre les bureaux ; éclairage : lumière chaude et uniforme
- Signalétique : code « TUN-3 » et accès « L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 12 sur les murs nord et sud, 9 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3.5 studs de haut, 0.15 stud de saillie, Material SmoothPlastic, RGB 62, 120, 84 (vert sapin désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 14.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : dalles 6 × 6 studs, Material Slate, RGB 170, 165, 155, joints 0.1 stud RGB 120, 116, 108 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 236, 210, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 20, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#52B788), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 195 (est-ouest) × 145 (nord-sud), soit 28275 studs²
- Hauteur sous plafond : 16
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (880, 745), coin sud-est en (1075, 890)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -80 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -64
- Dessous de la dalle du niveau supérieur : Y = -52 ; dalle de 2 studs jusqu’à Y = -50
- Vide technique de 12 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 97 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (SECURE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE OGIVE — Bunker Commandement & Ogive Alpha (L5)
Niveau -3 · Sécurité · accès L5

RÔLE
Salle finale Code Noir : sert au Directeur et Chef Sécu (double clé L5) pour déclencher l’Ogive Alpha en cas de brèche incontrôlable.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Bunker : grand volume aux murs épais (4 studs), plafond bas renforcé, une seule entrée en chicane, bloc sanitaires fermé.
Pièces à cloisonner : 1 grand abri + 1 bloc sanitaires + 1 réserve.

AMBIANCE
- Couleur du secteur : bleu (#60A5FA) ; murs : Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles ; éclairage : blanc froid, accents bleus
- Signalétique : code « OGIVE » et accès « L5 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 13 sur les murs nord et sud, 9 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Metal, RGB 44, 72, 110 (bleu désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 16.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 225, 238, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 22, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#60A5FA), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 215 (est-ouest) × 145 (nord-sud), soit 31175 studs²
- Hauteur sous plafond : 18
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1105, 745), coin sud-est en (1320, 890)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = -80 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = -62
- Dessous de la dalle du niveau supérieur : Y = -52 ; dalle de 2 studs jusqu’à Y = -50
- Vide technique de 10 studs entre le plafond de la salle et la dalle : le fermer par le plafond de la salle, ne jamais monter les murs plus haut que la dalle
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 107 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (SECURE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

## Complexe MTF

```text
SALLE VERS GATE B — Autoroute Est ← Site Foxtrot (150 st)
Complexe MTF (extérieur) · Surface · accès L2

RÔLE
Connexion routière directe vers Gate B (Site Foxtrot) : permet aux blindés MTF et convois VIP O5 de rejoindre l’enceinte principale en 15–20 secondes.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Volume libre sans cloisonnement intérieur.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : bleu ciel (#7DD3FC) ; murs : Béton extérieur gris, bardage métallique, merlons de sacs de sable ou murs anti-souffle près des accès ; éclairage : projecteurs extérieurs
- Signalétique : code « VERS GATE B » et accès « L2 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 9 sur les murs nord et sud, 5 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Concrete, RGB 70, 100, 120 (bleu ciel désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 16.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material Asphalt ou Concrete RGB 120, 120, 118 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 245, 230, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 22, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#7DD3FC), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 145 (est-ouest) × 85 (nord-sud), soit 12325 studs²
- Hauteur sous plafond : 18
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (30, 345), coin sud-est en (175, 430)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = 18
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur sud, centrée à 72 studs du coin ouest : modèle « Porte à poignée 5 × 7.5 studs » (BADGE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE MIR-F1 — Mirador N-O FOB
Complexe MTF (extérieur) · Sécurité · accès L3

RÔLE
Tour de guet surveillant l’approche depuis Gate B et le périmètre Nord.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Tour de guet : base fermée avec escalier ou échelle, plateforme d’observation en hauteur ouverte sur les quatre côtés par des baies, garde-corps.
Pièces à cloisonner : 1 base fermée + 1 plateforme haute.

AMBIANCE
- Couleur du secteur : bleu (#60A5FA) ; murs : Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles ; éclairage : blanc froid, accents bleus
- Signalétique : code « MIR-F1 » et accès « L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 4 sur les murs nord et sud, 4 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Metal, RGB 44, 72, 110 (bleu désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 26.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 225, 238, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 32, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#60A5FA), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 58 (est-ouest) × 58 (nord-sud), soit 3364 studs²
- Hauteur sous plafond : 28
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (215, 105), coin sud-est en (273, 163)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = 28
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur sud, centrée à 29 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (SECURE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE MIR-F2 — Mirador S-O FOB
Complexe MTF (extérieur) · Sécurité · accès L3

RÔLE
Tour de guet Sud couvrant la route et le Générateur FOB.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Tour de guet : base fermée avec escalier ou échelle, plateforme d’observation en hauteur ouverte sur les quatre côtés par des baies, garde-corps.
Pièces à cloisonner : 1 base fermée + 1 plateforme haute.

AMBIANCE
- Couleur du secteur : bleu (#60A5FA) ; murs : Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles ; éclairage : blanc froid, accents bleus
- Signalétique : code « MIR-F2 » et accès « L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 4 sur les murs nord et sud, 4 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Metal, RGB 44, 72, 110 (bleu désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 26.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 225, 238, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 32, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#60A5FA), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 58 (est-ouest) × 58 (nord-sud), soit 3364 studs²
- Hauteur sous plafond : 28
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (215, 785), coin sud-est en (273, 843)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = 28
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 29 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (SECURE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE PORT-FOB — Portail FOB & Sas Blindé
Complexe MTF (extérieur) · Sécurité · accès L3

RÔLE
Double herse blindée contrôlant l’accès routier au Complexe MTF externe.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Poste de garde traversé par la voie : guérite fermée et vitrée d’un côté de la voie, passage véhicules au centre, passage piéton séparé par un muret.
Pièces à cloisonner : 1 guérite de contrôle vitrée.

AMBIANCE
- Couleur du secteur : bleu (#60A5FA) ; murs : Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles ; éclairage : blanc froid, accents bleus
- Signalétique : code « PORT-FOB » et accès « L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

ÉLÉMENTS À CONSTRUIRE (positions depuis le coin nord-ouest : X vers l’est, Z vers le sud, en studs)
- Chaussée traversant la zone sur toute sa longueur (120 studs), largeur 20 studs, centrée ; barrière levante ou herse à chaque extrémité
- Trottoir piéton de 4 studs séparé de la chaussée par un muret de 1.5 stud
- Guérite de contrôle : 10 × 8 studs au sol, dans un angle de la zone, le long d’un bord ; volume fermé de 10 studs de haut, vitré côté chaussée, porte côté trottoir
- Clôture ou muret périmétrique de 3 studs de haut sur les bords qui ne touchent ni couloir ni bâtiment, avec une ouverture devant chaque porte
- Mâts d’éclairage de 14 studs de haut environ tous les 40 studs le long des bords, projecteur RGB 225, 238, 255 (SpotLight vers le sol, Range 40)

FINITIONS (paramètres Roblox)
- Sol : Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98, dalle continue sur toute l’emprise
- Bâtiments : murs Material Concrete RGB 163, 157, 145, épaisseur 1 à 2 studs, bande de la couleur du secteur (#60A5FA) à 4 studs du sol, toit plat Material Concrete RGB 92, 88, 82
- Marquages au sol : Material SmoothPlastic, blanc RGB 235, 235, 230 ou jaune RGB 230, 190, 40, épaisseur 0.1 stud

À NE PAS FAIRE
- Pas de toit, de plafond ni de grand mur qui couvre ou enferme la zone : c’est une zone à ciel ouvert. Seuls les bâtiments listés ci-dessus ont leurs propres murs et leur toit.
- Aucun autre bâtiment que ceux listés ci-dessus, et pas plus grands que les tailles indiquées.
- Ne pas laisser de grande surface vide : répartir caisses, plots, barrières, panneaux et véhicules de décor entre les éléments.

DIMENSIONS (en studs)
- Emprise : 90 (est-ouest) × 120 (nord-sud), soit 10800 studs² : surface au sol à ciel ouvert, pas un bâtiment
- Position sur le plan : coin nord-ouest en (220, 400), coin sud-est en (310, 520)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Pas de plafond : seuls les petits bâtiments listés ont un toit.
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Salle traversée par le couloir : une ouverture sur chaque mur où arrive le couloir.
- Contrôle « Portail Blindé & Herse FOB » dans un mur de la salle : badge L3 (GATE)
- Contrôle « Checkpoint Militaire Entrée FOB » dans un mur de la salle : badge L3 (CHK), modèle « Porte renforcée 6 × 8.2 studs »

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la dalle au sol et uniquement les éléments listés, aux tailles indiquées, sans couvrir la zone. Respecter strictement l’emprise et les dimensions.
```

```text
SALLE CHK-FOB — Poste Contrôle & Badges MTF
Complexe MTF (extérieur) · Sécurité · accès L3

RÔLE
Vérification des identités avant d’entrer dans le camp MTF ou l’aile O5.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Hall d’accueil : grand volume ouvert avec un comptoir maçonné face à l’entrée et une zone d’attente ; une pièce arrière fermée pour le personnel.
Pièces à cloisonner : 1 hall + 1 pièce arrière réservée au personnel d’environ 15 × 12 studs.

AMBIANCE
- Couleur du secteur : bleu (#60A5FA) ; murs : Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles ; éclairage : blanc froid, accents bleus
- Signalétique : code « CHK-FOB » et accès « L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 6 sur les murs nord et sud, 6 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Metal, RGB 44, 72, 110 (bleu désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 13.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 225, 238, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 19, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#60A5FA), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 100 (est-ouest) × 100 (nord-sud), soit 10000 studs²
- Hauteur sous plafond : 15
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (345, 410), coin sud-est en (445, 510)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = 15
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Salle traversée par le couloir : une ouverture sur chaque mur où arrive le couloir.

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE MTF-CQB — Stand de Tir & Parcours CQB MTF
Complexe MTF (extérieur) · secteur MTF-OPS · Sécurité · accès L3

RÔLE
Zone d’entraînement tactique : sert à occuper les joueurs MTF quand aucune alerte n’est active dans Site Foxtrot.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Stand de tir : pas de tir couvert près de l’entrée, couloirs de tir séparés par des murets, mur pare-balles épais au fond.
Pièces à cloisonner : 1 pas de tir + 1 zone de tir découpée en couloirs.

AMBIANCE
- Couleur du secteur : bleu (#60A5FA) ; murs : Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles ; éclairage : blanc froid, accents bleus
- Signalétique : code « MTF-CQB » et accès « L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 18 sur les murs nord et sud, 8 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Metal, RGB 44, 72, 110 (bleu désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 14.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 225, 238, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 20, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#60A5FA), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 290 (est-ouest) × 130 (nord-sud), soit 37700 studs²
- Hauteur sous plafond : 16
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (345, 105), coin sud-est en (635, 235)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = 16
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur sud, centrée à 145 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (SECURE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE MTF-GAR — Garage Blindés & Convois d’Intervention
Complexe MTF (extérieur) · secteur MTF-OPS · Logistique · accès L3

RÔLE
Garage des véhicules d’intervention : sert à lancer les convois rapides vers Gate B ou patrouiller la route périmétrique.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Aire de stationnement : dalle ouverte, voies de circulation de 20 studs, aucun cloisonnement.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : vert olive (#A3E635) ; murs : Bardage métallique ondulé ou béton, bandes de signalisation vert olive, poteaux protégés en jaune/noir ; éclairage : projecteurs industriels
- Signalétique : code « MTF-GAR » et accès « L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

ÉLÉMENTS À CONSTRUIRE (positions depuis le coin nord-ouest : X vers l’est, Z vers le sud, en studs)
- 4 rangées de places de 10 × 20 studs tracées au sol (lignes blanches de 0.5 stud), séparées par des voies de circulation de 20 studs avec flèches peintes
- Environ 25 places par rangée ; laisser une voie de 20 studs le long de l’entrée
- Guérite du parking : 8 × 8 studs au sol, dans un angle de la zone, le long d’un bord ; un volume vitré de 9 studs de haut près de l’entrée
- Clôture ou muret périmétrique de 3 studs de haut sur les bords qui ne touchent ni couloir ni bâtiment, avec une ouverture devant chaque porte
- Mâts d’éclairage de 14 studs de haut environ tous les 40 studs le long des bords, projecteur RGB 255, 248, 235 (SpotLight vers le sol, Range 40)

FINITIONS (paramètres Roblox)
- Sol : béton industriel, Material Concrete, RGB 150, 150, 145, allées peintes en jaune de 1 stud, dalle continue sur toute l’emprise
- Bâtiments : murs Material Concrete RGB 163, 157, 145, épaisseur 1 à 2 studs, bande de la couleur du secteur (#A3E635) à 4 studs du sol, toit plat Material Concrete RGB 92, 88, 82
- Marquages au sol : Material SmoothPlastic, blanc RGB 235, 235, 230 ou jaune RGB 230, 190, 40, épaisseur 0.1 stud

À NE PAS FAIRE
- Pas de toit, de plafond ni de grand mur qui couvre ou enferme la zone : c’est une zone à ciel ouvert. Seuls les bâtiments listés ci-dessus ont leurs propres murs et leur toit.
- Aucun autre bâtiment que ceux listés ci-dessus, et pas plus grands que les tailles indiquées.
- Ne pas laisser de grande surface vide : répartir caisses, plots, barrières, panneaux et véhicules de décor entre les éléments.

DIMENSIONS (en studs)
- Emprise : 270 (est-ouest) × 130 (nord-sud), soit 35100 studs² : surface au sol à ciel ouvert, pas un bâtiment
- Position sur le plan : coin nord-ouest en (660, 105), coin sud-est en (930, 235)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Pas de plafond : seuls les petits bâtiments listés ont un toit.
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur sud, centrée à 135 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la dalle au sol et uniquement les éléments listés, aux tailles indiquées, sans couvrir la zone. Respecter strictement l’emprise et les dimensions.
```

```text
SALLE MTF-MED — Infirmerie Campagne & Soins MTF
Complexe MTF (extérieur) · secteur MTF-CASERNE · Médical · accès MED

RÔLE
Soins rapides pour les opérateurs revenant d’une brèche en Surface ou du −3.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Salle de soins : grand volume avec des boxes séparés par des cloisons basses ; une pièce fermée pour la réserve de matériel.
Pièces à cloisonner : 8 boxes de soins d’environ 10 × 10 studs + 1 réserve fermée.

AMBIANCE
- Couleur du secteur : turquoise (#2DD4BF) ; murs : Panneaux lisses blancs lavables, bandeau turquoise, angles arrondis, cloisons vitrées entre les espaces de soin ; éclairage : blanc neutre très lumineux
- Signalétique : code « MTF-MED » et accès « MED » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 12 sur les murs nord et sud, 6 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3 studs de haut, 0.15 stud de saillie, Material SmoothPlastic, RGB 30, 130, 120 (turquoise désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 12.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material SmoothPlastic, RGB 215, 225, 222, sans joint (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 245, 252, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 18, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#2DD4BF), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 185 (est-ouest) × 95 (nord-sud), soit 17575 studs²
- Hauteur sous plafond : 14
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (345, 265), coin sud-est en (530, 360)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = 14
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 92 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (MED), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE MTF-RAD — Centre Radio, Drones & Supervision CCTV Site
Complexe MTF (extérieur) · secteur MTF-OPS · Sécurité · accès L3

RÔLE
Centre de veille externe : sert aux MTF à surveiller les caméras de Site Foxtrot et déclencher un déploiement au bon moment.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Salle de contrôle d’un seul volume ; estrade basse (1 stud) face à un mur d’écrans ; éventuelle baie vitrée donnant sur la zone surveillée.
Pièces à cloisonner : 1 salle de contrôle unique (pas de sous-pièce).

AMBIANCE
- Couleur du secteur : bleu (#60A5FA) ; murs : Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles ; éclairage : blanc froid, accents bleus
- Signalétique : code « MTF-RAD » et accès « L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 13 sur les murs nord et sud, 6 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Metal, RGB 44, 72, 110 (bleu désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 13.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 225, 238, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 19, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#60A5FA), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 210 (est-ouest) × 95 (nord-sud), soit 19950 studs²
- Hauteur sous plafond : 15
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (555, 265), coin sud-est en (765, 360)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = 15
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 105 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (SECURE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE MTF-CAS — Caserne, Vestiaires & Spawn Principal MTF
Complexe MTF (extérieur) · secteur MTF-CASERNE · Sécurité · accès L3

RÔLE
Spawn principal des opérateurs MTF à l’extérieur du site (fidèle au Lore) : s’y équipent puis prennent blindé ou hélico uniquement quand la situation l’exige.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Dortoir / vestiaires : un grand volume pour les couchages ou casiers, et un bloc sanitaires fermé dans un angle.
Pièces à cloisonner : 1 chambrée ou zone casiers + 1 bloc sanitaires (douches et toilettes) d’environ 68 × 15 studs.

AMBIANCE
- Couleur du secteur : bleu (#60A5FA) ; murs : Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles ; éclairage : blanc froid, accents bleus
- Signalétique : code « MTF-CAS » et accès « L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 13 sur les murs nord et sud, 8 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Metal, RGB 44, 72, 110 (bleu désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 14.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 225, 238, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 20, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#60A5FA), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 205 (est-ouest) × 123 (nord-sud), soit 25215 studs²
- Hauteur sous plafond : 16
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (505, 402), coin sud-est en (710, 525)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = 16
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur sud, centrée à 103 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (SECURE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE MTF-ARM2 — Armurerie Lourde MTF & Boucliers / Kits
Complexe MTF (extérieur) · secteur MTF-CASERNE · Sécurité · accès L3-L4

RÔLE
Armurerie lourde du camp externe MTF : sert à s’armer (boucliers, lunettes SCRAMBLE anti-096, fusils lourds) avant de franchir Gate B.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Armurerie : zone de distribution derrière un comptoir grillagé près de l’entrée, réserve fermée à l’arrière (murs renforcés), une seule porte vers la réserve.
Pièces à cloisonner : 1 zone de distribution + 1 réserve fermée aux murs renforcés.

AMBIANCE
- Couleur du secteur : bleu (#60A5FA) ; murs : Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles ; éclairage : blanc froid, accents bleus
- Signalétique : code « MTF-ARM2 » et accès « L3-L4 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 12 sur les murs nord et sud, 8 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Metal, RGB 44, 72, 110 (bleu désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 14.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 225, 238, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 20, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#60A5FA), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 195 (est-ouest) × 123 (nord-sud), soit 23985 studs²
- Hauteur sous plafond : 16
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (735, 402), coin sud-est en (930, 525)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = 16
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur sud, centrée à 98 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (SECURE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE MTF-CMD — Salle Opérations & Briefing Tactique MTF
Complexe MTF (extérieur) · secteur MTF-CASERNE · Sécurité · accès L3

RÔLE
Table holo/carte du Site Foxtrot pour planifier les assauts ou reconfinements avant départ.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Grande salle d’un seul volume, plafond plus haut, avec éventuellement une petite pièce annexe fermée (archives / bureau) dans un angle.
Pièces à cloisonner : 1 salle principale + 1 petite pièce annexe (archives ou bureau) d’environ 12 × 12 studs.

AMBIANCE
- Couleur du secteur : bleu (#60A5FA) ; murs : Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles ; éclairage : blanc froid, accents bleus
- Signalétique : code « MTF-CMD » et accès « L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 13 sur les murs nord et sud, 7 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Metal, RGB 44, 72, 110 (bleu désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 13.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 225, 238, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 19, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#60A5FA), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 205 (est-ouest) × 110 (nord-sud), soit 22550 studs²
- Hauteur sous plafond : 15
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (505, 548), coin sud-est en (710, 658)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = 15
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 103 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (SECURE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE MTF-LOG — Dépôt Munitions & Ravitaillement FOB
Complexe MTF (extérieur) · secteur MTF-CASERNE · Logistique · accès LOG-L3

RÔLE
Réserve munitions et ravitaillement autonome du complexe MTF externe.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Entrepôt : grand volume libre sans poteau au centre, quai de chargement surélevé (1 à 2 studs) côté accès véhicules, petite pièce de bureau dans un angle.
Pièces à cloisonner : 1 grand volume de stockage + 1 bureau de quai d’environ 12 × 10 studs.

AMBIANCE
- Couleur du secteur : vert olive (#A3E635) ; murs : Bardage métallique ondulé ou béton, bandes de signalisation vert olive, poteaux protégés en jaune/noir ; éclairage : projecteurs industriels
- Signalétique : code « MTF-LOG » et accès « LOG-L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 12 sur les murs nord et sud, 7 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Concrete, RGB 90, 110, 40 (vert olive désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 14.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : béton industriel, Material Concrete, RGB 150, 150, 145, allées peintes en jaune de 1 stud (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 248, 235, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 20, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#A3E635), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 195 (est-ouest) × 110 (nord-sud), soit 21450 studs²
- Hauteur sous plafond : 16
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (735, 548), coin sud-est en (930, 658)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = 16
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 98 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE FOB-GEN — Générateur Autonome & Antennes Sécurisées
Complexe MTF (extérieur) · Technique · accès ING-L3

RÔLE
Générateur autonome du FOB : garantit que la base MTF et les écrans externes restent allumés même pendant un Blackout de REAC-3.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Salle technique : allées parallèles de 4 à 6 studs entre des emplacements de baies, faux plancher, accès par une seule porte.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : gris (#94A3B8) ; murs : Béton ou tôle gris neutre, marquages techniques, gaines et conduites apparentes le long des murs ; éclairage : néons blancs
- Signalétique : code « FOB-GEN » et accès « ING-L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 9 sur les murs nord et sud, 9 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3 studs de haut, 0.15 stud de saillie, Material Metal, RGB 80, 86, 94 (gris désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 14.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material Metal (caillebotis) ou Concrete RGB 120, 120, 118 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 240, 245, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 20, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#94A3B8), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 145 (est-ouest) × 150 (nord-sud), soit 21750 studs²
- Hauteur sous plafond : 16
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (335, 700), coin sud-est en (480, 850)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = 16
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 72 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE HELI-MTF — Double Héliport Tactique Déploiement MTF
Complexe MTF (extérieur) · Surface · accès L3

RÔLE
Double hélipad militaire : sert aux déploiements aéroportés vers l’Héliport principal de Site Foxtrot.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Héliport : dalle surélevée avec plateforme circulaire de 40 studs minimum dégagée, petit abri fermé en bordure.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : bleu ciel (#7DD3FC) ; murs : Béton extérieur gris, bardage métallique, merlons de sacs de sable ou murs anti-souffle près des accès ; éclairage : projecteurs extérieurs
- Signalétique : code « HELI-MTF » et accès « L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

ÉLÉMENTS À CONSTRUIRE (positions depuis le coin nord-ouest : X vers l’est, Z vers le sud, en studs)
- Plateforme d’atterrissage 01 : disque de 40 studs de diamètre, surélevé de 1 stud, centré en (90, 82.5) ; cercle blanc de 1 stud à 2 studs du bord, grand « H » peint au centre, numéro « 01 » ; 4 projecteurs au sol autour, rampe d’accès de 6 studs
- Plateforme d’atterrissage 02 : disque de 40 studs de diamètre, surélevé de 1 stud, centré en (180, 82.5) ; cercle blanc de 1 stud à 2 studs du bord, grand « H » peint au centre, numéro « 02 » ; 4 projecteurs au sol autour, rampe d’accès de 6 studs
- Abri du personnel : 12 × 10 studs au sol, dans un angle de la zone, le long d’un bord ; un volume fermé de 10 studs de haut, une porte vers les pistes
- Clôture ou muret périmétrique de 3 studs de haut sur les bords qui ne touchent ni couloir ni bâtiment, avec une ouverture devant chaque porte
- Mâts d’éclairage de 14 studs de haut environ tous les 40 studs le long des bords, projecteur RGB 255, 245, 230 (SpotLight vers le sol, Range 40)

FINITIONS (paramètres Roblox)
- Sol : Material Asphalt ou Concrete RGB 120, 120, 118, dalle continue sur toute l’emprise
- Bâtiments : murs Material Concrete RGB 163, 157, 145, épaisseur 1 à 2 studs, bande de la couleur du secteur (#7DD3FC) à 4 studs du sol, toit plat Material Concrete RGB 92, 88, 82
- Marquages au sol : Material SmoothPlastic, blanc RGB 235, 235, 230 ou jaune RGB 230, 190, 40, épaisseur 0.1 stud

À NE PAS FAIRE
- Pas de toit, de plafond ni de grand mur qui couvre ou enferme la zone : c’est une zone à ciel ouvert. Seuls les bâtiments listés ci-dessus ont leurs propres murs et leur toit.
- Aucun autre bâtiment que ceux listés ci-dessus, et pas plus grands que les tailles indiquées.
- Ne pas laisser de grande surface vide : répartir caisses, plots, barrières, panneaux et véhicules de décor entre les éléments.

DIMENSIONS (en studs)
- Emprise : 270 (est-ouest) × 150 (nord-sud), soit 40500 studs² : surface au sol à ciel ouvert, pas un bâtiment
- Position sur le plan : coin nord-ouest en (505, 700), coin sud-est en (775, 850)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Pas de plafond : seuls les petits bâtiments listés ont un toit.
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 135 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (SECURE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la dalle au sol et uniquement les éléments listés, aux tailles indiquées, sans couvrir la zone. Respecter strictement l’emprise et les dimensions.
```

```text
SALLE MTF-VIE — Mess & Détente Opérateurs MTF
Complexe MTF (extérieur) · secteur MTF-CASERNE · Administration / Personnel · accès L3

RÔLE
Cantine et zone repos des opérateurs entre deux interventions.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Grand volume ouvert sur deux hauteurs si possible ; zone cuisine / comptoir fermée par un mur percé d’un passe-plat sur un des grands côtés.
Pièces à cloisonner : 1 grande salle + 1 cuisine fermée avec passe-plat.

AMBIANCE
- Couleur du secteur : vert sapin (#52B788) ; murs : Murs lisses beige clair ou blanc cassé, plinthes et bandeau à hauteur des yeux en vert sapin, cloisons vitrées possibles entre les bureaux ; éclairage : lumière chaude et uniforme
- Signalétique : code « MTF-VIE » et accès « L3 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 11 sur les murs nord et sud, 9 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3.5 studs de haut, 0.15 stud de saillie, Material SmoothPlastic, RGB 62, 120, 84 (vert sapin désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 12.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : dalles 6 × 6 studs, Material Slate, RGB 170, 165, 155, joints 0.1 stud RGB 120, 116, 108 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 236, 210, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 18, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#52B788), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 175 (est-ouest) × 150 (nord-sud), soit 26250 studs²
- Hauteur sous plafond : 14
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (800, 700), coin sud-est en (975, 850)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = 14
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 87 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (SECURE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE SAS-O5 — Sas L5 Secteur O5
Complexe MTF (extérieur) · Sécurité · accès L5

RÔLE
Sas blindé niveau L5 : isole complètement le secteur Conseil O5 & Alpha-1 du camp militaire MTF.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Volume de sas : deux ouvertures sur des murs opposés, aucun cloisonnement intérieur, une guérite vitrée de contrôle sur un côté.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : bleu (#60A5FA) ; murs : Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles ; éclairage : blanc froid, accents bleus
- Signalétique : code « SAS-O5 » et accès « L5 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 5 sur les murs nord et sud, 5 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Metal, RGB 44, 72, 110 (bleu désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 14.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 225, 238, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 20, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#60A5FA), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 85 (est-ouest) × 84 (nord-sud), soit 7140 studs²
- Hauteur sous plafond : 16
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1030, 418), coin sud-est en (1115, 502)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = 16
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Salle traversée par le couloir : une ouverture sur chaque mur où arrive le couloir.
- Contrôle « Sas Blindé Biométrique O5 (L5) » dans un mur de la salle : badge L5 (BLAST), modèle « Airlock (petit) 20.4 × 10.8 studs »

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE A1-POST — Base & Armurerie Alpha-1 « Red Right Hand »
Complexe MTF (extérieur) · secteur O5 · Sécurité · accès L5

RÔLE
Quartier général de la garde personnelle Alpha-1 (« Red Right Hand ») : sert au spawn d’élite chargé de protéger et d’escorter les membres O5.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Armurerie : zone de distribution derrière un comptoir grillagé près de l’entrée, réserve fermée à l’arrière (murs renforcés), une seule porte vers la réserve.
Pièces à cloisonner : 1 zone de distribution + 1 réserve fermée aux murs renforcés.

AMBIANCE
- Couleur du secteur : bleu (#60A5FA) ; murs : Panneaux métalliques gris acier, bande bleue à hauteur des yeux, renforts verticaux tous les 8 studs, meurtrières ou vitres blindées possibles ; éclairage : blanc froid, accents bleus
- Signalétique : code « A1-POST » et accès « L5 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 11 sur les murs nord et sud, 10 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 4 studs de haut, 0.15 stud de saillie, Material Metal, RGB 44, 72, 110 (bleu désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 14.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material DiamondPlate, RGB 70, 74, 80, ou béton gris foncé RGB 95, 95, 98 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 225, 238, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 20, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#60A5FA), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 175 (est-ouest) × 155 (nord-sud), soit 27125 studs²
- Hauteur sous plafond : 16
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1145, 215), coin sud-est en (1320, 370)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = 16
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur est, centrée à 77 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (SECURE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE O5-SAL — Salle du Conseil O5 & Visio Directeur Site
Complexe MTF (extérieur) · secteur O5 · Administration / Personnel · accès L5

RÔLE
Salle du Conseil O5 : sert à voter les directives, autoriser les Cross-Tests Keter et coordonner le Directeur de Site à distance sans risque de révolte CD.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Grande salle d’un seul volume, plafond plus haut, avec éventuellement une petite pièce annexe fermée (archives / bureau) dans un angle.
Pièces à cloisonner : 1 salle principale + 1 petite pièce annexe (archives ou bureau) d’environ 12 × 12 studs.

AMBIANCE
- Couleur du secteur : vert sapin (#52B788) ; murs : Murs lisses beige clair ou blanc cassé, plinthes et bandeau à hauteur des yeux en vert sapin, cloisons vitrées possibles entre les bureaux ; éclairage : lumière chaude et uniforme
- Signalétique : code « O5-SAL » et accès « L5 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 11 sur les murs nord et sud, 10 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3.5 studs de haut, 0.15 stud de saillie, Material SmoothPlastic, RGB 62, 120, 84 (vert sapin désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 14.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : dalles 6 × 6 studs, Material Slate, RGB 170, 165, 155, joints 0.1 stud RGB 120, 116, 108 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 236, 210, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 20, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#52B788), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 175 (est-ouest) × 155 (nord-sud), soit 27125 studs²
- Hauteur sous plafond : 16
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1145, 402), coin sud-est en (1320, 557)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = 16
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur est, centrée à 58 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (SECURE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE O5-QG — Quartiers Privés O5 & Coffre L5
Complexe MTF (extérieur) · secteur O5 · Administration / Personnel · accès L5

RÔLE
Bureaux & spawn privé des O5 à l’extérieur : fidèle au Lore SCP (les O5 supervisent à distance et ne vivent pas au cœur des cellules).

CE QU’ON Y TROUVE (organisation, sans mobilier)
Plateau de bureaux : un couloir intérieur dessert plusieurs bureaux fermés par des cloisons légères (environ 10 × 12 studs chacun).
Pièces à cloisonner : 8 bureaux fermés d’environ 10 × 12 studs desservis par un couloir intérieur de 6 studs.

AMBIANCE
- Couleur du secteur : vert sapin (#52B788) ; murs : Murs lisses beige clair ou blanc cassé, plinthes et bandeau à hauteur des yeux en vert sapin, cloisons vitrées possibles entre les bureaux ; éclairage : lumière chaude et uniforme
- Signalétique : code « O5-QG » et accès « L5 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 8 sur les murs nord et sud, 10 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3.5 studs de haut, 0.15 stud de saillie, Material SmoothPlastic, RGB 62, 120, 84 (vert sapin désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 13.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : dalles 6 × 6 studs, Material Slate, RGB 170, 165, 155, joints 0.1 stud RGB 120, 116, 108 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 255, 236, 210, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 19, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#52B788), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 135 (est-ouest) × 155 (nord-sud), soit 20925 studs²
- Hauteur sous plafond : 15
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1355, 215), coin sud-est en (1490, 370)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = 15
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur ouest, centrée à 77 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (SECURE), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE O5-SYS — Supervision Globale CCTV & Protocole Ogive
Complexe MTF (extérieur) · secteur O5 · Technique · accès L5

RÔLE
Terminal exécutif L5 : sert à superviser l’ensemble du site sur Portcam et autoriser Code Noir / Ogive Alpha à distance.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Salle de contrôle d’un seul volume ; estrade basse (1 stud) face à un mur d’écrans ; éventuelle baie vitrée donnant sur la zone surveillée.
Pièces à cloisonner : 1 salle de contrôle unique (pas de sous-pièce).

AMBIANCE
- Couleur du secteur : gris (#94A3B8) ; murs : Béton ou tôle gris neutre, marquages techniques, gaines et conduites apparentes le long des murs ; éclairage : néons blancs
- Signalétique : code « O5-SYS » et accès « L5 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Mur principal : Material Concrete, RGB 163, 157, 145 (béton grège), épaisseur 2 studs, du sol au plafond, faces parfaitement planes et alignées sur la grille de 1 stud
- Pilastres : un tous les 16 studs le long de chaque mur (environ 8 sur les murs nord et sud, 10 sur les murs est et ouest) et dans chaque angle ; 2 studs de large, 0.6 stud de saillie, du sol au plafond, même matériau que le mur un ton plus clair (Material Concrete, RGB 176, 170, 158)
- Soubassement (bande du secteur) : entre chaque pilastre, du sol à 3 studs de haut, 0.15 stud de saillie, Material Metal, RGB 80, 86, 94 (gris désaturé)
- Filet au-dessus du soubassement : 0.4 stud de haut, 0.25 stud de saillie, Material SmoothPlastic, RGB 45, 43, 38
- Plinthe : 0.6 stud de haut, 0.2 stud de saillie, au pied de tous les murs, Material SmoothPlastic, RGB 40, 38, 34
- Corniche : à 13.5 studs du sol, bande de 1 stud de haut, 0.3 stud de saillie, double rainure sombre (RGB 60, 58, 52) de 0.15 stud ; elle fait le tour de la salle en passant devant les pilastres
- Plafond : dalle Material Concrete, RGB 92, 88, 82 (plus sombre que les murs) ; poutres de 1.5 stud de retombée et 2 studs de large, alignées sur les pilastres d’un mur à l’autre
- Sol : Material Metal (caillebotis) ou Concrete RGB 120, 120, 118 (toujours plus clair que le plafond)
- Éclairage : réglettes encastrées de 1 × 5 studs, épaisseur 0.3, Material Neon, RGB 240, 245, 255, entre deux poutres, une rangée tous les 12 studs ; chaque réglette porte un SurfaceLight vers le bas (Brightness 1.5, Range 19, même couleur)
- Encadrement des portes : chambranle de 1 stud de large et 0.4 de saillie, couleur du secteur (#94A3B8), linteau en béton de 1 stud au-dessus

DIMENSIONS (intérieures, en studs)
- Emprise : 135 (est-ouest) × 155 (nord-sud), soit 20925 studs²
- Hauteur sous plafond : 15
- Murs : 2 à 3 studs d’épaisseur ; dalle de sol et plafond pleins
- Position sur le plan : coin nord-ouest en (1355, 402), coin sud-est en (1490, 557)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Plafond de la salle : Y = 15
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur ouest, centrée à 58 studs du coin nord : modèle « Porte renforcée 6 × 8.2 studs » (TECH), donne sur le couloir

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la structure complète : sol, murs, plafond, cloisons et pièces intérieures décrites, ouvertures aux bonnes positions et dimensions, avec les matériaux, la couleur du secteur et l’éclairage indiqués. Ne pas placer de mobilier (tables, chaises, armoires, équipements) : il sera ajouté ensuite.
```

```text
SALLE HELI-VIP — Héliport Privé & Convoi Blindé O5 / Alpha-1
Complexe MTF (extérieur) · Surface · accès L5

RÔLE
Aire VIP sécurisée O5 : sert à lancer une inspection officielle escortée par Alpha-1 vers Site Foxtrot (Gate A/B → ACC-0 → ADM-DIR).

CE QU’ON Y TROUVE (organisation, sans mobilier)
Héliport : dalle surélevée avec plateforme circulaire de 40 studs minimum dégagée, petit abri fermé en bordure.
Pièces à cloisonner : aucune : volume unique.

AMBIANCE
- Couleur du secteur : bleu ciel (#7DD3FC) ; murs : Béton extérieur gris, bardage métallique, merlons de sacs de sable ou murs anti-souffle près des accès ; éclairage : projecteurs extérieurs
- Signalétique : code « HELI-VIP » et accès « L5 » en lettres peintes (SurfaceGui ou Decal) à droite de chaque porte, à 6 studs du sol, dans la couleur du secteur

ÉLÉMENTS À CONSTRUIRE (positions depuis le coin nord-ouest : X vers l’est, Z vers le sud, en studs)
- Plateforme d’atterrissage 01 : disque de 40 studs de diamètre, surélevé de 1 stud, centré en (172.5, 96.5) ; cercle blanc de 1 stud à 2 studs du bord, grand « H » peint au centre, numéro « 01 » ; 4 projecteurs au sol autour, rampe d’accès de 6 studs
- Abri du personnel : 12 × 10 studs au sol, dans un angle de la zone, le long d’un bord ; un volume fermé de 10 studs de haut, une porte vers les pistes
- Clôture ou muret périmétrique de 3 studs de haut sur les bords qui ne touchent ni couloir ni bâtiment, avec une ouverture devant chaque porte
- Mâts d’éclairage de 14 studs de haut environ tous les 40 studs le long des bords, projecteur RGB 255, 245, 230 (SpotLight vers le sol, Range 40)

FINITIONS (paramètres Roblox)
- Sol : Material Asphalt ou Concrete RGB 120, 120, 118, dalle continue sur toute l’emprise
- Bâtiments : murs Material Concrete RGB 163, 157, 145, épaisseur 1 à 2 studs, bande de la couleur du secteur (#7DD3FC) à 4 studs du sol, toit plat Material Concrete RGB 92, 88, 82
- Marquages au sol : Material SmoothPlastic, blanc RGB 235, 235, 230 ou jaune RGB 230, 190, 40, épaisseur 0.1 stud

À NE PAS FAIRE
- Pas de toit, de plafond ni de grand mur qui couvre ou enferme la zone : c’est une zone à ciel ouvert. Seuls les bâtiments listés ci-dessus ont leurs propres murs et leur toit.
- Aucun autre bâtiment que ceux listés ci-dessus, et pas plus grands que les tailles indiquées.
- Ne pas laisser de grande surface vide : répartir caisses, plots, barrières, panneaux et véhicules de décor entre les éléments.

DIMENSIONS (en studs)
- Emprise : 345 (est-ouest) × 175 (nord-sud), soit 60375 studs² : surface au sol à ciel ouvert, pas un bâtiment
- Position sur le plan : coin nord-ouest en (1145, 590), coin sud-est en (1490, 765)

ALTITUDES (axe Y de Roblox, en studs)
- Sol fini de la salle : Y = 0 (même altitude pour toutes les salles et couloirs de ce niveau, pour que les portes tombent de plain-pied)
- Pas de plafond : seuls les petits bâtiments listés ont un toit.
- La salle ne doit jamais dépasser dans le niveau du dessus ni descendre sous son sol fini.

OUVERTURES
- Porte principale mur nord, centrée à 190 studs du coin ouest : modèle « Porte renforcée 6 × 8.2 studs » (SECURE), donne sur le couloir
- Contrôle « Porte Blindée Escorte VIP O5 » dans un mur de la salle : badge L5 (KEYCARD), modèle « Porte renforcée 6 × 8.2 studs »

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

CONSIGNE
Construire la dalle au sol et uniquement les éléments listés, aux tailles indiquées, sans couvrir la zone. Respecter strictement l’emprise et les dimensions.
```

## Noyaux verticaux

```text
NOYAU A — Principal
Cage verticale alignée sur tous les niveaux (Surface, −1, −2, −3) : même position et même emprise à chaque étage.

RÔLE
Colonne vertébrale Personnel & Administration. Double escalier large + 2 ascenseurs rapides (0 ↔ −1 ↔ −2 ↔ −3). Relie Douane Surface, Grand Hall Admin (−1), Sas Blindé Ouest (−2) et Contrôle Réacteur (−3).

CE QU’ON Y TROUVE (organisation, sans mobilier)
Double escalier large (deux volées de 10 studs côte à côte) sur la moitié sud de la cage, deux gaines d’ascenseur de 10 × 10 studs côte à côte au nord, palier commun de 12 studs de profondeur devant les ouvertures.

DIMENSIONS (intérieures, en studs)
- Emprise : 56 × 56 à chaque niveau, cage continue du niveau le plus bas jusqu’à la surface
- Cage continue de Y = -80 (sol du −3) à Y = 18 (toit au-dessus du palier Surface)
- Paliers (sol fini, même altitude que les couloirs du niveau) :
  - Surface : Y = 0
  - Niveau −1 : Y = -24 (24 studs sous le palier du dessus : 24 marches de 1 stud, en 2 volées de 12 avec un demi-palier à Y = -12)
  - Niveau −2 : Y = -50 (26 studs sous le palier du dessus : 26 marches de 1 stud, en 2 volées de 13 avec un demi-palier à Y = -37)
  - Niveau −3 : Y = -80 (30 studs sous le palier du dessus : 30 marches de 1 stud, en 2 volées de 15 avec un demi-palier à Y = -65)
- Murs : 3 studs, béton plein (cage coupe-feu) ; trémies d’escalier et gaines ouvertes sur toute la hauteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Couleur du noyau : vert sapin (#52B788)
- Murs : Material Concrete, RGB 163, 157, 145, avec une bande de 1 stud de haut à 3 studs du sol, Material SmoothPlastic, couleur du noyau, continue sur tous les murs du palier
- Numéro du niveau (0, −1, −2, −3) peint en noir (RGB 20, 20, 20), 8 studs de haut, sur le mur face à l’arrivée de l’escalier ; lettre du noyau à côté dans sa couleur
- Escalier : marches pleines de 1 stud de haut et 1.5 stud de profondeur, limon plein jusqu’au sol (aucun dessous vide visible), demi-palier plein de la largeur de la volée ; nez de marche en bande Neon ou SmoothPlastic jaune (RGB 230, 180, 30) de 0.2 stud
- Garde-corps : muret plein de 3.5 studs en béton côté vide, ou rambarde métallique (Material Metal, RGB 50, 50, 50) avec poteaux tous les 4 studs
- Portes d’ascenseur et portes palières : panneaux Material SmoothPlastic couleur du noyau, encadrement saillant de 1 stud, panneau « SORTIE » Neon vert (RGB 40, 220, 120) au-dessus de la sortie
- Sol : Material Concrete, RGB 150, 146, 138 (jamais noir) ; plafond : RGB 92, 88, 82 ; réglettes Neon encastrées 1 × 5 studs, SurfaceLight Brightness 1.5

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

OUVERTURES PAR NIVEAU
Surface — coin nord-ouest de la cage en (632, 552) sur le plan de l’étage :
  - face ouest, centrée à 28 studs du coin nord, largeur 12 studs — contrôle « Checkpoint Douane Surface (ACC-0) » (badge L1, CHK)
Niveau -1 — coin nord-ouest de la cage en (532, 492) sur le plan de l’étage :
  - face ouest, centrée à 28 studs du coin nord, largeur 12 studs — passage libre
  - face est, centrée à 28 studs du coin nord, largeur 12 studs — passage libre
Niveau -2 — coin nord-ouest de la cage en (432, 432) sur le plan de l’étage :
  - face est, centrée à 28 studs du coin nord, largeur 12 studs — passage libre
Niveau -3 — coin nord-ouest de la cage en (432, 432) sur le plan de l’étage :
  - face est, centrée à 28 studs du coin nord, largeur 12 studs — passage libre

CONSIGNE
Construire la structure complète : cage, escaliers, dalles de palier, trémies, gaines et ouvertures aux bonnes positions, avec les couleurs et l’éclairage indiqués. Ne pas placer de mobilier.
```

```text
NOYAU B — Logistique
Cage verticale alignée sur tous les niveaux (Surface, −1, −2, −3) : même position et même emprise à chaque étage.

RÔLE
Noyau Industriel & Fret. Escalier large + Monte-charge lourd (Hangar 0 ↔ Entrepôt −1 ↔ Fret HCZ −2 ↔ Générateurs −3). Pivot des livraisons, matériel lourd et renforts Gate B sur tous les niveaux.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Escalier large (volée de 10 studs) sur un côté, grande gaine de monte-charge de 20 × 20 studs de l’autre côté pour palettes et matériel lourd, palier renforcé devant le monte-charge.

DIMENSIONS (intérieures, en studs)
- Emprise : 56 × 56 à chaque niveau, cage continue du niveau le plus bas jusqu’à la surface
- Cage continue de Y = -80 (sol du −3) à Y = 18 (toit au-dessus du palier Surface)
- Paliers (sol fini, même altitude que les couloirs du niveau) :
  - Surface : Y = 0
  - Niveau −1 : Y = -24 (24 studs sous le palier du dessus : 24 marches de 1 stud, en 2 volées de 12 avec un demi-palier à Y = -12)
  - Niveau −2 : Y = -50 (26 studs sous le palier du dessus : 26 marches de 1 stud, en 2 volées de 13 avec un demi-palier à Y = -37)
  - Niveau −3 : Y = -80 (30 studs sous le palier du dessus : 30 marches de 1 stud, en 2 volées de 15 avec un demi-palier à Y = -65)
- Murs : 3 studs, béton plein (cage coupe-feu) ; trémies d’escalier et gaines ouvertes sur toute la hauteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Couleur du noyau : vert olive (#A3E635)
- Murs : Material Concrete, RGB 163, 157, 145, avec une bande de 1 stud de haut à 3 studs du sol, Material SmoothPlastic, couleur du noyau, continue sur tous les murs du palier
- Numéro du niveau (0, −1, −2, −3) peint en noir (RGB 20, 20, 20), 8 studs de haut, sur le mur face à l’arrivée de l’escalier ; lettre du noyau à côté dans sa couleur
- Escalier : marches pleines de 1 stud de haut et 1.5 stud de profondeur, limon plein jusqu’au sol (aucun dessous vide visible), demi-palier plein de la largeur de la volée ; nez de marche en bande Neon ou SmoothPlastic jaune (RGB 230, 180, 30) de 0.2 stud
- Garde-corps : muret plein de 3.5 studs en béton côté vide, ou rambarde métallique (Material Metal, RGB 50, 50, 50) avec poteaux tous les 4 studs
- Portes d’ascenseur et portes palières : panneaux Material SmoothPlastic couleur du noyau, encadrement saillant de 1 stud, panneau « SORTIE » Neon vert (RGB 40, 220, 120) au-dessus de la sortie
- Sol : Material Concrete, RGB 150, 146, 138 (jamais noir) ; plafond : RGB 92, 88, 82 ; réglettes Neon encastrées 1 × 5 studs, SurfaceLight Brightness 1.5

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

OUVERTURES PAR NIVEAU
Surface — coin nord-ouest de la cage en (1312, 552) sur le plan de l’étage :
  - face est, centrée à 28 studs du coin nord, largeur 12 studs — contrôle « Porte Sectionnelle Quai Fret (GAR-0) » (badge L1, FRET)
Niveau -1 — coin nord-ouest de la cage en (1212, 492) sur le plan de l’étage :
  - face ouest, centrée à 28 studs du coin nord, largeur 12 studs — passage libre
  - face est, centrée à 28 studs du coin nord, largeur 12 studs — passage libre
  - face nord, centrée à 28 studs du coin ouest, largeur 12 studs — passage libre
  - face sud, centrée à 28 studs du coin ouest, largeur 12 studs — passage libre
Niveau -2 — coin nord-ouest de la cage en (1112, 432) sur le plan de l’étage :
  - face ouest, centrée à 28 studs du coin nord, largeur 12 studs — passage libre
Niveau -3 — coin nord-ouest de la cage en (1112, 432) sur le plan de l’étage :
  - face ouest, centrée à 28 studs du coin nord, largeur 12 studs — passage libre

CONSIGNE
Construire la structure complète : cage, escaliers, dalles de palier, trémies, gaines et ouvertures aux bonnes positions, avec les couleurs et l’éclairage indiqués. Ne pas placer de mobilier.
```

```text
NOYAU C — Sécurité
Cage verticale alignée sur tous les niveaux (Surface, −1, −2, −3) : même position et même emprise à chaque étage.

RÔLE
Déploiement Rapide Sécurité / MTF. Escalier tactique + ascenseur prioritaire Sécurité (Garnison 0 ↔ QG −1 ↔ TAC −2 ↔ Critique −3). Permet aux escouades d’intervenir en quelques secondes de la Surface jusqu’au niveau critique −3.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Escalier tactique (volée de 8 studs, paliers dégagés pour une escouade) et une gaine d’ascenseur prioritaire de 10 × 10 studs, palier de 12 studs avec vue directe sur la porte de contrôle.

DIMENSIONS (intérieures, en studs)
- Emprise : 56 × 56 à chaque niveau, cage continue du niveau le plus bas jusqu’à la surface
- Cage continue de Y = -80 (sol du −3) à Y = 18 (toit au-dessus du palier Surface)
- Paliers (sol fini, même altitude que les couloirs du niveau) :
  - Surface : Y = 0
  - Niveau −1 : Y = -24 (24 studs sous le palier du dessus : 24 marches de 1 stud, en 2 volées de 12 avec un demi-palier à Y = -12)
  - Niveau −2 : Y = -50 (26 studs sous le palier du dessus : 26 marches de 1 stud, en 2 volées de 13 avec un demi-palier à Y = -37)
  - Niveau −3 : Y = -80 (30 studs sous le palier du dessus : 30 marches de 1 stud, en 2 volées de 15 avec un demi-palier à Y = -65)
- Murs : 3 studs, béton plein (cage coupe-feu) ; trémies d’escalier et gaines ouvertes sur toute la hauteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Couleur du noyau : bleu (#60A5FA)
- Murs : Material Concrete, RGB 163, 157, 145, avec une bande de 1 stud de haut à 3 studs du sol, Material SmoothPlastic, couleur du noyau, continue sur tous les murs du palier
- Numéro du niveau (0, −1, −2, −3) peint en noir (RGB 20, 20, 20), 8 studs de haut, sur le mur face à l’arrivée de l’escalier ; lettre du noyau à côté dans sa couleur
- Escalier : marches pleines de 1 stud de haut et 1.5 stud de profondeur, limon plein jusqu’au sol (aucun dessous vide visible), demi-palier plein de la largeur de la volée ; nez de marche en bande Neon ou SmoothPlastic jaune (RGB 230, 180, 30) de 0.2 stud
- Garde-corps : muret plein de 3.5 studs en béton côté vide, ou rambarde métallique (Material Metal, RGB 50, 50, 50) avec poteaux tous les 4 studs
- Portes d’ascenseur et portes palières : panneaux Material SmoothPlastic couleur du noyau, encadrement saillant de 1 stud, panneau « SORTIE » Neon vert (RGB 40, 220, 120) au-dessus de la sortie
- Sol : Material Concrete, RGB 150, 146, 138 (jamais noir) ; plafond : RGB 92, 88, 82 ; réglettes Neon encastrées 1 × 5 studs, SurfaceLight Brightness 1.5

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

OUVERTURES PAR NIVEAU
Surface — coin nord-ouest de la cage en (972, 377) sur le plan de l’étage :
  - face nord, centrée à 28 studs du coin ouest, largeur 12 studs — contrôle « Porte Sécurité Garnison Surface » (badge L2, KEYCARD)
Niveau -1 — coin nord-ouest de la cage en (872, 317) sur le plan de l’étage :
  - face sud, centrée à 28 studs du coin ouest, largeur 12 studs — contrôle « Checkpoint Sud Noyau C (−1) » (badge L2, CHK)
  - face nord, centrée à 28 studs du coin ouest, largeur 12 studs — passage libre
Niveau -2 — coin nord-ouest de la cage en (772, 257) sur le plan de l’étage :
  - face nord, centrée à 28 studs du coin ouest, largeur 12 studs — passage libre
  - face sud, centrée à 28 studs du coin ouest, largeur 12 studs — contrôle « Checkpoint Garde Noyau C (−2) » (badge L2, CHK)
Niveau -3 — coin nord-ouest de la cage en (772, 257) sur le plan de l’étage :
  - face nord, centrée à 28 studs du coin ouest, largeur 12 studs — passage libre
  - face sud, centrée à 28 studs du coin ouest, largeur 12 studs — contrôle « Checkpoint Tactique Bastion MTF (−3) » (badge L3, CHK)

CONSIGNE
Construire la structure complète : cage, escaliers, dalles de palier, trémies, gaines et ouvertures aux bonnes positions, avec les couleurs et l’éclairage indiqués. Ne pas placer de mobilier.
```

```text
NOYAU D — Secours & Conduits
Cage verticale alignée sur tous les niveaux (Surface, −1, −2, −3) : même position et même emprise à chaque étage.

RÔLE
Escalier d’évacuation + gaine technique verticale (Égouts/Bunker Surface ↔ Serveurs/CDC −1 ↔ Support −2 ↔ Tunnel/Géothermie −3). Axe vital pour évacuations, réparations Ingénieurs, révoltes CD et infiltrations profondes.

CE QU’ON Y TROUVE (organisation, sans mobilier)
Escalier d’évacuation (volée de 8 studs) et gaine technique verticale de 8 × 8 studs (conduits, câbles, ventilation) accessible par une trappe à chaque niveau ; pas d’ascenseur.

DIMENSIONS (intérieures, en studs)
- Emprise : 56 × 56 à chaque niveau, cage continue du niveau le plus bas jusqu’à la surface
- Cage continue de Y = -80 (sol du −3) à Y = 18 (toit au-dessus du palier Surface)
- Paliers (sol fini, même altitude que les couloirs du niveau) :
  - Surface : Y = 0
  - Niveau −1 : Y = -24 (24 studs sous le palier du dessus : 24 marches de 1 stud, en 2 volées de 12 avec un demi-palier à Y = -12)
  - Niveau −2 : Y = -50 (26 studs sous le palier du dessus : 26 marches de 1 stud, en 2 volées de 13 avec un demi-palier à Y = -37)
  - Niveau −3 : Y = -80 (30 studs sous le palier du dessus : 30 marches de 1 stud, en 2 volées de 15 avec un demi-palier à Y = -65)
- Murs : 3 studs, béton plein (cage coupe-feu) ; trémies d’escalier et gaines ouvertes sur toute la hauteur

FINITIONS DÉTAILLÉES (paramètres Roblox)
- Couleur du noyau : turquoise (#2DD4BF)
- Murs : Material Concrete, RGB 163, 157, 145, avec une bande de 1 stud de haut à 3 studs du sol, Material SmoothPlastic, couleur du noyau, continue sur tous les murs du palier
- Numéro du niveau (0, −1, −2, −3) peint en noir (RGB 20, 20, 20), 8 studs de haut, sur le mur face à l’arrivée de l’escalier ; lettre du noyau à côté dans sa couleur
- Escalier : marches pleines de 1 stud de haut et 1.5 stud de profondeur, limon plein jusqu’au sol (aucun dessous vide visible), demi-palier plein de la largeur de la volée ; nez de marche en bande Neon ou SmoothPlastic jaune (RGB 230, 180, 30) de 0.2 stud
- Garde-corps : muret plein de 3.5 studs en béton côté vide, ou rambarde métallique (Material Metal, RGB 50, 50, 50) avec poteaux tous les 4 studs
- Portes d’ascenseur et portes palières : panneaux Material SmoothPlastic couleur du noyau, encadrement saillant de 1 stud, panneau « SORTIE » Neon vert (RGB 40, 220, 120) au-dessus de la sortie
- Sol : Material Concrete, RGB 150, 146, 138 (jamais noir) ; plafond : RGB 92, 88, 82 ; réglettes Neon encastrées 1 × 5 studs, SurfaceLight Brightness 1.5

RÈGLES DE PROPRETÉ
- Tout aligner sur la grille : positions et tailles en multiples de 0.5 stud, rotations à 0° ou 90° uniquement.
- Aucun élément flottant : chaque pièce touche le sol, un mur ou le plafond ; pas de vide visible entre deux pièces, pas de chevauchement qui scintille (z-fighting).
- Les murs vont du sol jusqu’au plafond, sans trou entre le haut du mur et la dalle.
- Les bandes, filets et plinthes sont continus d’un pilastre à l’autre et s’arrêtent proprement contre les encadrements de portes.
- Luminaires fins et encastrés (0.3 stud de saillie maximum) : pas de gros blocs lumineux qui pendent du plafond (sauf les lampes dessinées comme suspendues).
- Contraste : sol clair, murs moyens, plafond sombre ; jamais un sol noir.
- Tout ancrer (Anchored), CanCollide sur murs, sols et escaliers ; regrouper la salle dans un Model nommé avec son code.

OUVERTURES PAR NIVEAU
Surface — coin nord-ouest de la cage en (972, 767) sur le plan de l’étage :
  - face nord, centrée à 28 studs du coin ouest, largeur 12 studs — contrôle « Sortie Secours Noyau D (Surface) » (badge L1, KEYCARD)
  - face sud, centrée à 28 studs du coin ouest, largeur 12 studs — passage libre
Niveau -1 — coin nord-ouest de la cage en (872, 707) sur le plan de l’étage :
  - face nord, centrée à 28 studs du coin ouest, largeur 12 studs — passage libre
  - face ouest, centrée à 28 studs du coin nord, largeur 12 studs — passage libre
  - face sud, centrée à 28 studs du coin ouest, largeur 12 studs — passage libre
Niveau -2 — coin nord-ouest de la cage en (772, 647) sur le plan de l’étage :
  - face sud, centrée à 28 studs du coin ouest, largeur 12 studs — contrôle « Sas Réception Classe-D (−2) » (badge L2, AIRLOCK)
Niveau -3 — coin nord-ouest de la cage en (772, 647) sur le plan de l’étage :
  - face nord, centrée à 28 studs du coin ouest, largeur 12 studs — passage libre
  - face sud, centrée à 28 studs du coin ouest, largeur 12 studs — contrôle « Sas Secours Noyau D (−3) » (badge L3, AIRLOCK)

CONSIGNE
Construire la structure complète : cage, escaliers, dalles de palier, trémies, gaines et ouvertures aux bonnes positions, avec les couleurs et l’éclairage indiqués. Ne pas placer de mobilier.
```
