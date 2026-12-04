import AbstractSeeder from "./AbstractSeeder";

class ContactMessageSeeder extends AbstractSeeder {
  constructor() {
    super({ table: "contact_message", truncate: true });
  }

  run() {
    for (let i = 0; i < 3; i += 1) {
      this.insert({
        name: this.faker.person.fullName(),
        email: this.faker.internet.email().toLowerCase(),
        subject: this.faker.lorem.sentence(4),
        message: this.faker.lorem.paragraph(),
        is_processed: i === 0,
      });
    }
  }
}

export default ContactMessageSeeder;
