import { describe, expect, it, jest } from "@jest/globals";
import supertest from "supertest";
import database from "../database/client";
import app from "../src/app";

describe("GET /api/health", () => {
  it("répond 200 quand la base est joignable", async () => {
    const response = await supertest(app).get("/api/health");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: "ok", database: "up" });
  });

  it("répond 503 quand la base est indisponible", async () => {
    jest
      .spyOn(database, "query")
      .mockRejectedValueOnce(new Error("connect ECONNREFUSED"));

    const response = await supertest(app).get("/api/health");

    expect(response.status).toBe(503);
    expect(response.body).toEqual({ error: "DATABASE_UNAVAILABLE" });
  });
});
