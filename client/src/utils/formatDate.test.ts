import { describe, expect, it } from "vitest";
import { formatGameDate, formatGameTime } from "./formatDate";

// 6 décembre 2026, 14:00 UTC = 15:00 à Paris (heure d'hiver)
const kickoff = new Date("2026-12-06T14:00:00Z");
const kickoffHalf = new Date("2026-12-06T14:30:00Z");
const morning = new Date("2026-12-06T08:00:00Z");

describe("formatGameTime", () => {
  it("écrit l'heure à la française", () => {
    expect(formatGameTime(kickoff, "fr")).toBe("15 h");
    expect(formatGameTime(kickoffHalf, "fr")).toBe("15 h 30");
    expect(formatGameTime(morning, "fr")).toBe("9 h");
  });

  it("écrit l'heure à l'anglaise", () => {
    expect(formatGameTime(kickoff, "en")).toBe("15:00");
  });
});

describe("formatGameDate", () => {
  it("écrit la date dans la langue demandée", () => {
    expect(formatGameDate(kickoff, "fr")).toBe("dimanche 6 décembre");
    expect(formatGameDate(kickoff, "en")).toBe("Sunday 6 December");
  });
});
