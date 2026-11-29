import AbstractSeeder from "./AbstractSeeder";
import TeamSeeder from "./TeamSeeder";

// Date relative à aujourd'hui (négatif = passé), heure en UTC.
// 14 h UTC = 15 h à Paris en hiver.
const daysFromNow = (days: number, hourUtc: number) => {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() + days);
  date.setUTCHours(hourUtc, 0, 0, 0);
  return date;
};

type GameData = {
  home: number;
  away: number;
  days: number;
  hour: number;
  competition: string;
  score?: [number, number];
  proposed?: boolean;
  refName?: string;
};

const games: GameData[] = [
  // Matchs passés, score validé
  {
    home: 0,
    away: 1,
    days: -14,
    hour: 14,
    competition: "Régional 1",
    score: [2, 1],
  },
  {
    home: 2,
    away: 3,
    days: -14,
    hour: 14,
    competition: "Régional 1",
    score: [0, 0],
  },
  {
    home: 4,
    away: 5,
    days: -7,
    hour: 14,
    competition: "Régional 1",
    score: [1, 3],
  },
  {
    home: 1,
    away: 2,
    days: -7,
    hour: 18,
    competition: "Coupe de district",
    score: [4, 2],
  },
  // Match passé, score proposé en attente de validation
  {
    home: 3,
    away: 0,
    days: -1,
    hour: 14,
    competition: "Régional 1",
    proposed: true,
    refName: "game_proposed",
  },
  // Match passé, aucun score
  { home: 5, away: 4, days: -1, hour: 14, competition: "Régional 1" },
  // Matchs à venir
  { home: 0, away: 2, days: 6, hour: 14, competition: "Régional 1" },
  { home: 1, away: 3, days: 6, hour: 14, competition: "Régional 1" },
  { home: 4, away: 0, days: 13, hour: 14, competition: "Régional 1" },
  { home: 5, away: 1, days: 13, hour: 18, competition: "Coupe de district" },
  { home: 2, away: 4, days: 20, hour: 14, competition: "Régional 1" },
  { home: 3, away: 5, days: 20, hour: 14, competition: "Régional 1" },
];

class GameSeeder extends AbstractSeeder {
  constructor() {
    super({ table: "game", truncate: true, dependencies: [TeamSeeder] });
  }

  run() {
    for (const game of games) {
      this.insert({
        refName: game.refName,
        game_date: daysFromNow(game.days, game.hour),
        location: "Stade municipal",
        competition: game.competition,
        home_score: game.score?.[0] ?? null,
        away_score: game.score?.[1] ?? null,
        score_status: game.score
          ? "valide"
          : game.proposed
            ? "propose"
            : "non_inscrit",
        home_team_id: this.getRef(`team_${game.home}`).insertId,
        away_team_id: this.getRef(`team_${game.away}`).insertId,
      });
    }
  }
}

export default GameSeeder;
