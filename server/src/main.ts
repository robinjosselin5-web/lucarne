// Charge les variables d'environnement depuis le fichier .env
import "dotenv/config";
import { checkEnv } from "./config/checkEnv";

// Vérifie les variables d'environnement
checkEnv();

// Vérifie la connexion à la base de données
// Note : cette étape est facultative et peut être supprimée si la connexion
// à la base de données n'est pas requise au démarrage de l'application
import "../database/checkConnection";

// Importe l'application Express depuis ./app
import app from "./app";

// Récupère le port depuis les variables d'environnement
const port = process.env.APP_PORT;

// Démarre le serveur et écoute sur le port spécifié
app
  .listen(port, () => {
    console.info(`Server is listening on port ${port}`);
  })
  .on("error", (err: Error) => {
    console.error("Error:", err.message);
  });
