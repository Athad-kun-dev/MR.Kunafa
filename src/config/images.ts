// ---------------------------------------------------------------------------
// REAL MR.KUNAFA PHOTO MANIFEST
// ---------------------------------------------------------------------------
// Drop the business's real photos into `public/photos/` using these exact
// file names. Each slot below is rendered site-wide automatically as soon as
// the file exists — no code changes needed. Until a file is present, the site
// shows a designed typographic placeholder for that slot.
//
// Desired photos (from the Google Maps listing / Instagram @mrkunafadubai):
//  1. hero-kunafa.jpg        — a tall, striking shot of the signature kunafa
//  2. hero-baklava.jpg       — a supporting shot of baklava trays
//  3. dessert-pistachio-turkish-kunafa.jpg
//  4. dessert-nutella-kunafa.jpg
//  5. dessert-cheese-kunafa.jpg
//  6. dessert-mixed-turkish-baklava.jpg
//  7. dessert-pistachio-baklava.jpg
//  8. dessert-cream-warbat.jpg
//  9. experience-counter.jpg — the shop counter / interior with desserts
// 10. gallery-01.jpg … gallery-08.jpg — kunafa, pistachio, baklava, sweets, drinks
// ---------------------------------------------------------------------------

const photo = (name: string) => `/photos/${name}`;

export const photoSlots = {
  heroKunafa: photo('hero-kunafa.jpg'),
  heroBaklava: photo('hero-baklava.jpg'),
  dessertPistachioTurkishKunafa: photo('dessert-pistachio-turkish-kunafa.jpg'),
  dessertNutellaKunafa: photo('dessert-nutella-kunafa.jpg'),
  dessertCheeseKunafa: photo('dessert-cheese-kunafa.jpg'),
  dessertMixedTurkishBaklava: photo('dessert-mixed-turkish-baklava.jpg'),
  dessertPistachioBaklava: photo('dessert-pistachio-baklava.jpg'),
  dessertCreamWarbat: photo('dessert-cream-warbat.jpg'),
  experienceCounter: photo('experience-counter.jpg'),
  gallery01: photo('gallery-01.jpg'),
  gallery02: photo('gallery-02.jpg'),
  gallery03: photo('gallery-03.jpg'),
  gallery04: photo('gallery-04.jpg'),
  gallery05: photo('gallery-05.jpg'),
  gallery06: photo('gallery-06.jpg'),
  gallery07: photo('gallery-07.jpg'),
  gallery08: photo('gallery-08.jpg'),
} as const;

export type PhotoSlotKey = keyof typeof photoSlots;
