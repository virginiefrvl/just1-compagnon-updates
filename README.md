# Just1 Compagnon

Application Windows compagnon de chasse pour **theHunter: Call of the Wild**.

## Construire l'installateur

1. Décompresser le dossier complet.
2. Installer manuellement Python 3.11 à 3.15 (cocher « Add python.exe to PATH »).
3. Installer manuellement Inno Setup 6 : <https://jrsoftware.org/isdl.php>.
4. Double-cliquer sur `Creer_Installateur.bat` : il détecte les logiciels déjà installés et ne télécharge ni n’installe Python ou Inno Setup.
5. L’installateur créé se trouve dans `Output_Installateur/Just1Compagnon-Setup.exe`.

Le constructeur utilise la copie locale complète du moteur. Il ne retélécharge pas un Waypoint propre qui effacerait les modifications Just1.

## Fonctions

- Interface française modernisée, thème forêt sombre et ambre.
- 19 fonds de réserve en couleur intégrés directement au radar principal.
- Zones de besoin, filtres d'espèces, populations sauvegardées et historique.
- Radar en direct des animaux simulés dans la zone suivie par le jeu.
- Infobulles par survol des marqueurs animaux et trophées, avec les détails transmis par le moteur.
- Raccourci Bureau et menu Démarrer créés par l'installateur.
- Données utilisateur conservées dans `%LOCALAPPDATA%\Just1Compagnon`.

## Utilisation

Lancer le jeu puis Just1 Compagnon. Le radar local s'ouvre dans une fenêtre Edge ou Chrome autonome. Le serveur écoute uniquement sur `127.0.0.1`. Les sauvegardes et la mémoire du jeu sont consultées en lecture seule ; Just1 ne modifie pas les fichiers du jeu.

Si le navigateur autonome n'est pas disponible, l'application ouvre le navigateur par défaut et affiche une fenêtre de contrôle pour arrêter proprement le service.

## Limites à connaître

- La position des animaux vivants est lue en mémoire du jeu : les marqueurs dépendent de la détection du processus et des animaux actuellement simulés.
- Les détails d'une infobulle sont limités aux informations disponibles dans la lecture en direct. Le sexe, le poids, le score ou la médaille ne sont pas forcément fournis pour chaque animal vivant.
- Les fonds couleur sont des traitements des cartes topographiques existantes, avec leurs dimensions cartographiques et leurs coordonnées conservées. Ce ne sont pas des images satellite HDR ni une nouvelle topographie.
- La compilation de l'EXE doit être faite sous Windows. Les contrôles statiques ne remplacent pas un essai du jeu sur le PC final.

## Vérification

`Tester_Just1.bat` lance les contrôles de syntaxe, les tests du hit-test des infobulles, la couverture de traduction et la présence/dimension/couleur de chaque carte. Node.js est facultatif : les vérifications JavaScript sont lancées lorsqu'il est installé.

Consulter `RAPPORT_QUALITE.txt`, `NOTICE.md` et `JUST1_COMPAGNON_MAPS_NOTICE.txt` pour le détail des vérifications et les crédits.
