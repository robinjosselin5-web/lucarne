import { describe, expect, it } from "@jest/globals";
import supertest from "supertest";
import app from "../src/app";

describe("Application", () => {
  it("répond 404 en JSON pour une route d'API inconnue", async () => {
    const response = await supertest(app).get("/api/route-inconnue");

    expect(response.status).toBe(404);
    expect(response.headers["content-type"]).toMatch(/json/);
    expect(response.body).toEqual({ error: "NOT_FOUND" });
  });

  it("ajoute les en-têtes de sécurité de helmet", async () => {
    const response = await supertest(app).get("/api/health");

    expect(response.headers["x-content-type-options"]).toBe("nosniff");
    expect(response.headers["content-security-policy"]).toBeDefined();
    expect(response.headers["x-powered-by"]).toBeUndefined();
  });

  it("répond 400 quand le JSON envoyé est mal formé", async () => {
    const response = await supertest(app)
      .post("/api/health")
      .set("Content-Type", "application/json")
      .send('{"pseudo": ');

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: "INVALID_JSON" });
  });

  it("répond 413 quand le corps dépasse 100 ko", async () => {
    const response = await supertest(app)
      .post("/api/health")
      .send({ data: "x".repeat(110_000) });

    expect(response.status).toBe(413);
    expect(response.body).toEqual({ error: "PAYLOAD_TOO_LARGE" });
  });
});
