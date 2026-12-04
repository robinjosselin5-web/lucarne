import "dotenv/config";
import { resetDatabase } from "../database/resetDatabase";

resetDatabase()
  .then(() => console.info(`${process.env.DB_NAME} recréée 🔄`))
  .catch((err: Error) => {
    console.error("Échec du reset :", err.message);
    process.exit(1);
  });
