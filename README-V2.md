# Les 3 Toques — V2, aperçu privé

V2 basée sur le commit a536a0d du dépôt 3toques/Les-3-toques. Rien n'a été poussé sur GitHub. Ne pas déployer ce dossier d'aperçu.
Les fichiers HTML fournis ont été générés en mode aperçu avec `PREVIEW=1 PORTABLE=1 node _src/build.mjs`.
Pour voir l’aperçu multilingue directement, ouvrir `fr/index.html` après décompression. Le fichier HTML autonome séparé contient le même aperçu.

- Texte et SEO : `_src/i18n/{en,ka,ru,fr}.json`, clé `v2`.
- URL d’enseigne et contact commun : `_src/config.json`. Les champs restent vides tant que les destinations ne sont pas confirmées.
- Photos : renseigner `images` dans la configuration après avoir placé les véritables photos validées dans `assets/img/`.
- Alerte d’ouverture : maquette désactivée, sans envoi ni collecte. Ne l’activer qu’après validation et test du service d’inscription.
- Chemins publics prévus : accueil, `cuisines/`, `story/`, et leurs variantes `ka/`, `ru/`, `fr/`. L’anglais garde le chemin racine de la V1.
- Pas de suivi, de QR, de panier commun, de troisième enseigne annoncée ni de lien de commande non confirmé.
