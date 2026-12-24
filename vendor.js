// ── EDIT THIS ONE FILE for each vendor ──────────────────────────────────────
// Everything on the page (name, phone, services, prices, hours) comes from
// this object. Replace every sample value below with the real vendor's
// details before sending the page to anyone. No other file needs editing.
window.VENDOR = {
  // Shown in the hero. The demo values are fictional samples.
  businessName: "BrightFix Repairs",
  tagline: "Phone and laptop repairs in Ile-Ife — honest prices first, no stories.",
  isSample: true, // set to false for a real client page (removes the "Sample demo" badge)

  // Phone numbers in international format, digits only (234… for Nigeria).
  whatsappNumber: "2348000000000", // SAMPLE number — replace with the vendor's WhatsApp
  callNumber: "2348000000000",     // SAMPLE number — replace with the vendor's line

  address: "Main Market Road, Ile-Ife, Osun State",
  mapsQuery: "Main Market Road, Ile-Ife, Osun State",
  timezone: "Africa/Lagos",

  // Hours: 7 = Sunday … 0 also Sunday in JS getDay(). Use 24h "HH:MM".
  // Set `closed: true` for a day off. The page shows an open/closed badge.
  hours: [
    { day: "Sunday",    open: "12:00", close: "18:00" },
    { day: "Monday",    open: "08:00", close: "19:00" },
    { day: "Tuesday",   open: "08:00", close: "19:00" },
    { day: "Wednesday", open: "08:00", close: "19:00" },
    { day: "Thursday",  open: "08:00", close: "19:00" },
    { day: "Friday",    open: "08:00", close: "19:00" },
    { day: "Saturday",  open: "09:00", close: "18:00" },
  ],

  // Services with starting prices in naira. "priceNote" is shown next to the price,
  // e.g. "from" means the real price depends on the phone model.
  services: [
    { id: "screen",   name: "Screen replacement",        price: 18000, priceNote: "from", detail: "Cracked screen, touch not working. Price depends on model." },
    { id: "battery",  name: "Battery replacement",       price: 8000,  priceNote: "from", detail: "Swollen or fast-draining battery changed same visit." },
    { id: "port",     name: "Charging port repair",      price: 6000,  priceNote: "from", detail: "Phone only charges at one angle, or not at all." },
    { id: "software", name: "Software / flashing help",  price: 5000,  priceNote: "fixed", detail: "Stuck on logo, apps crashing, phone slow after update." },
    { id: "visit",    name: "Home or office visit",      price: 3000,  priceNote: "fixed", detail: "We come to you within town for bigger repairs." },
  ],

  // Urgency choices. multiplier is applied to the services subtotal.
  urgencyOptions: [
    { id: "standard", label: "Standard — in 2–3 days", multiplier: 1,    note: "No extra charge" },
    { id: "priority", label: "Priority — tomorrow",    multiplier: 1.25, note: "+25%" },
    { id: "urgent",   label: "Emergency — today",      multiplier: 1.5,  note: "+50%" },
  ],

  // Location zones that add a transport fee.
  zones: [
    { id: "town",    label: "Inside Ile-Ife town",        fee: 0 },
    { id: "nearby",  label: "Nearby town (same day trip)", fee: 2000 },
    { id: "far",     label: "Farther than nearby town",    fee: 5000 },
  ],

  // Optional. Leave accountNumber empty to hide the payment section entirely.
  // Never put a real account number in a public demo repo — add it only on the
  // client's own copy.
  payment: {
    bankName: "",
    accountNumber: "",
    accountName: "",
    note: "Pay after the job is done and checked. Transfer or cash accepted."
  }
};
