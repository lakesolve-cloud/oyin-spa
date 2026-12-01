// ============================================================
// Festive season settings
// ------------------------------------------------------------
// The Christmas theme (Santa hat on the logo, snow, fairy lights)
// and the Festive Indulgence packages show automatically until the
// end date below, then switch off on their own.
// To turn everything off early, set FESTIVE_ENABLED to false.
// ============================================================

export const FESTIVE_ENABLED = true;

// Dates are YYYY-MM-DD (inclusive)
export const FESTIVE_START = "2026-12-10";
export const FESTIVE_END = "2027-01-05";

export const FESTIVE_DATE_LABEL = "Dec 10th – Jan 5th";

const toKey = (date: Date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

export const isFestiveActive = (now: Date = new Date()) =>
  FESTIVE_ENABLED && toKey(now) <= FESTIVE_END;

/** Bookable dates for a festive package: today onward, within the promo window. */
export const festiveBookingDates = (count = 14, now: Date = new Date()) => {
  // Dates are anchored at midday so that converting them to a YYYY-MM-DD key
  // with toISOString() (UTC) gives the same calendar day in any time zone.
  const start = new Date(now);
  start.setHours(12, 0, 0, 0);
  const [sy, sm, sd] = FESTIVE_START.split("-").map(Number);
  const promoStart = new Date(sy, sm - 1, sd, 12);
  if (start < promoStart) start.setTime(promoStart.getTime());

  const dates: Date[] = [];
  const cursor = new Date(start);
  while (dates.length < count && toKey(cursor) <= FESTIVE_END) {
    dates.push(new Date(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }
  return dates;
};
