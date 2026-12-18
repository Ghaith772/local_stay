const images: Partial<Record<string, string | readonly string[]>> = {
  "mazzeh-balcony": "/images/home/sample-city-flat.webp",
  shahba: "/images/home/sample-family-home.webp",
  "latakia-corniche": "/images/home/sample-coastal-flat.webp",
  "malki-house": "/images/properties/family.webp",
  "shaalan-flat": "/images/properties/olive-flat.webp",
  "abu-rummaneh": "/images/properties/balcony.webp",
  "bab-touma": "/images/properties/stone-home.webp",
  "azizieh-house": "/images/properties/mashrabiya.webp",
  furqan: "/images/properties/olive-flat.webp",
  "waer-family": "/images/properties/family.webp",
  inshaat: "/images/properties/balcony.webp",
  "latakia-mashrou": "/images/properties/olive-flat.webp",
  "blue-coast": "/images/properties/coast.webp",
  "tartus-corniche": "/images/properties/coast.webp",
  "hama-hamidiyeh": "/images/properties/balcony.webp",
  "masyaf-house": "/images/properties/stone-home.webp",
  jaramana: "/images/properties/olive-flat.webp",
  qadsaya: "/images/properties/mashrabiya.webp",
};

export function apartmentGallery(id: string): readonly string[] {
  const entry = Object.hasOwn(images, id) ? images[id] : undefined;
  return typeof entry === "string" ? [entry] : [...new Set(entry)];
}

export function apartmentImage(id: string): string | undefined {
  return apartmentGallery(id)[0];
}
