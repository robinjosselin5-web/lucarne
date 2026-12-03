import fs from "node:fs";
import path from "node:path";
import cookieParser from "cookie-parser";
import cors from "cors";
import express, { type ErrorRequestHandler } from "express";
import helmet from "helmet";
import router from "./router";
import { HttpError } from "./utils/HttpError";

const app = express();
/* 0. Derrière un reverse proxy (Traefik en production) : faire confiance
      à ses en-têtes X-Forwarded-* pour req.ip et req.secure.
      Jamais sans proxy : un visiteur pourrait falsifier ces en-têtes. */
if (process.env.TRUST_PROXY) {
  app.set("trust proxy", Number(process.env.TRUST_PROXY));
}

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

// Traduit une erreur connue en HttpError ; null si l'erreur est inattendue (un bug).
const toHttpError = (err: unknown): HttpError | null => {
  if (err instanceof HttpError) {
    return err;
  }

  // Erreurs levées par express.json() (bibliothèque body-parser)
  const type = (err as { type?: string }).type;

  if (type === "entity.parse.failed") {
    return new HttpError(400, "INVALID_JSON");
  }
  if (type === "entity.too.large") {
    return new HttpError(413, "PAYLOAD_TOO_LARGE");
  }

  return null;
};

const errorHandler: ErrorRequestHandler = (err, req, res, _next) => {
  const httpError = toHttpError(err);

  // Erreur prévue : on renvoie son code, sans rien journaliser
  if (httpError) {
    res.status(httpError.status).json({ error: httpError.message });
    return;
  }

  // Erreur imprévue : c'est un bug, on le journalise
  console.error(`${req.method} ${req.originalUrl}`, err);

  res.status(500).json({
    error: "INTERNAL_ERROR",
    ...(process.env.NODE_ENV !== "production" ? { stack: err.stack } : {}),
  });
};

app.use(errorHandler);

export default app;
