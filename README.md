# Serveur de mises a jour - Just1 Compagnon

Ce depot GitHub Pages est reserve aux fichiers publics de mise a jour de Just1 Compagnon.

## Etat initial

- Canal : `stable`
- Version de reference : `2.2.9`
- Aucune mise a jour n'est publiee (`files` vide et `full_package` a `null`).
- Le client de mise a jour de l'application doit encore etre integre et teste avant toute publication.

## Fichiers

- `manifest.json` : description de la version disponible.
- `releases/` : emplacement reserve aux archives de mise a jour publiees.

## Securite - important

Ne publiez jamais de cle privee de signature, de secret Supabase, de mot de passe ou de jeton dans ce depot. La cle privee de signature devra rester uniquement sur le PC de publication. La cle publique pourra etre integree au programme de mise a jour apres validation du protocole de signature.

Ne modifiez pas `latest_version`, `files`, `deleted_paths`, `full_package` ou `signature` pour annoncer une nouvelle version tant que le programme client et le processus de signature ne sont pas finalises.
