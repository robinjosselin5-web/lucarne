import type { RequestHandler } from "express";
import database from "../../../database/client";
import { HttpError } from "../../utils/HttpError";

// GET /api/health : le serveur répond et la base est joignable.
const check: RequestHandler = async (_req, res, next) => {
  try {
    await database.query("SELECT 1");

    res.json({ status: "ok", database: "up" });
  } catch {
    next(new HttpError(503, "DATABASE_UNAVAILABLE"));
  }
};

export default { check };
