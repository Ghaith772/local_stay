import { retreatFeatures, retreatListings, type RetreatAmenity, type RetreatCategory } from "@/lib/retreats";

type RawSearch = Record<string, string | string[] | undefined>;

const fieldNames = ["governorate", "city", "guests", "priceMin", "priceMax"] as const;
type FieldName = (typeof fieldNames)[number];

export type RetreatFilters = Record<FieldName, string> & { amenities: RetreatAmenity[] };

export type RetreatSearch = {
  values: RetreatFilters;
  errors: Partial<Record<"governorate" | "city" | "guests" | "price" | "amenities", string>>;
};

const toValues = (value: RawSearch[string]) => (Array.isArray(value) ? value : value === undefined ? [] : [value]);

export function retreatFilterOptions(category: RetreatCategory) {
  const listings = retreatListings[category];
  const areas = new Map<string, Set<string>>();

  for (const { governorate, city } of listings) {
    const cities = areas.get(governorate) ?? new Set<string>();
    cities.add(city);
    areas.set(governorate, cities);
  }

  return {
    areas: [...areas].map(([governorate, cities]) => ({ governorate, cities: [...cities] })),
    guests: [...new Set(listings.map((item) => item.guests))].sort((a, b) => a - b),
  };
}

function parseInteger(value: string, minimum: number): string | null {
  if (!value) return "";
  const digits = value.replace(/[٠-٩۰-۹]/g, (digit) => String(digit.charCodeAt(0) & 15));
  if (!/^\d+$/.test(digits)) return null;
  const number = Number(digits);
  return Number.isSafeInteger(number) && number >= minimum ? String(number) : null;
}

export function parseRetreatSearch(category: RetreatCategory, raw: RawSearch): RetreatSearch {
  const first = (field: FieldName) => toValues(raw[field])[0]?.trim() ?? "";
  const { areas } = retreatFilterOptions(category);
  const errors: RetreatSearch["errors"] = {};

  const requestedGovernorate = first("governorate");
  const area = areas.find(({ governorate }) => governorate === requestedGovernorate);
  if (requestedGovernorate && !area) errors.governorate = "اختر محافظة من قائمة هذا القسم.";

  const requestedCity = first("city");
  const availableCities = area?.cities ?? areas.flatMap(({ cities }) => cities);
  const city = availableCities.includes(requestedCity) ? requestedCity : "";
  if (requestedCity && !city) errors.city = "اختر منطقة ضمن المحافظة المحددة أو ابحث في كل المحافظات.";

  const guests = parseInteger(first("guests"), 1);
  if (guests === null) errors.guests = "أدخل عدداً صحيحاً من الضيوف.";

  const priceMin = parseInteger(first("priceMin"), 0);
  const priceMax = parseInteger(first("priceMax"), 0);
  if (priceMin && priceMax && Number(priceMin) > Number(priceMax)) {
    errors.price = "الحد الأدنى للسعر يجب أن يكون أقل من الحد الأعلى أو مساوياً له.";
  } else if (priceMin === null || priceMax === null) {
    errors.price = "أدخل السعر بالدولار كعدد صحيح يبدأ من الصفر.";
  }

  const requestedAmenities = toValues(raw.amenity).map((value) => value.trim()).filter(Boolean);
  const supported: readonly RetreatAmenity[] = retreatFeatures[category];
  const amenities = supported.filter((feature) => requestedAmenities.includes(feature));
  if (requestedAmenities.some((feature) => !amenities.some((amenity) => amenity === feature))) {
    errors.amenities = "اختر المرافق المتاحة ضمن هذا القسم.";
  }

  return {
    values: {
      governorate: area?.governorate ?? "",
      city,
      guests: guests ?? "",
      priceMin: priceMin ?? "",
      priceMax: priceMax ?? "",
      amenities,
    },
    errors,
  };
}

export function filterRetreats(category: RetreatCategory, { values }: RetreatSearch) {
  const min = values.priceMin === "" ? 0 : Number(values.priceMin);
  const max = values.priceMax === "" ? Infinity : Number(values.priceMax);
  const validRange = min <= max;

  return retreatListings[category].filter((listing) =>
    (!values.governorate || listing.governorate === values.governorate)
    && (!values.city || listing.city === values.city)
    && listing.guests >= Number(values.guests)
    && (!validRange || (listing.pricePerNight >= min && listing.pricePerNight <= max))
    && values.amenities.every((amenity) => listing.features.includes(amenity))
  );
}

function filterParams(values?: RetreatFilters) {
  const params = new URLSearchParams();
  if (!values) return params;

  for (const field of fieldNames) {
    if (values[field]) params.set(field, values[field]);
  }
  for (const amenity of values.amenities) params.append("amenity", amenity);
  return params;
}

export function retreatCatalogHref(category: RetreatCategory, values?: RetreatFilters) {
  const params = new URLSearchParams({ category });
  for (const [field, value] of filterParams(values)) params.append(field, value);
  return `/properties?${params}`;
}

export function retreatPropertyHref(id: string, values?: RetreatFilters) {
  const query = filterParams(values).toString();
  return `/properties/${encodeURIComponent(id)}${query ? `?${query}` : ""}`;
}
