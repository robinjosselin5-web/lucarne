import AbstractSeeder from "./AbstractSeeder";
import GameSeeder from "./GameSeeder";
import UserSeeder from "./UserSeeder";

class ScoreProposalSeeder extends AbstractSeeder {
  constructor() {
    super({
      table: "score_proposal",
      truncate: true,
      dependencies: [GameSeeder, UserSeeder],
    });
  }

  run() {
    this.insert({
      game_id: this.getRef("game_proposed").insertId,
      user_id: this.getRef("user_contributor").insertId,
      home_score: 1,
      away_score: 1,
    });
  }
}

export default ScoreProposalSeeder;
