import { describe, expect, it } from "vitest";
import { type PageKey, languages, pathTo, paths } from "./paths";

const pageKeys = Object.keys(paths) as PageKey[];

describe("paths", () => {
  it("donne un chemin non vide à chaque page, dans chaque langue", () => {
    for (const page of pageKeys) {
      for (const lang of languages) {
        expect(paths[page][lang]).not.toBe("");
      }
    }
  });

  it("n'a pas deux pages avec le même chemin dans une langue", () => {
    for (const lang of languages) {
      const all = pageKeys.map((page) => paths[page][lang]);
      expect(new Set(all).size).toBe(all.length);
    }
  });

  it("n'utilise ni accent, ni majuscule, ni espace dans les chemins", () => {
    for (const page of pageKeys) {
      for (const lang of languages) {
        expect(paths[page][lang]).toMatch(/^[a-z0-9\-/:]+$/);
      }
    }
  });
});

describe("pathTo", () => {
  it("préfixe le chemin par la langue", () => {
    expect(pathTo("games", "fr")).toBe("/fr/matchs");
    expect(pathTo("games", "en")).toBe("/en/games");
  });

  it("remplace les paramètres", () => {
    expect(pathTo("gameDetail", "en", { id: 42 })).toBe("/en/games/42");
  });

  it("lève une erreur si un paramètre manque", () => {
    expect(() => pathTo("gameDetail", "fr")).toThrow(/id/);
  });

  it("donne /en/legal-notice pour les mentions légales en anglais", () => {
    expect(pathTo("legalNotice", "en")).toBe("/en/legal-notice");
  });

  it("donne /fr/admin/matchs pour admin fr", () => {
    expect(pathTo("adminGames", "fr")).toBe("/fr/admin/matchs");
  });

  it("donne /en/admin/requests pour admin request en", () => {
    expect(pathTo("adminRequests", "en")).toBe("/en/admin/requests");
  });
});
