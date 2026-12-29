class Panier {
  // La seule instance de la classe
  private static instance: Panier | null = null;

  private articles: string[] = [];

  // Constructeur privé : impossible d'écrire "new Panier()" ailleurs
  private constructor() {}

  static getInstance(): Panier {
    if (Panier.instance === null) {
      Panier.instance = new Panier();
    }
    return Panier.instance;
  }

  ajouter(article: string) {
    this.articles.push(article);
  }

  compter(): number {
    return this.articles.length;
  }
}

// Depuis la page produit
const panierProduit = Panier.getInstance();
panierProduit.ajouter("Clavier");

// Depuis le menu du site
const panierMenu = Panier.getInstance();
panierMenu.ajouter("Souris");

console.log(panierMenu.compter()); // 2
console.log(panierProduit === panierMenu); // true
