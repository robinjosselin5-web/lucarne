import { beforeEach, describe, expect, it } from "@jest/globals";
import database from "../database/client";
import type { Result, Rows } from "../database/client";

/* Fonctions d'aide : insèrent une ligne minimale et renvoient son id */

const insertTeam = async (name: string) => {
  const [result] = await database.query<Result>(
    "INSERT INTO team (name) VALUES (?)",
    [name],
  );
  return result.insertId;
};

const insertUser = async (email: string, role = "user") => {
  const [result] = await database.query<Result>(
    "INSERT INTO `user` (pseudo, email, password, role, terms_accepted_at) VALUES (?, ?, ?, ?, NOW())",
    ["pseudo", email, "hash", role],
  );
  return result.insertId;
};

const insertGame = async (homeTeamId: number, awayTeamId: number) => {
  const [result] = await database.query<Result>(
    "INSERT INTO game (game_date, competition, home_team_id, away_team_id) VALUES (NOW(), ?, ?, ?)",
    ["Régional 1", homeTeamId, awayTeamId],
  );
  return result.insertId;
};

const insertProposal = async (gameId: number, userId: number) => {
  const [result] = await database.query<Result>(
    "INSERT INTO score_proposal (home_score, away_score, game_id, user_id) VALUES (1, 0, ?, ?)",
    [gameId, userId],
  );
  return result.insertId;
};

/* Chaque test part de tables vides */
beforeEach(async () => {
  await database.query("DELETE FROM score_proposal");
  await database.query("DELETE FROM contributor_request");
  await database.query("DELETE FROM game");
  await database.query("DELETE FROM team");
  await database.query("DELETE FROM `user`");
});

describe("Schéma de la base", () => {
  it("refuse un match où une équipe joue contre elle-même", async () => {
    const teamId = await insertTeam("FC Rivebelle");

    await expect(insertGame(teamId, teamId)).rejects.toMatchObject({
      code: "ER_CHECK_CONSTRAINT_VIOLATED",
    });
  });

  it("refuse un match avec une équipe inexistante", async () => {
    const teamId = await insertTeam("FC Rivebelle");

    await expect(insertGame(teamId, 999_999)).rejects.toMatchObject({
      code: "ER_NO_REFERENCED_ROW_2",
    });
  });

  it("refuse deux comptes avec le même e-mail", async () => {
    await insertUser("membre@lucarne.test");

    await expect(insertUser("membre@lucarne.test")).rejects.toMatchObject({
      code: "ER_DUP_ENTRY",
    });
  });

  it("refuse un rôle qui n'existe pas", async () => {
    await expect(
      insertUser("pirate@lucarne.test", "superadmin"),
    ).rejects.toThrow(/role/);
  });

  it("supprime les propositions d'un match supprimé (CASCADE)", async () => {
    const gameId = await insertGame(
      await insertTeam("FC Rivebelle"),
      await insertTeam("US Montclair"),
    );
    await insertProposal(gameId, await insertUser("contrib@lucarne.test"));

    await database.query("DELETE FROM game WHERE id = ?", [gameId]);

    const [rows] = await database.query<Rows>(
      "SELECT id FROM score_proposal WHERE game_id = ?",
      [gameId],
    );
    expect(rows).toHaveLength(0);
  });

  it("garde les propositions d'un compte supprimé, sans auteur (SET NULL)", async () => {
    const gameId = await insertGame(
      await insertTeam("FC Rivebelle"),
      await insertTeam("US Montclair"),
    );
    const userId = await insertUser("contrib@lucarne.test");
    const proposalId = await insertProposal(gameId, userId);

    await database.query("DELETE FROM `user` WHERE id = ?", [userId]);

    const [rows] = await database.query<Rows>(
      "SELECT user_id FROM score_proposal WHERE id = ?",
      [proposalId],
    );
    expect(rows).toEqual([{ user_id: null }]);
  });
});
