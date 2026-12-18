import { describe, expect, it } from "vitest";
import { addDays } from "../src/dates.js";

const iso = (d: Date): string => d.toISOString().slice(0, 10);

describe("addDays at the end of months", () => {
  it("returns the same day for zero on the 31st of a 31-day month", () => {
    expect(iso(addDays(new Date("2024-01-31T00:00:00Z"), 0))).toBe("2024-01-31");
  });

  it("returns the same day for zero on the 31st of March", () => {
    expect(iso(addDays(new Date("2024-03-31T00:00:00Z"), 0))).toBe("2024-03-31");
  });
});
