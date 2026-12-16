# Les 3 Toques : site 3toques.ge

Site vitrine statique de Les 3 Toques (Batumi), en 4 langues :
anglais (`/`), géorgien (`/ka/`), russe (`/ru/`) et français (`/fr/`).

Aucune installation et aucun build côté hébergeur : les fichiers du dépôt sont le site.

## Mettre en ligne

1. Crée un dépôt GitHub vide.
2. Ouvre « Add file » puis « Upload files » et glisse **tout le contenu de ce dossier**
   (les dossiers `assets`, `ka`, `ru`, `fr`, `_src` et les fichiers à la racine), pas le dossier lui-même.
3. Branche l'hébergeur de ton choix sur le dépôt :
   - **Vercel** : importe le dépôt, preset « Other », aucun build command, dossier de sortie vide.
   - **GitHub Pages** : Settings > Pages > branche `main`, dossier `/ (root)`.
4. Ajoute le domaine `3toques.ge` chez l'hébergeur.

## Contenu du dépôt

| Chemin | Rôle |
| --- | --- |
| `index.html`, `ka/`, `ru/`, `fr/` | Les 4 pages, générées |
| `404.html`, `sitemap.xml`, `robots.txt`, `llms.txt`, `site.webmanifest` | SEO et fichiers techniques, générés |
| `assets/css/site.css` | Tout le style (couleurs et polices en haut du fichier) |
| `assets/js/site.js` | Mémorise la langue choisie, ferme le menu des langues |
| `assets/fonts/` | Polices embarquées (latin, cyrillique, géorgien), licence OFL |
| `assets/img/` | Icônes et image de partage |
| `_src/` | Source des pages : textes, réglages et générateur |
| `vercel.json` | Réglages Vercel (adresses avec `/` final, cache des polices). Sans effet ailleurs |

## Modifier le site

Les pages se régénèrent avec Node (18 ou plus récent), sans dépendance :

```
node _src/build.mjs
```

- **Textes** : `_src/i18n/en.json`, `ka.json`, `ru.json`, `fr.json` (mêmes clés dans les 4 fichiers).
  La zone de livraison est dans `areas.list` : ajoute une localité dans les 4 fichiers pour l'afficher partout.
- **Réglages** : `_src/config.json`.
- **Structure de la page** : `_src/page.mjs`.
- **Style** : `assets/css/site.css` (pas besoin de régénérer, sauf pour rafraîchir le cache).

Après une modification, renvoie sur GitHub les fichiers changés, en gardant leurs chemins.

### Réglages utiles (`_src/config.json`)

- `partners` : partenaires de livraison. Renseigne `url` pour transformer le nom en lien.
- `thirdToque` : `false` masque le bloc « troisième toque ».
- `images` : photos optionnelles. Dépose les fichiers dans `assets/img/` puis indique leur chemin :
  - `frenchTacos` et `casaDivina` : grandes photos des deux panneaux du haut (format portrait ou carré, 1600 px de large conseillés).
  - `hippolyte` et `charles` : portraits des chefs (format 16:10), à la place des blocs typographiques.
- `contact` : `email` et `instagram` (identifiant sans @), affichés dans le pied de page s'ils sont remplis.
- `baseUrl` : adresse du site, utilisée pour le SEO (canonical, hreflang, sitemap, partage).

## Langues

- L'anglais est la version par défaut (`x-default`). Chaque page déclare ses versions avec `hreflang`.
- À la première visite de la page d'accueil anglaise, un visiteur dont le navigateur est en géorgien,
  russe ou français est envoyé vers sa langue. Son choix dans le menu des langues est ensuite mémorisé.
- Les noms de marque (Les 3 Toques, French Tacos, Casa Divina) et les noms des chefs restent en alphabet latin.
- Le sélecteur de langue affiche des drapeaux, dessinés dans `_src/page.mjs` (objet `FLAG`).

## Au lancement

Le site est en mode « ouverture prochaine ». Le jour de l'ouverture, il faudra : renseigner les liens
des partenaires, remplacer les mentions « bientôt » par les boutons de commande, et ajouter horaires,
zone de livraison et contact.
