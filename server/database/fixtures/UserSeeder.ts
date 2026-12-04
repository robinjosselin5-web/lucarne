import argon2 from "argon2";
import AbstractSeeder from "./AbstractSeeder";

// Mot de passe commun aux comptes de démonstration (développement uniquement).
export const DEMO_PASSWORD = "admin";

class UserSeeder extends AbstractSeeder {
  constructor() {
    super({ table: "user", truncate: true });
  }

  async run() {
    const password = await argon2.hash(DEMO_PASSWORD);
    const termsAcceptedAt = new Date();

    const accounts = [
      {
        refName: "user_admin",
        pseudo: "admin",
        email: "admin@lucarne.test",
        role: "admin",
      },
      {
        refName: "user_contributor",
        pseudo: "contributeur",
        email: "contributeur@lucarne.test",
        role: "contributor",
      },
      {
        refName: "user_member",
        pseudo: "membre",
        email: "membre@lucarne.test",
        role: "user",
      },
    ];

    for (const account of accounts) {
      this.insert({ ...account, password, terms_accepted_at: termsAcceptedAt });
    }

    for (let i = 0; i < 5; i += 1) {
      this.insert({
        refName: `user_${i}`,
        pseudo: this.faker.internet.username(),
        email: `membre${i}@lucarne.test`,
        password,
        role: "user",
        terms_accepted_at: termsAcceptedAt,
      });
    }
  }
}

export default UserSeeder;
