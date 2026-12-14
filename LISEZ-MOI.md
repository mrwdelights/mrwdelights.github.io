# Site MRW Delights

Site d'une seule page, en anglais, sans framework, hébergé sur GitHub Pages.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Textes et structure de la page |
| `data/menu.js` | **Menu et prix** : c'est le seul fichier à modifier pour changer un prix ou ajouter un plat |
| `css/style.css` | Couleurs, polices, mise en page |
| `js/main.js` | Onglets du menu, panier, message de commande Instagram |
| `img/` | Photos en WebP (600 px et 1200 px), logo, image de partage `og-image.jpg` |
| `fonts/` | Les 4 polices (Nunito, Playfair Display droit et italique, Great Vibes), servies par le site lui-même |
| `manifest.webmanifest`, `sw.js`, `img/app/` | Site installable comme une appli (« Ajouter à l'écran d'accueil »), lisible sans connexion |
| `404.html` | Page affichée pour une adresse qui n'existe pas |
| `robots.txt`, `sitemap.xml`, `google….html` | Référencement Google. **Ne jamais supprimer le fichier `google….html`** (validation Search Console) |

## Changer un prix

Ouvrir `data/menu.js` et modifier le nombre. Exemple : `['8 Pis', 800]` devient `['8 Pis', 850]`.
Un prix `null` s'affiche « Price by DM ». Les noms de produits restent tels qu'ils sont sur le menu de Marwa : ne pas les traduire.

## Changer une photo du menu

Dans `data/menu.js`, `photo: 'onigiri'` affiche `img/onigiri-600.webp` (et `onigiri-1200.webp` sur grand écran).
- `photo` sur un **groupe** (ex. `AVOCAT`) : une grande photo pour tout le groupe, les parfums listés à côté.
- `photo` sur un **article** (ex. `Brownie`) : l'article a sa propre carte. `photo: null` affiche « Photo coming soon ».
Pour une nouvelle photo, ajouter son nom et sa taille dans la liste `IMG` en haut de `js/main.js`.

## Comment le client commande

1. Il touche une taille dans le menu : l'article s'ajoute, et le total s'affiche en bas de l'écran.
2. « Copy & open Instagram » copie le message de commande (en anglais, avec les noms d'origine) et ouvre les DM de @mrw.delights.
3. Il colle le message et l'envoie. Instagram ne permet pas de pré-remplir un message, c'est pour ça qu'on passe par le copier-coller.

Le panier reste en mémoire sur le téléphone du client s'il ferme la page.

## À compléter avec Marwa

- **Paiement et horaires de livraison** : la FAQ dit « Details by DM » pour l'instant.
- **Le nom de 2 desserts** : « Crunchy cake » (dessert chocolat en pot) et « Cinnamon roll ».
- **Le texte « Hi, I'm Marwa »** en haut de la page : un `<!-- TODO Marwa -->` est dans `index.html`.
- **Une photo du Brownie** (pour l'instant « Photo coming soon »).
- **Confirmer les photos** : onigiri crispy coupé en deux, Crunchy cake (pot au chocolat).
- Les **zones de livraison** en dehors de « la Fac centrale ».

Règle de texte : « la Fac centrale » s'écrit toujours entre guillemets (on change de langue).

## Après une modification des styles ou des scripts

Dans `index.html` (et `404.html` pour le style), augmenter le numéro `?v=` du fichier modifié, par exemple `css/style.css?v=6` devient `?v=7`, et faire de même dans la liste `CORE` en haut de `sw.js`. Les visiteurs reçoivent ainsi tout de suite la nouvelle version.
Un changement de prix dans `data/menu.js` n'a pas besoin de ça : le menu est toujours relu en ligne en priorité.

## Ce que Google lit

- Le titre, la description et les données « schema.org » en haut de `index.html` (nom, autres noms comme Mrw.Delights, zone de livraison).
- Le menu avec les prix, généré automatiquement depuis `data/menu.js` (rien à faire).
- `sitemap.xml` liste la page et ses photos (pour Google Images).
