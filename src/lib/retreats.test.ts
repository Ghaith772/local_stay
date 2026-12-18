import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { apartments } from "@/lib/apartments";
import {
  filterRetreats,
  parseRetreatSearch,
  retreatCatalogHref,
  retreatFilterOptions,
  retreatPropertyHref,
} from "@/lib/retreat-search";
import { isRetreatCategory, retreatAmenities, retreatById, retreatFeatures, retreatListings } from "@/lib/retreats";

const categories = ["chalets", "farms"] as const;
const ids = (list: readonly { id: string }[]) => list.map(({ id }) => id);

function searchRecord(params: URLSearchParams) {
  return Object.fromEntries([...new Set(params.keys())].map((key) => [key, params.getAll(key)]));
}

describe("retreat demo inventory", () => {
  it("adds twelve distinct IDs without displacing any apartment", () => {
    const records = [...retreatListings.chalets, ...retreatListings.farms];
    expect(apartments).toHaveLength(18);
    expect(new Set(ids([...apartments, ...records])).size).toBe(30);
    for (const record of records) expect(retreatById(record.id)).toBe(record);
    for (const apartment of apartments) expect(retreatById(apartment.id)).toBeUndefined();
    expect(retreatById("__proto__")).toBeUndefined();
    expect(isRetreatCategory("__proto__")).toBe(false);
  });

  it.each(categories)("includes six listings and dedicated local WebP assets for %s", (category) => {
    expect(retreatListings[category]).toHaveLength(6);
    const root = `/images/retreats/${category}`;
    const images = retreatListings[category].flatMap((listing) => listing.images);
    expect(new Set(images).size).toBe(12);

    for (const asset of [`${root}/hero.webp`, `${root}/editorial.webp`, ...images]) {
      expect(asset).toMatch(/\.webp$/);
      expect(existsSync(join(process.cwd(), "public", asset))).toBe(true);
    }

    for (const listing of retreatListings[category]) {
      expect(listing.category).toBe(category);
      expect(listing.images).toEqual([`${root}/${listing.id}.webp`, `${root}/${listing.id}-detail.webp`]);
      expect(listing.description).toBeTruthy();
      expect(listing.guests).toBeGreaterThan(0);
      expect(listing.pricePerNight).toBeGreaterThan(0);
      expect(listing.amenities).toEqual(expect.arrayContaining(listing.features.map((feature) => retreatAmenities[feature])));
    }
  });
});

describe.each(categories)("%s search", (category) => {
  const listings = retreatListings[category];

  it("applies every displayed governorate and location independently and in combination", () => {
    for (const { governorate, cities } of retreatFilterOptions(category).areas) {
      expect(ids(filterRetreats(category, parseRetreatSearch(category, { governorate }))))
        .toEqual(ids(listings.filter((item) => item.governorate === governorate)));

      for (const city of cities) {
        expect(ids(filterRetreats(category, parseRetreatSearch(category, { city }))))
          .toEqual(ids(listings.filter((item) => item.city === city)));
        expect(ids(filterRetreats(category, parseRetreatSearch(category, { governorate, city }))))
          .toEqual(ids(listings.filter((item) => item.governorate === governorate && item.city === city)));
      }
    }
  });

  it("matches the selected guest minimum and inclusive price bounds", () => {
    for (const guests of retreatFilterOptions(category).guests) {
      expect(ids(filterRetreats(category, parseRetreatSearch(category, { guests: String(guests) }))))
        .toEqual(ids(listings.filter((item) => item.guests >= guests)));
    }

    const price = String(listings[0].pricePerNight);
    expect(ids(filterRetreats(category, parseRetreatSearch(category, { priceMin: price, priceMax: price }))))
      .toEqual([listings[0].id]);
    expect(filterRetreats(category, parseRetreatSearch(category, { priceMax: "0" }))).toEqual([]);
    expect(filterRetreats(category, parseRetreatSearch(category, { guests: "100" }))).toEqual([]);
  });

  it("applies every amenity to a proper subset and requires all selected amenities", () => {
    const amenities = retreatFeatures[category];
    for (const amenity of amenities) {
      const expected = listings.filter((item) => item.features.includes(amenity));
      expect(expected.length).toBeGreaterThan(0);
      expect(expected.length).toBeLessThan(listings.length);
      expect(ids(filterRetreats(category, parseRetreatSearch(category, { amenity }))))
        .toEqual(ids(expected));
    }
    expect(filterRetreats(category, parseRetreatSearch(category, { amenity: [...amenities] })))
      .toEqual(listings.filter((item) => amenities.every((amenity) => item.features.includes(amenity))));
  });

  it("normalizes digits, validates mismatched locations and rejects foreign amenities", () => {
    const { governorate } = listings[0];
    const foreignCity = listings.find((item) => item.governorate !== governorate)!.city;
    const otherCategory = category === "farms" ? "chalets" : "farms";
    const supported = retreatFeatures[category][0];
    const { values, errors } = parseRetreatSearch(category, {
      governorate, city: foreignCity, guests: "۰۴", priceMin: "٠٨٠", priceMax: "١٥٠",
      amenity: [supported, supported, retreatFeatures[otherCategory][0]],
    });

    expect(values).toEqual({ governorate, city: "", guests: "4", priceMin: "80", priceMax: "150", amenities: [supported] });
    expect(Object.keys(errors).sort()).toEqual(["amenities", "city"]);
  });

  it("reports invalid numbers and ignores a reversed range without discarding other filters", () => {
    const invalid = parseRetreatSearch(category, { governorate: "?", guests: "1.5", priceMin: "-10" });
    expect(Object.keys(invalid.errors).sort()).toEqual(["governorate", "guests", "price"]);
    expect(filterRetreats(category, invalid)).toEqual(listings);

    const governorate = listings[0].governorate;
    const reversed = parseRetreatSearch(category, { governorate, priceMin: "200", priceMax: "100" });
    expect(reversed.errors.price).toBeTruthy();
    expect(filterRetreats(category, reversed)).toEqual(listings.filter((item) => item.governorate === governorate));
  });

  it("round-trips the catalog filters through a property URL and resets only within the category", () => {
    const listing = listings.find((item) => item.features.length >= 2)!;
    const search = parseRetreatSearch(category, {
      governorate: listing.governorate, city: listing.city, guests: String(listing.guests),
      priceMin: "20", priceMax: "200", amenity: [...listing.features],
    });
    const base = "https://local.test";
    const detail = new URL(retreatPropertyHref(listing.id, search.values), base);
    expect(detail.pathname).toBe(`/properties/${listing.id}`);
    const restored = parseRetreatSearch(category, searchRecord(detail.searchParams));
    expect(restored).toEqual(search);
    const back = new URL(retreatCatalogHref(category, restored.values), base);
    expect(back.searchParams.get("category")).toBe(category);
    expect(filterRetreats(category, parseRetreatSearch(category, searchRecord(back.searchParams)))).toEqual(filterRetreats(category, search));

    expect(retreatCatalogHref(category)).toBe(`/properties?category=${category}`);
    expect(filterRetreats(category, parseRetreatSearch(category, {}))).toEqual(listings);
  });
});
