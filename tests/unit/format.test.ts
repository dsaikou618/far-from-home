import { describe, it, expect } from "vitest";
import { formatDate } from "../../src/lib/format";

describe("formatDate", () => {
  it("writes day, full month and year in British order", () => {
    expect(formatDate(new Date(2026, 6, 15))).toBe("15 July 2026");
  });

  it("drops the leading zero on single-digit days", () => {
    expect(formatDate(new Date(2026, 0, 3))).toBe("3 January 2026");
  });
});
