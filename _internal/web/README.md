# Interface web locale — Just1 Compagnon

`index.html` charge `i18n.js` puis `app.js`; `style.css` contient le thème moderne.
Les fonds des réserves sont dans `assets/maps/` au format WebP. Les chemins et les
métadonnées d'images sont déclarés dans `cotw/data/reserves.json`.

Les images couleur `*_just1_color.webp` sont les fonds utilisés par défaut. Toute
mise à jour d'une carte doit conserver la même projection et mettre à jour le champ
`map_meta.pixel_size` en conséquence. Les marqueurs sont projetés dans le même espace
cartographique.
