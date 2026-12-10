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

## Changer un prix

Ouvrir `data/menu.js` et modifier le nombre. Exemple : `['8 Pis', 800]` devient `['8 Pis', 850]`.
Un prix `null` s'affiche « Price by DM ». Les noms de produits restent tels qu'ils sont sur le menu de Marwa : ne pas les traduire.

## Comment le client commande

1. Il touche une taille dans le menu : l'article s'ajoute, et le total s'affiche en bas de l'écran.
2. « Copy & open Instagram » copie le message de commande (en anglais, avec les noms d'origine) et ouvre les DM de @mrw.delights.
3. Il colle le message et l'envoie. Instagram ne permet pas de pré-remplir un message, c'est pour ça qu'on passe par le copier-coller.

Le panier reste en mémoire sur le téléphone du client s'il ferme la page.

## À compléter avec Marwa

- **Paiement et horaires de livraison** : la FAQ dit « Details by DM » pour l'instant.
- **Le nom de 2 desserts** : « Crunchy cake » (dessert chocolat en pot) et « Cinnamon roll ».
- **Le texte « À propos »** : un `<!-- TODO Marwa -->` est dans `index.html`.
- **L'adresse du site** une fois en ligne : à ajouter dans les balises `og:image` et `og:url`, sinon l'aperçu du lien ne s'affiche pas partout.
- Les **zones de livraison** en dehors de la Fac Centrale.
