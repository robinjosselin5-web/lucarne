import fs from "node:fs";
import path from "node:path";
import cookieParser from "cookie-parser";
import cors from "cors";
import express, { type ErrorRequestHandler } from "express";
import helmet from "helmet";
import router from "./router";
import { HttpError } from "./utils/HttpError";

const app = express();

/* 1. En-têtes de sécurité */
app.use(helmet());

/* 2. CORS : en développement seulement (client sur :3000, API sur :3310).
      En production, client et API partagent la même origine : pas de CORS. */
if (process.env.CLIENT_URL) {
  app.use(
    cors({
      origin: process.env.CLIENT_URL,
      credentials: true,
    }),
  );
}

/* 3. Lecture du corps JSON et des cookies */
app.use(express.json({ limit: "100kb" }));
app.use(cookieParser());

/* 4. Routes de l'API, toutes préfixées par /api */
app.use("/api", router);

/* 5. Route d'API inconnue : 404 en JSON (et non la page React) */
app.use("/api", (_req, res) => {
  res.status(404).json({ error: "NOT_FOUND" });
});

/* 6. Fichiers du client compilé (production) + routage côté client */
const clientBuildPath = path.join(__dirname, "../../client/dist");

if (fs.existsSync(clientBuildPath)) {
  app.use(express.static(clientBuildPath));

  app.get("*", (_req, res) => {
    res.sendFile("index.html", { root: clientBuildPath });
  });
}

/* 7. Gestionnaire d'erreurs : TOUJOURS en dernier */
const errorHandler: ErrorRequestHandler = (err, req, res, _next) => {
  const status = err instanceof HttpError ? err.status : 500;

  if (status === 500) {
    console.error(`${req.method} ${req.originalUrl}`, err);
  }

  res.status(status).json({
    error: status === 500 ? "INTERNAL_ERROR" : err.message,
    ...(process.env.NODE_ENV !== "production" && status === 500
      ? { stack: err.stack }
      : {}),
  });
};

app.use(errorHandler);

export default app;
