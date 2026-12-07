/** Central place for store details. Edit here, not across components. */

const rawNumber = (process.env.NEXT_PUBLIC_CLIENT_MOBILE_NO ?? "918220942384").replace(/\D/g, "");

/** WhatsApp wants country code + number, digits only. 10-digit numbers are treated as Indian. */
export const WHATSAPP_NUMBER = rawNumber.length === 10 ? `91${rawNumber}` : rawNumber;

/** Pretty version for display, e.g. +91 82209 42384 */
export const WHATSAPP_DISPLAY =
  WHATSAPP_NUMBER.startsWith("91") && WHATSAPP_NUMBER.length === 12
    ? `+91 ${WHATSAPP_NUMBER.slice(2, 7)} ${WHATSAPP_NUMBER.slice(7)}`
    : `+${WHATSAPP_NUMBER}`;

export const STORE = {
  name: "Sri Gowri",
  tagline: "CK Royal Enterprise",
  established: "1982",
  address: "Raja Street, Coimbatore & Kanchipuram",
  freeShippingAbove: 15000,
  shippingCharge: 450,
};
