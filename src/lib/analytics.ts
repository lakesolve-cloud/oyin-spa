// Google Ads "Book appointment" conversion actions.
// Fired only when a visitor presses "Confirm & Pay Deposit via WhatsApp".
const BOOKING_CONVERSIONS = [
  "AW-17007593362/gMTKCKLe088aEJKP7a0_",
  "AW-18464377819/liByCLGL3v8cENuXwORE",
];

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** Report a confirmed booking to Google Ads. `value` is the booking total in naira. */
export const trackBookingConversion = (value?: number) => {
  if (typeof window.gtag !== "function") return;
  for (const sendTo of BOOKING_CONVERSIONS) {
    window.gtag("event", "conversion", {
      send_to: sendTo,
      ...(value ? { value, currency: "NGN" } : {}),
    });
  }
};
