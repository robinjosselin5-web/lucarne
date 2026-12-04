import { afterEach, describe, expect, it, jest } from "@jest/globals";
import type { Express } from "express";

// Importe une version neuve de app.ts, qui relit process.env.
// Aucune requête ici : le pool MySQL rechargé avec app.ts reste vide,
// donc il n'y a pas de connexion à fermer en fin de test.
const loadApp = (): Express => {
  let app!: Express;
  jest.isolateModules(() => {
    app = require("../src/app").default;
  });
  return app;
};

describe("trust proxy", () => {
  afterEach(() => {
    // biome-ignore lint/performance/noDelete: process.env convertit undefined en "undefined" ; seul delete retire la variable
    delete process.env.TRUST_PROXY;
  });

  it("is disabled by default", () => {
    const app = loadApp();

    expect(app.get("trust proxy")).toBe(false);
  });

  it("trusts one proxy hop when TRUST_PROXY is set", () => {
    process.env.TRUST_PROXY = "1";
    const app = loadApp();

    expect(app.get("trust proxy")).toBe(1);
  });
});
