import { describe, expect, it } from "vitest";
import en from "./en.json";
import fr from "./fr.json";

// Transforme { common: { nav: { games: "…" } } } en ["common.nav.games", …]
function flattenKeys(object: object, prefix = ""): string[] {
  return Object.entries(object).flatMap(([key, value]) =>
    typeof value === "object" && value !== null
      ? flattenKeys(value, `${prefix}${key}.`)
      : [`${prefix}${key}`],
  );
}

describe("traductions", () => {
  it("fr.json et en.json ont exactement les mêmes clés", () => {
    expect(flattenKeys(en).sort()).toEqual(flattenKeys(fr).sort());
  });

  it("n'a aucune traduction vide", () => {
    for (const file of [fr, en]) {
      const values = JSON.stringify(file);
      expect(values).not.toContain('""');
    }
  });
});
