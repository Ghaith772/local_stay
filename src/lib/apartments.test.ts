import { describe, expect, it } from "vitest";
import { apartmentGallery, apartmentImage } from "./apartment-images";
import { apartmentHref, apartments, apartmentsHref, parseApartmentSearch } from "./apartments";

describe("property navigation", () => {
  it("round-trips the supported filters without a return URL or legacy selection", () => {
    const raw = {
      governorate: "حمص",
      city: "الوعر",
      checkIn: "2026-12-20",
      checkOut: "2026-12-27",
      guests: "5",
      bedrooms: "3",
      priceMin: "40",
      priceMax: "90",
      rentType: "weekly",
    };
    const source = parseApartmentSearch({ ...raw, apartment: "inshaat", return: "//example.com" });
    const detail = new URL(apartmentHref("waer-family", source.values), "https://local.test");
    const detailSearch = parseApartmentSearch(Object.fromEntries(detail.searchParams));
    const results = new URL(apartmentsHref(detailSearch.values), "https://local.test");

    expect(detail.pathname).toBe("/properties/waer-family");
    expect(Object.fromEntries(detail.searchParams)).toEqual(raw);
    expect(results.pathname).toBe("/properties");
    expect(Object.fromEntries(results.searchParams)).toEqual({ category: "apartments", ...raw });
    expect(new URL(apartmentsHref(source.values, "inshaat"), "https://local.test").searchParams.get("apartment")).toBe("inshaat");
  });

  it("has a distinct gallery entry for each declared image and falls back for unknown entries", () => {
    for (const { id } of apartments) {
      const gallery = apartmentGallery(id);
      expect(gallery[0]).toBe(apartmentImage(id));
      expect(gallery.length).toBeGreaterThan(0);
      expect(new Set(gallery).size).toBe(gallery.length);
    }
    expect(apartmentGallery("constructor")).toEqual([]);
    expect(apartmentImage("missing-property")).toBeUndefined();
  });
});
