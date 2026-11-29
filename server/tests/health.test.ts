import { describe, expect, it } from "@jest/globals";
import supertest from "supertest";
import app from "../src/app";

describe("GET /api/health", () => {
  it("répond 200 quand la base est joignable", async () => {
    const response = await supertest(app).get("/api/health");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: "ok", database: "up" });
  });
});
