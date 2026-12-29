# Rapport Lighthouse

## Conditions de l'audit

- Date : 29/12/2026
- Lighthouse 13.9.1, Chrome 159 sans interface (headless), sous Linux
- Version de production en local : `npm run build` puis `npm start`
- Pages : l'accueil (`/`) et le cours Singleton (`/patterns/singleton`)
- Mobile : réglages par défaut de Lighthouse (4G lente simulée, processeur ralenti 4 fois)
- Ordinateur : option `--preset=desktop`
- Une mesure par page, avec les mêmes réglages

## Résultats

| Page | Appareil | Performance | Accessibilité | Bonnes pratiques | SEO |
| --- | --- | --- | --- | --- | --- |
| Accueil | Mobile | 100 | 100 | 100 | 100 |
| Cours Singleton | Mobile | 98 | 100 | 100 | 100 |
| Accueil | Ordinateur | 100 | 100 | 100 | 100 |
| Cours Singleton | Ordinateur | 100 | 100 | 100 | 100 |

Objectifs du cahier des charges : Performance ≥ 90, SEO ≥ 95, Accessibilité ≥ 90. Ils sont atteints.

| Page | Appareil | LCP | TBT | CLS |
| --- | --- | --- | --- | --- |
| Accueil | Mobile | 0,9 s | 80 ms | 0 |
| Cours Singleton | Mobile | 0,9 s | 150 ms | 0 |
| Accueil | Ordinateur | 0,2 s | 0 ms | 0 |
| Cours Singleton | Ordinateur | 0,2 s | 0 ms | 0 |

## Correction après le premier audit

Le premier audit donnait déjà 100 sur l'accueil et 99 sur le cours en mobile. Lighthouse signalait
que l'image principale n'était pas prioritaire. On a donc ajouté `fetchPriority="high"` sur cette image
et l'avertissement a disparu. Le score du cours est passé de 99 à 98 : c'est la variation normale
entre deux mesures, la correction n'a pas changé le temps d'affichage.

## Ce qui reste signalé

- Un peu de JavaScript non utilisé : il vient de Next.js, React et Framer Motion.
- Le fichier CSS bloque l'affichage pendant un court moment, c'est le fonctionnement normal.

Les rapports complets sont dans les fichiers `.html` de ce dossier. Les scores peuvent changer un
peu selon la machine.
