export type Category = {
  slug: string;
  name: string;
  frenchName: string;
  summary: string;
  description: string[];
};

export const categories: Category[] = [
  {
    slug: "creational",
    name: "Creational",
    frenchName: "Patterns de création",
    summary: "Comment créer les objets sans écrire des « new » partout dans le code.",
    description: [
      "Les patterns de création s'occupent d'une seule question : qui crée les objets, et comment ? Quand on écrit « new » à plein d'endroits, le code devient dépendant de classes précises et il est difficile à modifier.",
      "Avec ces patterns, la création est regroupée à un endroit clair. Le reste du programme utilise les objets sans savoir comment ils ont été construits.",
    ],
  },
  {
    slug: "structural",
    name: "Structural",
    frenchName: "Patterns de structure",
    summary: "Comment assembler des classes et des objets sans tout casser.",
    description: [
      "Les patterns de structure expliquent comment assembler plusieurs objets pour former quelque chose de plus grand, un peu comme des pièces de Lego.",
      "Ils sont utiles quand deux classes ne sont pas compatibles, ou quand on veut ajouter une fonctionnalité à un objet sans modifier sa classe.",
    ],
  },
  {
    slug: "behavioral",
    name: "Behavioral",
    frenchName: "Patterns de comportement",
    summary: "Comment les objets communiquent et se partagent le travail.",
    description: [
      "Les patterns de comportement s'intéressent aux échanges entre les objets : qui fait quoi, et qui prévient qui ?",
      "Ils permettent de changer un comportement ou d'ajouter un nouvel objet dans la discussion sans réécrire ceux qui existent déjà.",
    ],
  },
];

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}
