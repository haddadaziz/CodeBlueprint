interface Livraison {
  calculer(poids: number): number;
}

class LivraisonStandard implements Livraison {
  calculer(poids: number) {
    return 20 + poids * 2;
  }
}

class LivraisonExpress implements Livraison {
  calculer(poids: number) {
    return 50 + poids * 5;
  }
}

class RetraitMagasin implements Livraison {
  calculer() {
    return 0;
  }
}

class Commande {
  constructor(
    private poids: number,
    private livraison: Livraison,
  ) {}

  // On peut changer de stratégie pendant l'exécution
  choisirLivraison(livraison: Livraison) {
    this.livraison = livraison;
  }

  frais(): number {
    return this.livraison.calculer(this.poids);
  }
}

const commande = new Commande(3, new LivraisonStandard());
console.log(commande.frais()); // 26

commande.choisirLivraison(new LivraisonExpress());
console.log(commande.frais()); // 65

commande.choisirLivraison(new RetraitMagasin());
console.log(commande.frais()); // 0
