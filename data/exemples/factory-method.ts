interface Document {
  ouvrir(): string;
}

class Facture implements Document {
  ouvrir() {
    return "Ouverture d'une facture";
  }
}

class Contrat implements Document {
  ouvrir() {
    return "Ouverture d'un contrat";
  }
}

abstract class Service {
  // La méthode de fabrique : chaque service choisit son document
  protected abstract creerDocument(): Document;

  traiter(): string {
    const document = this.creerDocument();
    return document.ouvrir();
  }
}

class ServiceComptable extends Service {
  protected creerDocument() {
    return new Facture();
  }
}

class ServiceJuridique extends Service {
  protected creerDocument() {
    return new Contrat();
  }
}

const services: Service[] = [new ServiceComptable(), new ServiceJuridique()];

services.forEach((service) => console.log(service.traiter()));
// Ouverture d'une facture
// Ouverture d'un contrat
