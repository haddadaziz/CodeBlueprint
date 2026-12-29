export type Pattern = {
  slug: string;
  title: string;
  summary: string;
  category: string; // slug de la catégorie
  imageAlt: string;
  problem: string[];
  principle: string[];
  codeExplanation: string;
  advantages: string[];
  limits: string[];
  useCases: string[];
};

// Le code de chaque cours est dans data/exemples/<slug>.ts
// et son schéma dans public/images/<slug>.svg
export const patterns: Pattern[] = [
  {
    slug: "singleton",
    title: "Singleton",
    summary: "Garantir qu'une classe n'a qu'une seule instance, partagée par toute l'application.",
    category: "creational",
    imageAlt: "Schéma du Singleton : la page produit et le menu utilisent la même instance de Panier.",
    problem: [
      "Dans une boutique en ligne, le panier est utilisé à plusieurs endroits : la page produit, le menu, la page de paiement. Si chaque partie du site crée son propre panier avec « new Panier() », on se retrouve avec plusieurs paniers différents.",
      "Le client ajoute un clavier, mais le menu affiche toujours zéro article. Il faut donc un moyen d'être sûr que tout le monde travaille avec le même objet.",
    ],
    principle: [
      "La classe garde elle-même son unique instance dans un attribut statique. Son constructeur est privé, donc personne ne peut faire « new » depuis l'extérieur.",
      "Pour obtenir l'objet, on passe par une méthode statique, souvent appelée getInstance(). Au premier appel, elle crée l'objet. Aux appels suivants, elle renvoie celui qui existe déjà.",
    ],
    codeExplanation:
      "La page produit et le menu appellent getInstance() chacun de leur côté, mais ils reçoivent le même panier. C'est pour ça que le compteur affiche 2.",
    advantages: [
      "On est sûr qu'il existe une seule instance.",
      "L'objet est accessible facilement depuis tout le code.",
      "L'objet est créé seulement au moment où on en a besoin.",
    ],
    limits: [
      "C'est presque une variable globale : on ne voit pas facilement qui la modifie.",
      "Les tests sont plus compliqués, car l'état reste entre deux tests.",
      "Côté serveur, une instance partagée peut mélanger les données de plusieurs utilisateurs.",
    ],
    useCases: [
      "Un objet de configuration lu une seule fois au démarrage.",
      "Un journal (logger) commun à toute l'application.",
      "Une connexion à une base de données partagée.",
    ],
  },
  {
    slug: "factory-method",
    title: "Factory Method",
    summary: "Laisser les sous-classes décider quel objet il faut créer.",
    category: "creational",
    imageAlt: "Schéma de Factory Method : le service comptable crée une facture et le service juridique crée un contrat.",
    problem: [
      "Une entreprise a un logiciel qui traite des factures. Le code contient « new Facture() » un peu partout. Un jour, le service juridique veut utiliser le même logiciel pour ses contrats.",
      "On peut ajouter des « if » pour choisir entre une facture et un contrat, mais il faudra recommencer pour chaque nouveau type de document. Le code devient long et on risque de casser ce qui marchait.",
    ],
    principle: [
      "On remplace le « new » par un appel à une méthode, par exemple creerDocument(). La classe de base ne connaît que l'interface Document, elle ne sait pas quel objet elle va recevoir.",
      "Chaque sous-classe écrit sa version de cette méthode et renvoie le document qui lui convient. Pour ajouter un nouveau type, on ajoute une classe au lieu de modifier les anciennes.",
    ],
    codeExplanation:
      "La méthode traiter() est écrite une seule fois dans Service. Elle marche pour les factures et pour les contrats, parce que chaque service fabrique son propre document.",
    advantages: [
      "Le code principal ne dépend pas des classes concrètes.",
      "On ajoute un nouveau type sans modifier le code existant.",
      "La création est rangée à un seul endroit.",
    ],
    limits: [
      "Il faut créer plusieurs classes, même pour un petit besoin.",
      "Le code est moins direct à lire au début.",
    ],
    useCases: [
      "Créer différents types de documents ou d'exports (PDF, CSV).",
      "Envoyer des notifications par e-mail, SMS ou push.",
      "Écrire une bibliothèque où l'utilisateur ajoute ses propres classes.",
    ],
  },
  {
    slug: "adapter",
    title: "Adapter",
    summary: "Faire travailler ensemble deux classes qui n'ont pas la même interface.",
    category: "structural",
    imageAlt: "Schéma de l'Adapter : l'application parle à MeteoAdapter, qui appelle le service américain.",
    problem: [
      "Notre application affiche la météo en degrés Celsius. On trouve une bibliothèque pratique, mais elle donne les températures en Fahrenheit et ses méthodes n'ont pas les mêmes noms que les nôtres.",
      "On ne peut pas modifier cette bibliothèque. Et si on change toute notre application pour elle, il faudra tout refaire le jour où on choisira un autre service.",
    ],
    principle: [
      "On crée une classe au milieu, l'adaptateur. Elle respecte l'interface attendue par notre application et elle contient l'objet incompatible.",
      "Quand on appelle l'adaptateur, il traduit la demande, appelle la bibliothèque, puis convertit le résultat. C'est la même idée qu'un adaptateur de prise quand on voyage.",
    ],
    codeExplanation:
      "La fonction afficherMeteo() ne connaît que l'interface Meteo. Elle ne sait pas que la température venait d'un service en Fahrenheit : l'adaptateur a fait la conversion.",
    advantages: [
      "On réutilise une classe existante sans la modifier.",
      "La conversion est à un seul endroit.",
      "On peut changer de bibliothèque en écrivant un nouvel adaptateur.",
    ],
    limits: [
      "Cela ajoute une classe de plus à comprendre.",
      "Si on contrôle les deux classes, il est parfois plus simple d'en modifier une.",
    ],
    useCases: [
      "Utiliser une API externe avec un format différent.",
      "Garder un ancien code qui marche dans un nouveau projet.",
      "Remplacer un service de paiement par un autre.",
    ],
  },
  {
    slug: "decorator",
    title: "Decorator",
    summary: "Ajouter des fonctionnalités à un objet en l'enveloppant, sans modifier sa classe.",
    category: "structural",
    imageAlt: "Schéma du Decorator : les olives enveloppent le fromage, qui enveloppe la pizza simple.",
    problem: [
      "Une pizzeria propose une pizza simple et des suppléments : fromage, olives, champignons. On pourrait créer une classe PizzaFromage, une classe PizzaOlives, puis une classe PizzaFromageOlives.",
      "Avec trois suppléments, il y a déjà huit combinaisons possibles. À chaque nouveau supplément, le nombre de classes double. Ce n'est pas possible à maintenir.",
    ],
    principle: [
      "Chaque supplément devient un décorateur : une petite classe qui contient une pizza et qui respecte la même interface que la pizza.",
      "Le décorateur appelle l'objet qu'il contient, puis ajoute sa part (un texte, un prix). Comme il est lui-même une pizza, on peut le mettre dans un autre décorateur et combiner les suppléments comme on veut.",
    ],
    codeExplanation:
      "La pizza coûte 40. Le fromage ajoute 10, puis les olives ajoutent 5. Chaque classe connaît seulement son propre prix, et le total est 55.",
    advantages: [
      "On combine les fonctionnalités librement.",
      "On ajoute ou on enlève un comportement pendant l'exécution.",
      "Chaque classe reste petite et fait une seule chose.",
    ],
    limits: [
      "Avec beaucoup de couches, le débogage devient difficile.",
      "L'ordre des décorateurs peut changer le résultat.",
    ],
    useCases: [
      "Ajouter des options à un produit et calculer son prix.",
      "Ajouter un cache ou des logs autour d'un service.",
      "Compresser puis chiffrer des données avant de les enregistrer.",
    ],
  },
  {
    slug: "observer",
    title: "Observer",
    summary: "Prévenir automatiquement plusieurs objets quand quelque chose change.",
    category: "behavioral",
    imageAlt: "Schéma de l'Observer : la chaîne envoie une notification à Sara et à Omar.",
    problem: [
      "Des étudiants suivent une chaîne vidéo. Pour savoir si une nouvelle vidéo est sortie, ils peuvent aller voir la page toutes les heures, mais la plupart du temps ils y vont pour rien.",
      "À l'inverse, la chaîne pourrait écrire à tout le monde, même à ceux qui ne sont pas intéressés. Il faut un moyen de prévenir seulement les bonnes personnes, au bon moment.",
    ],
    principle: [
      "L'objet important, appelé le sujet, garde une liste d'abonnés. Il propose une méthode pour s'abonner et une autre pour se désabonner.",
      "Quand il se passe quelque chose, le sujet parcourt sa liste et appelle la même méthode sur chaque abonné. Il ne connaît pas leur classe, il sait seulement qu'ils ont cette méthode.",
    ],
    codeExplanation:
      "Pour la première vidéo, Sara et Omar sont prévenus. Ensuite Omar se désabonne, donc seule Sara reçoit la deuxième notification.",
    advantages: [
      "Le sujet et les abonnés sont indépendants.",
      "On ajoute un nouvel abonné sans modifier le sujet.",
      "Les abonnements peuvent changer pendant l'exécution.",
    ],
    limits: [
      "Si on oublie de se désabonner, l'objet reste en mémoire.",
      "Avec beaucoup d'abonnés, il est difficile de suivre ce qui se passe.",
    ],
    useCases: [
      "Les événements dans le navigateur, avec addEventListener().",
      "Les notifications et les newsletters.",
      "Mettre à jour plusieurs parties d'une interface quand une donnée change.",
    ],
  },
  {
    slug: "strategy",
    title: "Strategy",
    summary: "Choisir entre plusieurs façons de faire la même chose, même pendant l'exécution.",
    category: "behavioral",
    imageAlt: "Schéma de Strategy : la commande utilise une livraison standard, express ou un retrait en magasin.",
    problem: [
      "Une boutique calcule les frais de livraison. Au début, il y a un seul tarif. Ensuite on ajoute la livraison express, puis le retrait en magasin, et la méthode frais() se remplit de « if » et de « else ».",
      "Chaque nouveau mode de livraison oblige à modifier cette méthode. Une erreur dans un tarif peut casser tous les autres.",
    ],
    principle: [
      "On sort chaque calcul dans sa propre classe. Toutes ces classes respectent la même interface : ce sont les stratégies.",
      "La commande garde une référence vers une stratégie et lui demande le résultat. Elle ne sait pas comment il est calculé. Pour changer le calcul, on lui donne une autre stratégie.",
    ],
    codeExplanation:
      "C'est la même commande de 3 kg à chaque fois. On change seulement la stratégie, et les frais passent de 26 à 65, puis à 0.",
    advantages: [
      "On évite les longues suites de « if ».",
      "Chaque calcul peut être testé séparément.",
      "On change de comportement pendant l'exécution.",
    ],
    limits: [
      "Pour deux cas simples, un « if » suffit largement.",
      "Celui qui utilise la classe doit connaître les stratégies disponibles.",
      "En TypeScript, une simple fonction peut parfois remplacer une classe.",
    ],
    useCases: [
      "Les modes de livraison ou de paiement.",
      "Trier une liste par prix, par date ou par nom.",
      "Appliquer différentes règles de réduction.",
    ],
  },
];

export function getPattern(slug: string) {
  return patterns.find((pattern) => pattern.slug === slug);
}

export function getPatternsByCategory(category: string) {
  return patterns.filter((pattern) => pattern.category === category);
}
