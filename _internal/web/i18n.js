/* =============================================================================
 * Waypoint — interface translations
 * -----------------------------------------------------------------------------
 * The interface ships in two languages. FRENCH is the reference language of
 * this build; English is the original wording and doubles as the KEY.
 *
 *   t("Fit map")                       → "Ajuster la carte"      (fr)
 *   t("Hide great ones")               → "Masquer les Great Ones" (fr)
 *   t("Sort by {key}", { key: "poids" })
 *
 * Design rules
 *   • The English source string IS the key. A missing translation therefore
 *     degrades to readable English instead of a raw identifier, and a typo in a
 *     key is caught by tools/check_i18n.py, which cross-checks every t() call in
 *     app.js and every data-i18n attribute in index.html against this table.
 *   • `en` is intentionally empty: English needs no translation, and the English
 *     text lives in the markup and in the key itself (single source of truth).
 *   • Static markup carries `data-i18n` (text), `data-i18n-title`,
 *     `data-i18n-aria-label`, `data-i18n-placeholder` and `data-i18n-content`.
 *     apply() rewrites those nodes; the app re-renders its dynamic parts itself.
 *   • Changing the language RELOADS the page. Every label in app.js is resolved
 *     once into constants at load time (TYPE_LABEL, MEDAL_LABEL, …) and the whole
 *     list/map pipeline is built on them, so a reload is the only honest way to
 *     avoid a half-translated screen.
 *   • Species and reserve names are NOT translated: they come from the game
 *     files (the scanned population and /api/reserves) and are shown exactly as
 *     the save stores them.
 * ========================================================================== */
(function (global) {
  "use strict";

  var STORE = "cotw.locale";
  var DEFAULT = "fr";
  var NNBSP = "\u00a0";   // espace insécable
  var NBSP = "\u202f";    // espace fine insécable (avant : ; ! ? et dans « »)

  var NAMES = { fr: "Français", en: "English" };

  var DICT = {
    /* ── Français (langue de référence) ──────────────────────────────────── */
    fr: {
      /* document */
      /* application navigation and new 2.1.0 sections */
      "Steam word": "Steam",
      "Assistant of": "Assistant de",
      "Hunting word": "chasse",
      "Hunting assistant intro": "Des conseils pratiques pour les débutants comme pour les chasseurs expérimentés.",
      "Guide weapon title": "🎯 Choisir la bonne arme",
      "Guide weapon text": "Adapte le calibre à la classe de l’animal et à la distance. Vérifie la puissance et la portée recommandées avant le tir.",
      "Guide ammo title": "🟡 Munitions adaptées",
      "Guide ammo text": "Choisis des munitions compatibles avec ton arme et adaptées à l’animal. Privilégie un tir propre et évite les tirs hasardeux.",
      "Guide callers title": "📣 Appeaux",
      "Guide callers text": "Utilise un appeau correspondant à l’espèce, au sexe si nécessaire et à la période d’activité. Laisse du temps à l’animal pour répondre.",
      "Guide wind title": "🌬️ Vent et discrétion",
      "Guide wind text": "Garde le vent en ta faveur, avance lentement, accroupis-toi ou rampe si besoin et limite les bruits.",
      "Guide tracks title": "🐾 Traces et indices",
      "Guide tracks text": "Observe les empreintes, excréments, appels et zones de besoin. Les traces affichées par l’application correspondent aux positions observées pendant la session.",
      "Guide progress title": "🏆 Progression expert",
      "Guide progress text": "Apprends les horaires des zones, compare les réserves, prépare ton équipement et tiens compte de la pression de chasse.",
      "Open duck assistant": "🦆 Ouvrir le petit assistant",
      "15 seconds": "15 secondes",
      "10 seconds": "10 secondes",
      "20 seconds": "20 secondes",
      "30 seconds": "30 secondes",
      "Help word": "aide",
      "Write email": "✉ Écrire à justin.normand62@hotmail.com",
      "500 metres": "500 m",
      "Duck assistant title": "Ton assistant de chasse",
      "Duck assistant subtitle": "Un conseil rapide avant de partir !",
      "Duck assistant default tip": "Vérifie que ton arme et tes munitions correspondent à la classe de l’animal que tu souhaites chasser.",
      "All hunting tips": "Voir tous les conseils",
      "15 seconds short": "15 s",
      "Settings eyebrow": "CONFIGURATION DE L’APPLICATION",
      "Settings heading": "Paramètres",
      "Settings intro": "Retrouve ici les fonctionnalités de l’application et personnalise ton expérience.",
      "Settings radar title": "◎ Radar de chasse",
      "Settings radar text": "Carte interactive, animaux détectés, filtres par espèce, zones de besoin, mesure et réglage de distance de 0 à 500 mètres.",
      "Settings tracks title": "🐾 Traces observées",
      "Settings tracks text": "Affiche les positions d’animaux observées pendant la session. Cette couche ne prétend pas lire les empreintes natives du jeu.",
      "Settings Steam title": "◈ Connexion Steam",
      "Settings Steam text": "Accès à Steam et informations de compte, selon les possibilités de connexion disponibles.",
      "Settings stats title": "📊 Statistiques",
      "Settings stats text": "Suivi anonyme facultatif de l’utilisation et des connexions, uniquement si tu as donné ton accord.",
      "Settings assistant title": "🦆 Assistant de chasse",
      "Settings assistant text": "Conseils sur les armes, munitions, appeaux, équipement, vent, discrétion, traces et progression.",
      "Settings contact title": "✉ Contact",
      "Settings contact text": "Une question ou un problème ? Écris à justin.normand62@hotmail.com.",
      "Updates title": "↻ Mises à jour",
      "Updates description": "Vérifie si une nouvelle version de Just1 Compagnon est disponible.",
      "Installed version": "Version installée :",
      "Check updates": "Rechercher une mise à jour",
      "Update status idle": "Aucune recherche lancée.",
      "Update status checking": "Vérification lancée. Ferme Just1 Compagnon pour permettre l’installation si une mise à jour est disponible.",
      "Update status error": "Impossible de lancer la vérification : {message}",
      "Assistant preferences": "Préférences de l’assistant",
      "Enable duck assistant": "Activer le canard assistant",
      "Automatic tips": "Afficher les conseils automatiques",
      "Popup duration": "Durée d’affichage des fenêtres",
      "Popup close note": "Les fenêtres de conseil peuvent être fermées immédiatement avec la petite croix.",
      "Contact eyebrow": "ASSISTANCE & CONTACT",
      "Need help": "Besoin d’",
      "Contact description": "Tu rencontres un problème avec Just1 Compagnon, tu as une question ou tu souhaites signaler un dysfonctionnement ? Tu peux me contacter directement par e-mail.",
      "Contact note": "Pour faciliter le dépannage, pense à préciser ta version de Just1 Compagnon, ton système Windows et à joindre une capture d’écran du problème si possible. Ne joins jamais de mot de passe ni de clé secrète.",
      "Donation eyebrow": "SOUTENIR LE PROJET",
      "Donation title": "Aider Just1 Compagnon à évoluer",
      "Donation description": "Tu apprécies l’application et tu souhaites contribuer à son développement ? Tu peux soutenir le projet par un don volontaire. Chaque contribution aide à financer les améliorations, les nouvelles fonctionnalités et le développement de mes applications.",
      "PayPal label": "PayPal :",
      "PayPal handle": "@seel0501",
      "Donation button": "♥ Soutenir le projet avec PayPal",
      "Donation note": "Les dons sont entièrement facultatifs. L’application reste gratuite et toutes ses fonctionnalités restent accessibles sans donation. Merci pour ton soutien !",
      "Account identity eyebrow": "COMPTE & IDENTITÉ",
      "Connection heading": "Connexion",
      "Steam connection description": "Connecte-toi à Steam dans ton navigateur pour retrouver ton compte. Just1 Compagnon ne te demandera jamais ton mot de passe directement.",
      "Open Steam": "Ouvrir Steam",
      "Steam connection limitation": "La connexion Steam intégrée et la récupération automatique de l'identifiant nécessitent une validation OpenID côté serveur. Cet écran rétablit l'accès à Steam, mais ne prétend pas enregistrer une session tant que cette validation n'est pas implémentée.",
      "Hunting companion eyebrow": "TON COMPAGNON DE TERRAIN",
      "Hunting radar card": "Radar de chasse",
      "Hunting radar card description": "Accède à la carte, aux zones de besoin, aux animaux et aux informations de population.",
      "Go to radar": "Accéder au radar",
      "Steam account card": "Compte Steam",
      "Steam account card description": "Retrouve l'espace de connexion Steam et les informations de ton compte.",
      "Open connection": "Ouvrir la connexion",
      "Preparation card": "Préparation",
      "Preparation card description": "Vérifie que le jeu et tes sauvegardes sont accessibles avant de partir chasser.",
      "Prepare my hunt": "Préparer ma chasse",
      "Welcome to": "Bienvenue dans",
      "Just1 Compagnon name": "Just1 Compagnon",
      "Home intro": "Ton compagnon d’assistance pour préparer tes sorties, consulter tes réserves et retrouver les informations utiles.",
      "Purpose heading": "Créé à but d’aide et non de triche",
      "Purpose description": "Just1 Compagnon est un outil d’assistance conçu pour améliorer ton expérience de jeu : informations, radar et outils pratiques.",
      "Purpose statement": "Il ne modifie pas le jeu et n’apporte aucun avantage déloyal.",
      "Open radar": "Ouvrir le radar",
      "Connect Steam": "Connecter Steam",
      "Home tab": "Accueil",
      "Radar tab": "Radar",
      "Steam tab": "Connexion Steam",
      "Assistant tab": "Assistant de chasse",
      "Contact tab": "Contact",
      "Settings tab": "Paramètres",
      "Just1 welcome eyebrow": "JUST1 COMPAGNON · THE HUNTER CALL OF THE WILD",
      "Just1 Compagnon · theHunter: Call of the Wild":
        "Just1 Compagnon · compagnon theHunter: Call of the Wild",
      "Just1 Compagnon — hunting companion for theHunter: Call of the Wild: animal population, colour maps, need zones and live radar.":
        "Just1 Compagnon — compagnon de chasse pour theHunter: Call of the Wild : population animale, cartes couleur, zones de besoin et radar en direct.",
      "Noscript message": "Just1 Compagnon a besoin de JavaScript pour lire le scan et afficher la carte.",
      "Just1 brand": "Just1 Compagnon",
      "Save folder help": "Just1 Compagnon ne trouve pas le dossier de sauvegarde du jeu. Indique le chemin du dossier contenant les fichiers animal_population_*.",
      "hunting companion": "compagnon de chasse",
      "Live animal": "Animal vivant",
      "Trophy": "Trophée",
      "Trophy detected": "Trophée repéré",
      "Animal detected in game": "Animal repéré en jeu",
      "Distance": "Éloignement",
      "Sex": "Sexe",
      "Fur": "Pelage",
      "Fur rarity": "Rareté de la fourrure",
      "Weight": "Poids",
      "Score": "Score",
      "Trophy score": "Score de trophée",
      "Unknown fur": "Non déterminé",
      "Unavailable": "Non disponible",
      "Medal": "Médaille",
      "Last known position — animal not currently simulated": "Dernière position connue — animal non simulé actuellement",
      "Animal detected — species and position available; extra details are not provided by the live scan.": "Animal repéré : espèce et position disponibles. Le radar ne fournit pas d'autres détails pour cet animal.",

      /* top bar */
      "Reserve": "Réserve",
      "Change reserve": "Changer de réserve",
      "Choose a reserve": "Choisir une réserve",
      "Loading…": "Chargement…",
      "Live save": "Sauvegarde en direct",
      "Sample data": "Données d'exemple",
      "No data": "Aucune donnée",
      "Filters": "Filtres",
      "Switch to light theme": "Passer au thème clair",
      "Switch to dark theme": "Passer au thème sombre",
      "Switch language": "Changer de langue",
      "Close filters": "Fermer les filtres",

      /* filters — need zones */
      "Need zones": "Zones de besoin",
      "Need zone types": "Types de zones de besoin",
      "Zones outside the selected hour stay on the map, dimmed. The species filter below applies to zones as well.":
        "Les zones hors de l'heure sélectionnée restent sur la carte, en retrait. Le filtre d'espèces ci-dessous s'applique aussi aux zones.",
      "Feed zone": "Zone d'alimentation",
      "Drink zone": "Zone d'abreuvement",
      "Rest zone": "Zone de repos",
      "Feed": "Alimentation",
      "Drink": "Abreuvement",
      "Rest": "Repos",

      /* filters — species */
      "Species": "Espèces",
      "species": "espèce",
      "All": "Tout",
      "None": "Aucun",
      "Search species…": "Rechercher une espèce…",
      "Search species": "Rechercher une espèce",
      "Clear species search": "Effacer la recherche d'espèce",
      "No species match “{term}”.": "Aucune espèce ne correspond à «" + NNBSP + "{term}" + NBSP + "».",
      "All day": "Toute la journée",

      /* filters — population */
      "Live animals": "Animaux en direct",
      "waiting for the game…": "en attente du jeu…",
      "looking for the animals around you…": "recherche des animaux autour de vous…",
      "The game is running {reserve}.": "Le jeu tourne sur {reserve}.",
      "Open that reserve": "Ouvrir cette réserve",
      "Population": "Population",
      "Individual positions are not saved — the Live layer reads them from the running game":
        "Positions individuelles non enregistrées — la couche « Direct » les lit dans le jeu en cours",
      "Sex": "Sexe",
      "Any": "Indifférent",
      "Male": "Mâle",
      "Female": "Femelle",
      "Unknown": "Inconnu",
      "Medal": "Médaille",
      "Medal tier": "Niveau de médaille",
      "Fur rarity": "Rareté de la fourrure",
      "Visibility": "Visibilité",
      "Hide scripted animals": "Masquer les animaux scriptés",
      "Hide great ones": "Masquer les Great Ones",
      "Reset all filters": "Réinitialiser les filtres",

      /* medals */
      "Great One": "Great One",
      "Diamond": "Diamant",
      "Gold": "Or",
      "Silver": "Argent",
      "Bronze": "Bronze",

      /* furs */
      "Common": "Commune",
      "Uncommon": "Peu commune",
      "Rare": "Rare",
      "Very rare": "Très rare",
      "Super rare": "Super rare",
      "(relative)": "(relatif)",

      /* side panels */
      "Active hours": "Heures d'activité",
      "Tick a single species to see when its zones are active.":
        "Cochez une seule espèce pour voir quand ses zones sont actives.",
      "No zone for this species": "Aucune zone pour cette espèce",
      "Where to hunt": "Où chasser",
      "Tick a single species to compare reserves.":
        "Cochez une seule espèce pour comparer les réserves.",
      "No reserve has this species": "Aucune réserve n'abrite cette espèce",
      "{name}: {total} animals, {diamond} diamond, {gold} gold":
        "{name} : {total} animaux, {diamond} diamants, {gold} or",
      "Alerts": "Alertes",
      "Warn when a live animal comes within 120 m":
        "Alerter quand un animal vivant passe à moins de 120 m",
      "Nearby": "Proximité",
      "Watching for new diamonds and great ones.":
        "À l'affût des nouveaux diamants et Great Ones.",
      "No change since the last scan.": "Aucun changement depuis le dernier scan.",
      "History": "Historique",
      "No daily snapshot recorded yet.": "Aucun instantané quotidien enregistré.",
      "Harvests": "Tableau de chasse",
      "No harvest recorded yet.": "Aucun prélèvement enregistré.",

      /* map chrome */
      "Reserve map": "Carte de la réserve",
      "In-game time": "Heure du jeu",
      "In-game hour": "Heure du jeu",
      "Follow the in-game clock": "Suivre l'horloge du jeu",
      "Auto": "Auto",
      "Manual": "Manuel",
      "The hour follows the in-game clock — click for manual":
        "L'heure suit l'horloge du jeu — cliquez pour passer en manuel",
      "Manual hour — click to follow the in-game clock":
        "Heure manuelle — cliquez pour suivre l'horloge du jeu",
      "Following the in-game clock ({hhmm})": "Suit l'horloge du jeu ({hhmm})",
      " — last write {n} s ago": " — dernière écriture il y a {n}" + NNBSP + "s",
      "Need zones active at this hour": "Zones de besoin actives à cette heure",
      "active": "actives",
      "Need zone map. Drag to pan, scroll to zoom, double-click to reset.":
        "Carte des zones de besoin. Glissez pour déplacer, molette pour zoomer, double-clic pour réinitialiser.",
      "Drag to pan · scroll to zoom · double-click to reset":
        "Glisser pour déplacer · molette pour zoomer · double-clic pour réinitialiser",
      "Diamond detected": "Diamant détecté",
      "Dismiss": "Fermer",
      "Map controls": "Commandes de la carte",
      "Zoom in": "Zoomer",
      "Zoom in (+)": "Zoomer (+)",
      "Zoom out": "Dézoomer",
      "Zoom out (−)": "Dézoomer (−)",
      "Fit map": "Ajuster la carte",
      "Fit the whole reserve map in the view":
        "Afficher toute la carte de la réserve dans la vue",
      "Fit zones": "Ajuster les zones",
      "Zoom to the zones currently shown": "Zoomer sur les zones affichées",
      "Reset view": "Réinitialiser la vue",
      "Reset view (0)": "Réinitialiser la vue (0)",
      "Live": "Direct",
      "Toggle live animals read from the running game":
        "Afficher ou masquer les animaux lus dans le jeu en cours",
      "Pressure": "Pression",
      "Hunting pressure. Placement is measured on Silver Ridge Peaks from two in-game alert zones; other reserves are still a rough guess.":
        "Pression de chasse. Position mesurée sur Silver Ridge Peaks à partir de deux zones d'alerte relevées en jeu ; les autres réserves restent approximatives.",
      "Trails": "Traces",
      "Show where animals have been observed during this session":
        "Montrer où les animaux ont été observés pendant cette session",
      "Route": "Tournée",
      "Order the active zones into a short tour from your position":
        "Ordonner les zones actives en une courte tournée depuis votre position",
      "Measure": "Mesure",
      "Click two points on the map to measure distance and bearing":
        "Cliquez deux points sur la carte pour mesurer distance et azimut",

      /* legend */
      "Legend": "Légende",
      "feed": "alimentation",
      "drink": "abreuvement",
      "rest": "repos",
      "inactive now": "inactives",
      "Animals": "Animaux",
      "in the list": "dans la liste",
      "ring = female": "anneau = femelle",
      "stem = male": "hampe = mâle",
      "halo = rare fur": "halo = fourrure rare",

      /* tooltip */
      "Zone": "Zone",
      "active now": "active maintenant",
      "Altitude": "Altitude",
      "Unknown animal type": "Espèce inconnue",
      "Type hash {hash}": "Hash de type {hash}",
      "No animal type in this scan": "Aucun type d'espèce dans ce scan",

      /* empty / loading states */
      "No save folder found": "Aucune sauvegarde trouvée",
      "Save folder path": "Chemin du dossier de sauvegarde",
      /* the input's placeholder is a path example: the same in every language, so it is
         left out of the table (a translation identical to the key fails the i18n check)
       */
      "Use this folder": "Utiliser ce dossier",
      "Where is that folder?": "Où est ce dossier ?",
      "Open Explorer, paste %USERPROFILE% in the address bar, then look for Documents\\Avalanche Studios\\COTW\\Saves. If it is not there, look in OneDrive\\Documents\\Avalanche Studios\\COTW\\Saves. Inside Saves there is a folder whose name is 17 digits; open it (it contains animal_population_0, animal_population_9, …), click once in the address bar to get the path as text, and paste it above.":
        "Ouvre l'Explorateur, colle %USERPROFILE% dans la barre d'adresse, puis cherche Documents\\Avalanche Studios\\COTW\\Saves. S'il n'y est pas, regarde dans OneDrive\\Documents\\Avalanche Studios\\COTW\\Saves. Dans Saves il y a un dossier dont le nom fait 17 chiffres : ouvre-le (il contient animal_population_0, animal_population_9, …), clique une fois dans la barre d'adresse pour obtenir le chemin en texte, et colle-le ci-dessus.",
      "Folders searched:": "Dossiers cherchés :",
      "Paste the folder path first.": "Colle d'abord le chemin du dossier.",
      "That folder does not exist.": "Ce dossier n'existe pas.",
      "There is no animal_population_* file in that folder, or in the folder inside it.":
        "Aucun fichier animal_population_* dans ce dossier, ni dans le dossier qu'il contient.",
      "That folder was refused.": "Ce dossier a été refusé.",
      "Folder accepted — reloading…": "Dossier accepté — rechargement…",
      "No need zones found": "Aucune zone de besoin trouvée",
      "Discover food, water and rest spots in game, then scan again.":
        "Découvrez des zones de nourriture, d'eau et de repos en jeu, puis relancez un scan.",
      "Discover food, water and rest spots in game, then scan again — they will appear here.":
        "Découvrez des zones de nourriture, d'eau et de repos en jeu, puis relancez un scan — elles apparaîtront ici.",
      "Need zones unavailable": "Zones de besoin indisponibles",
      "The zone endpoint did not answer. The reserve map and the population list are still shown.":
        "L'endpoint des zones n'a pas répondu. La carte de la réserve et la liste de population restent affichées.",
      "No zones for the selected species": "Aucune zone pour les espèces sélectionnées",
      "These species have no discovered need zones on this reserve yet. Widen the species filter to see the rest.":
        "Ces espèces n'ont pas encore de zone de besoin découverte sur cette réserve. Élargissez le filtre d'espèces pour voir le reste.",
      "All zone types are hidden": "Tous les types de zones sont masqués",
      "Enable feed, drink or rest zones in the filters to see them again.":
        "Réactivez les zones d'alimentation, d'abreuvement ou de repos dans les filtres pour les revoir.",
      "Show all zone types": "Afficher tous les types de zones",
      "Reading population and zones…": "Lecture de la population et des zones…",
      "Could not read the scan": "Impossible de lire le scan",
      "No animals in this reserve.": "Aucun animal dans cette réserve.",
      "No animals match the current filters.": "Aucun animal ne correspond aux filtres.",

      /* list */
      "Animal list": "Liste des animaux",
      "Close animal list": "Fermer la liste des animaux",
      "scanned population": "population scannée",
      "Sort animals": "Trier les animaux",
      "Weight": "Poids",
      "Score": "Score",
      "Rating": "Note",
      "Sort by {key}": "Trier par {key}",
      "Sort by species": "Trier par espèce",
      "Sort by weight": "Trier par poids",
      "Sort by score": "Trier par score",
      "Sort by trophy rating": "Trier par note de trophée",
      "Sort by medal tier": "Trier par niveau de médaille",
      ", ascending": " (croissant)",
      ", descending": " (décroissant)",
      /* lowercase forms: the sort bar's aria-label reads like a sentence
         ("species" itself is defined with the species filter, above) */
      "weight": "poids",
      "score": "score",
      "trophy rating": "note de trophée",
      "medal tier": "niveau de médaille",
      "Download the filtered list as CSV": "Télécharger la liste filtrée au format CSV",
      "Scripted animal": "Animal scripté",
      "New": "Nouveau",
      "Spawned {when}": "Apparu {when}",
      "{n} new animal": "{n} nouvel animal",
      "{n} new animals": "{n} nouveaux animaux",
      "Percentile within this reserve — no per-species trophy thresholds for this species":
        "Percentile dans cette réserve — aucun seuil de trophée par espèce pour cette espèce",
      "Panels": "Panneaux",

      /* summary line */
      "animal": "animal",
      "animals": "animaux",
      "diamond": "diamant",
      "diamonds": "diamants",
      "great one": "Great One",
      "great ones": "Great Ones",
      "rare fur": "fourrure rare",
      "rare furs": "fourrures rares",
      "{n} of {total}": "{n} sur {total}",
      "{n} of {total} species selected — applies to the list and the map":
        "{n} sur {total} espèces sélectionnées — s'applique à la liste et à la carte",

      /* counts, titles */
      "No “{medal}” animals in this scan": "Aucun animal «" + NNBSP + "{medal}" + NBSP + "» dans ce scan",
      "{active} of {total} active at {hour}": "{active} sur {total} actives à {hour}",

      /* reserve picker + header */
      "No reserves found": "Aucune réserve trouvée",
      "Reserve {n}": "Réserve {n}",
      "not played": "non jouée",
      "Could not load reserves": "Impossible de charger les réserves",
      "Unknown reserve": "Réserve inconnue",
      "scanned {when}": "scanné {when}",
      "(index {n})": "(indice {n})",
      " · zones {confidence}": " · zones {confidence}",
      "The local API was not reachable, so the bundled sample reserve is shown.":
        "L'API locale est injoignable : la réserve d'exemple embarquée est affichée.",
      "Population loaded from the scanner.": "Population lue par le scanner.",
      "Sample need zones · {confidence}": "Zones de besoin d'exemple · {confidence}",
      "Need zone endpoint unavailable": "Endpoint des zones de besoin indisponible",
      "Need zones from the save scan": "Zones de besoin issues du scan de sauvegarde",

      /* fatal / notes */
      "This browser cannot draw the map layer (no 2D canvas).":
        "Ce navigateur ne peut pas dessiner la carte (canvas 2D indisponible).",
      "The scan could not be read: {message}": "Le scan n'a pas pu être lu : {message}",
      "unknown error": "erreur inconnue",
      "No population data was returned and no bundled sample is available.":
        "Aucune donnée de population reçue et aucun exemple embarqué disponible.",
      "The scan JSON could not be understood.": "Le JSON du scan n'a pas pu être interprété.",
      "Startup failed: {message}": "Le démarrage a échoué : {message}",
      "Reserve map image missing — plotting on a schematic grid":
        "Image de la carte manquante — tracé sur une grille schématique",
      "Need zones unavailable — only the population could be loaded":
        "Zones de besoin indisponibles — seule la population a pu être chargée",
      "Hunting pressure has no measured placement for this reserve yet — its position is a rough guess. Silver Ridge Peaks is calibrated.":
        "La pression de chasse n'a pas encore de position mesurée sur cette réserve — son placement est approximatif. Silver Ridge Peaks est calibrée.",

      /* live card */
      "not available — {error}": "indisponible — {error}",
      "you {x}, {z}": "vous {x}, {z}",
      "within {r} m": "dans un rayon de {r}" + NNBSP + "m",
      "saved {n} s ago": "enregistré il y a {n}" + NNBSP + "s",
      " — click to centre the map": " — cliquez pour centrer la carte",
      "live on the map": "en direct sur la carte",
      "reading the reserve from game memory (about 2 minutes)…": "lecture de la réserve en mémoire (environ 2 minutes)…",
      "none of these medals in the loaded reserve": "aucune de ces médailles dans la réserve chargée",
      "{n} animals tracked · beyond 500 m the position is the last one the game simulated": "{n} animaux suivis · au-delà de 500" + NNBSP + "m, c'est la dernière position simulée par le jeu",
      "not simulated yet: last known position": "pas encore simulé : dernière position connue",
      "Rare furs: {list}": "Fourrures rares :" + NNBSP + "{list}",

      /* alerts */
      "{kind} detected": "{kind} détecté",
      "Animal nearby": "Animal proche",
      "TR {score}": "TR" + NNBSP + "{score}",
      "Watching {n} reserve(s) · checks every {s} s":
        "Surveillance de {n} réserve(s) · vérification toutes les {s}" + NNBSP + "s",
      "Waiting for a populated save…": "En attente d'une sauvegarde peuplée…",
      "new": "nouveau",
      "gone": "disparu",
      "{n} m away": "à {n}" + NNBSP + "m",

      /* route, csv */
      "No player position yet — is the game running?":
        "Pas encore de position du joueur — le jeu est-il lancé ?",
      "No zone to visit with the current filters.":
        "Aucune zone à visiter avec les filtres actuels.",
      "CSV export is not available in this browser.":
        "L'export CSV n'est pas disponible dans ce navigateur."
    },

    /* ── English: the source language, so nothing to override ────────────── */
    en: {}
  };

  function warn(message) {
    if (global.console && console.warn) console.warn("[i18n] " + message);
  }

  function readStored() {
    try {
      var saved = global.localStorage.getItem(STORE);
      if (saved && Object.prototype.hasOwnProperty.call(DICT, saved)) return saved;
    } catch (err) { /* storage can be blocked (file://, private mode) */ }
    return null;
  }

  var current = readStored() || DEFAULT;

  /** Look up `key` in the active locale, then interpolate {placeholders}. */
  function t(key, vars) {
    var table = DICT[current] || {};
    var text = Object.prototype.hasOwnProperty.call(table, key) ? table[key] : null;
    if (text == null) {
      /* English is the source: the key itself is the English string. */
      text = key;
      if (current !== "en" && DICT.fr && !Object.prototype.hasOwnProperty.call(DICT.fr, key)) {
        warn("missing translation: " + JSON.stringify(key));
      }
    }
    if (vars) {
      text = text.replace(/\{(\w+)\}/g, function (match, name) {
        return Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : match;
      });
    }
    return text;
  }

  /**
   * Split a translated string around one placeholder, so the caller can put real
   * markup (a <b>) at that spot: split("No species match “{term}”.", "term")
   * → ["Aucune espèce ne correspond à « ", " »."].
   */
  function split(key, placeholder) {
    var text = t(key);
    var token = "{" + placeholder + "}";
    var at = text.indexOf(token);
    if (at < 0) return [text, ""];
    return [text.slice(0, at), text.slice(at + token.length)];
  }

  /** Rewrite every tagged node under `root` (default: the whole document). */
  function apply(root) {
    root = root || global.document;
    if (!root || !root.querySelectorAll) return;
    var ATTRS = ["title", "aria-label", "placeholder", "alt", "content"];
    var nodes = root.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].textContent = t(nodes[i].getAttribute("data-i18n"));
    }
    for (var a = 0; a < ATTRS.length; a++) {
      var attr = ATTRS[a];
      var tagged = root.querySelectorAll("[data-i18n-" + attr + "]");
      for (var j = 0; j < tagged.length; j++) {
        tagged[j].setAttribute(attr, t(tagged[j].getAttribute("data-i18n-" + attr)));
      }
    }
    if (global.document && global.document.documentElement) {
      global.document.documentElement.lang = current;
    }
  }

  function setLocale(next) {
    if (!Object.prototype.hasOwnProperty.call(DICT, next) || next === current) return false;
    try { global.localStorage.setItem(STORE, next); } catch (err) { /* ignore */ }
    /* Every label is resolved into constants at load time; reloading is the only
       way to switch without leaving a half-translated screen behind. */
    if (global.location && global.location.reload) {
      global.location.reload();
      return true;
    }
    current = next;
    apply();
    return true;
  }

  function toggle() {
    return setLocale(current === "fr" ? "en" : "fr");
  }

  function wire() {
    var doc = global.document;
    if (!doc) return;
    var btn = doc.getElementById("btnLang");
    if (btn && !btn.dataset.i18nWired) {
      btn.dataset.i18nWired = "1";
      btn.addEventListener("click", function (ev) {
        ev.preventDefault();
        toggle();
      });
    }
    var code = doc.getElementById("langCode");
    if (code) code.textContent = current.toUpperCase();
    apply(doc);
    if (doc.documentElement.classList) doc.documentElement.classList.remove("i18n-pending");
  }

  global.I18N = {
    t: t,
    split: split,
    apply: apply,
    setLocale: setLocale,
    toggle: toggle,
    locale: function () { return current; },
    locales: ["fr", "en"],
    names: NAMES,
    /** Decimal separator for displayed numbers (fr uses the comma). */
    decimal: function () { return current === "fr" ? "," : "."; },
    /** BCP-47 tag for Intl / toLocaleString. */
    dateLocale: function () { return current === "fr" ? "fr-FR" : "en-GB"; },
    dictionary: DICT
  };

  /* This script is loaded at the end of <body>, so the markup is already parsed
     and the first (and only) paint can carry the translated text. */
  if (global.document) {
    if (global.document.readyState === "loading") {
      global.document.addEventListener("DOMContentLoaded", wire);
    } else {
      wire();
    }
  }
})(typeof window !== "undefined" ? window : this);
