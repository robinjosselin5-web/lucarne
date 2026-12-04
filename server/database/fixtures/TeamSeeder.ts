import AbstractSeeder from "./AbstractSeeder";

const teams = [
  { name: "FC Rivebelle", city: "Rivebelle" },
  { name: "US Montclair", city: "Montclair" },
  { name: "AS Val-d'Orme", city: "Val-d'Orme" },
  { name: "Olympique Bréval", city: "Bréval" },
  { name: "SC Hautes-Roches", city: "Hautes-Roches" },
  { name: "Stade Lanvière", city: "Lanvière" },
];

class TeamSeeder extends AbstractSeeder {
  constructor() {
    super({ table: "team", truncate: true });
  }

  run() {
    teams.forEach((team, i) => {
      this.insert({ refName: `team_${i}`, ...team });
    });
  }
}

export default TeamSeeder;
