interface Pizza {
  nom(): string;
  prix(): number;
}

class PizzaSimple implements Pizza {
  nom() {
    return "Pizza";
  }

  prix() {
    return 40;
  }
}

// Le décorateur de base garde la pizza qu'il enveloppe
abstract class Supplement implements Pizza {
  constructor(protected pizza: Pizza) {}

  abstract nom(): string;
  abstract prix(): number;
}

class Fromage extends Supplement {
  nom() {
    return this.pizza.nom() + " + fromage";
  }

  prix() {
    return this.pizza.prix() + 10;
  }
}

class Olives extends Supplement {
  nom() {
    return this.pizza.nom() + " + olives";
  }

  prix() {
    return this.pizza.prix() + 5;
  }
}

const commande = new Olives(new Fromage(new PizzaSimple()));

console.log(commande.nom()); // Pizza + fromage + olives
console.log(commande.prix()); // 55
