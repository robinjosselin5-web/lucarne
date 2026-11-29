import path from "node:path";
import dotenv from "dotenv";

dotenv.config({ path: path.join(__dirname, "../../.env.test") });

// Garde-fou : les tests effacent la base, ils ne doivent JAMAIS viser une autre base que celle de test.
if (!process.env.DB_NAME?.endsWith("_test")) {
  throw new Error(
    `Les tests doivent utiliser une base *_test (DB_NAME=${process.env.DB_NAME})`,
  );
}
