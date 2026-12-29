interface Abonne {
  notifier(video: string): void;
}

class Chaine {
  private abonnes: Abonne[] = [];

  abonner(abonne: Abonne) {
    this.abonnes.push(abonne);
  }

  desabonner(abonne: Abonne) {
    this.abonnes = this.abonnes.filter((a) => a !== abonne);
  }

  publier(video: string) {
    this.abonnes.forEach((abonne) => abonne.notifier(video));
  }
}

class Etudiant implements Abonne {
  constructor(private prenom: string) {}

  notifier(video: string) {
    console.log(`${this.prenom} a reçu : ${video}`);
  }
}

const chaine = new Chaine();
const sara = new Etudiant("Sara");
const omar = new Etudiant("Omar");

chaine.abonner(sara);
chaine.abonner(omar);
chaine.publier("Apprendre TypeScript");
// Sara a reçu : Apprendre TypeScript
// Omar a reçu : Apprendre TypeScript

chaine.desabonner(omar);
chaine.publier("Apprendre Next.js");
// Sara a reçu : Apprendre Next.js
