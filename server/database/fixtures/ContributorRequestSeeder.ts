import AbstractSeeder from "./AbstractSeeder";
import UserSeeder from "./UserSeeder";

class ContributorRequestSeeder extends AbstractSeeder {
  constructor() {
    super({
      table: "contributor_request",
      truncate: true,
      dependencies: [UserSeeder],
    });
  }

  run() {
    // Le contributeur l'est devenu grâce à une demande acceptée
    this.insert({
      user_id: this.getRef("user_contributor").insertId,
      motivation: "Je suis tous les matchs du FC Rivebelle depuis dix ans.",
      status: "acceptee",
      processed_at: new Date(),
    });
    // Une demande à traiter par l'admin
    this.insert({
      user_id: this.getRef("user_member").insertId,
      motivation: "Je peux saisir les scores de l'US Montclair le soir même.",
      status: "en_attente",
    });
    // Une demande refusée
    this.insert({
      user_id: this.getRef("user_0").insertId,
      motivation: this.faker.lorem.sentences(2),
      status: "refusee",
      processed_at: new Date(),
    });
  }
}

export default ContributorRequestSeeder;
