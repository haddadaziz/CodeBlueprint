# CodeBlueprint

Site de cours sur les Design Patterns, fait avec Next.js et TypeScript (Sprint 4, brief 02).

Il contient six cours répartis dans trois catégories :

- **Creational** : Singleton, Factory Method
- **Structural** : Adapter, Decorator
- **Behavioral** : Observer, Strategy

Il y a aussi une page bonus pour ouvrir un modèle 3D `.glb` dans le navigateur.

Planification : [tableau Jira](https://azizhaddad003.atlassian.net/jira/software/projects/COD/boards/236)

## Installation

Il faut Node.js 22 ou plus récent.

```bash
git clone https://github.com/haddadaziz/CodeBlueprint.git
cd CodeBlueprint
npm install
npm run dev
```

Le site est ensuite sur http://localhost:3000.

| Commande | Utilité |
| --- | --- |
| `npm run dev` | lancer le site en développement |
| `npm run build` | créer la version de production |
| `npm start` | lancer la version de production |
| `npm run lint` | vérifier le code |

Pour mettre le site en ligne, il faut définir la variable `NEXT_PUBLIC_SITE_URL` avec la vraie
adresse avant le build (voir `.env.example`). Sinon, les canonical et le sitemap utilisent
`http://localhost:3000`.

## Organisation

```
app/                      pages (App Router)
  layout.tsx              header, footer et police communs
  page.tsx                accueil
  patterns/               catalogue et cours ([slug])
  categories/[slug]/      pages de catégories
  visualiseur-3d/         page bonus
  not-found.tsx           page 404
  sitemap.ts, robots.ts   fichiers pour les robots
components/               composants réutilisés
data/                     textes des cours et des catégories
  exemples/               code TypeScript affiché dans les cours
lib/                      petites fonctions (métadonnées, couleurs, 3D)
public/images/            schémas des cours
docs/                     maquettes et rapport Lighthouse
```

Pour ajouter un cours, il faut trois choses : un objet dans `data/patterns.ts`, un fichier
`data/exemples/<slug>.ts` et un schéma `public/images/<slug>.svg`. La page, le catalogue et le
sitemap se mettent à jour tout seuls.

## Choix SEO

- Chaque page a son titre, sa description, son canonical et ses balises Open Graph. La fonction
  `createMetadata` évite de répéter le même code.
- Les cours et les catégories utilisent `generateMetadata`.
- Les cours ont des données JSON-LD (`TechArticle` et `BreadcrumbList`) qui reprennent seulement ce
  qui est visible sur la page.
- `sitemap.xml` est créé à partir des données, donc aucune page n'est oubliée.
- `robots.txt` autorise tout, car le site n'a pas de page privée.
- Les adresses sont lisibles, par exemple `/patterns/singleton`.

## Optimisations

- Toutes les pages sont créées pendant le build, avec `generateStaticParams` pour les cours et les
  catégories. Une adresse inconnue renvoie une page 404.
- Le contenu est dans des Server Components. Il y a `"use client"` seulement pour le menu, les
  animations et le visualiseur 3D.
- La coloration du code est faite pendant le build avec Shiki, sans JavaScript dans le navigateur.
- Les polices passent par `next/font` et les images par `next/image` avec leurs dimensions.
- Three.js est chargé seulement sur la page du visualiseur 3D.

## Animations et accessibilité

- Les sections et les cartes montent un peu quand elles arrivent à l'écran. On n'utilise pas
  l'opacité, donc le texte reste visible même si JavaScript ne marche pas.
- Si l'utilisateur a choisi de réduire les animations, il n'y a plus de mouvement.
- Le site se parcourt au clavier, avec un contour orange sur l'élément actif.

## Résultats Lighthouse

Mesures sur la version de production, en local :

| Page | Appareil | Performance | Accessibilité | SEO |
| --- | --- | --- | --- | --- |
| Accueil | Mobile | 100 | 100 | 100 |
| Cours Singleton | Mobile | 98 | 100 | 100 |
| Accueil | Ordinateur | 100 | 100 | 100 |
| Cours Singleton | Ordinateur | 100 | 100 | 100 |

Les conditions et les détails sont dans [docs/lighthouse](docs/lighthouse/README.md).

## Visualiseur 3D

La page `/visualiseur-3d` ouvre un fichier `.glb` choisi sur l'appareil. Rien n'est envoyé à un
serveur. Pour tester, il y a un petit modèle dans `docs/exemple.glb`. Les fichiers compressés avec
Draco ou Meshopt ne sont pas pris en charge.

## Source

Les trois familles de patterns viennent de [Refactoring.Guru](https://refactoring.guru/design-patterns/).
Les textes, les exemples et les schémas du site sont originaux.
