export const PHONE_NUMBER = "+49 176 30335002";
export const WHATSAPP_NUMBER = "4917630335002";
export const EMAIL = "info@sicimogullari-kangal.de";
export const CONTACT_PREFERENCE = "Bevorzugt: Erstkontakt per E-Mail";

export const PHONE_AVAILABLE: boolean = PHONE_NUMBER.length > 0;
export const WHATSAPP_AVAILABLE: boolean = WHATSAPP_NUMBER.length > 0;
export const PHONE_DISPLAY = PHONE_AVAILABLE ? PHONE_NUMBER : "Auf Anfrage";
export const PHONE_HREF = PHONE_AVAILABLE
  ? `tel:${PHONE_NUMBER.replace(/\s+/g, "")}`
  : undefined;
export const WHATSAPP_HREF = WHATSAPP_AVAILABLE
  ? `https://wa.me/${WHATSAPP_NUMBER}`
  : undefined;

// Telefonische Sprechzeiten – auf der ganzen Seite konsistent.
export const OFFICE_HOURS: ReadonlyArray<{ day: string; time: string }> = [
  { day: "Mo – Fr", time: "18:00 – 20:00 Uhr" },
  { day: "Samstag", time: "10:00 – 14:00 Uhr" },
  { day: "Sonntag", time: "Keine telefonische Beratung" },
];

export const OFFICE_HOURS_SHORT = "Mo–Fr 18–20 Uhr · Sa 10–14 Uhr";
export const PHONE_HINT = "Bitte nur zu den Sprechzeiten anrufen";
export const PHONE_HINT_SHORT = "nur zu den Sprechzeiten";
