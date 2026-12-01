import { describe, it, expect } from "vitest";
import { festiveBookingDates, FESTIVE_START, FESTIVE_END } from "./festive";

// The booking page labels each date with toISOString().split("T")[0].
const key = (d: Date) => d.toISOString().split("T")[0];
const localDay = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

describe("festiveBookingDates", () => {
  it("starts on the festive start date when viewed before the promo", () => {
    const dates = festiveBookingDates(14, new Date(2026, 11, 1, 0, 30));
    expect(key(dates[0])).toBe(FESTIVE_START);
    expect(dates).toHaveLength(14);
  });

  it("labels every date with the same calendar day the visitor sees", () => {
    for (const d of festiveBookingDates(30, new Date(2026, 11, 1))) {
      expect(key(d)).toBe(localDay(d));
    }
  });

  it("never goes past the festive end date", () => {
    const dates = festiveBookingDates(14, new Date(2027, 0, 1, 23, 45));
    expect(dates.map(key)).toEqual(["2027-01-01", "2027-01-02", "2027-01-03", "2027-01-04", FESTIVE_END]);
  });
});
