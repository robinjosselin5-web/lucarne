const required = [
  "APP_PORT",
  "APP_SECRET",
  "DB_HOST",
  "DB_PORT",
  "DB_USER",
  "DB_PASSWORD",
  "DB_NAME",
] as const;

export function checkEnv(): void {
  const missing = required.filter((name) => !process.env[name]);

  if (missing.length > 0) {
    console.error(
      `Variables d'environnement manquantes : ${missing.join(", ")}`,
    );
    console.error("Copiez server/.env.sample en server/.env et remplissez-le.");
    process.exit(1);
  }
}
