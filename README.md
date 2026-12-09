# Site SCP Foxtrot — Blueprint & Conception Map Roblox

Plan architectural interactif du **Site Foxtrot** et du **Complexe Externe MTF / O5** (conçu pour ~50 joueurs, RP & combat).

## Contenu du dépôt
- **`plan-site-scp-foxtrot.html`** : **Complexe Principal** — 4 niveaux interactifs (`Niveau 0` Surface, `−1` Personnel / Admin / Support / CDC, `−2` Confinement Léger & Moyen, `−3` Confinement Lourd / Réacteur / Égouts — 109 zones).
- **`complexe-mtf.html`** : **Complexe Externe MTF & O5** — Avant-poste tactique (FOB) hors périmètre face à Gate B, avec Caserne, CQB, Garage, Héliport et aile L5 isolée Conseil O5 + Alpha-1 (22 zones).
- **`blueprint.css` & `blueprint-app.js`** : moteur graphique SVG interactif partagé (zoom `Ctrl + Molette`, filtres par faction, scénarios RP et inspecteur de salle).
- **`index.html`** : redirection automatique vers `plan-site-scp-foxtrot.html` pour l’hébergement via **GitHub Pages**.

## Mettre en ligne facilement (GitHub Pages)
1. Ouvre les paramètres du dépôt sur GitHub : **Settings → Pages**.
2. Dans **Build and deployment**, choisis **Deploy from a branch** → branche **`main`**, dossier **`/ (root)`**, puis **Save**.
3. Ton équipe pourra consulter le plan directement sur `https://vecta6.github.io/FoxtrotMap/`.
