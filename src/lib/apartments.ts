export const apartmentCategory = "apartments";

export const rentTypes = ["daily", "weekly", "monthly", "yearly"] as const;
export type RentType = (typeof rentTypes)[number];

export const rentTypeLabels: Record<RentType, string> = {
  daily: "يومي",
  weekly: "أسبوعي",
  monthly: "شهري",
  yearly: "سنوي",
};

export const locations = [
  { governorate: "دمشق", cities: ["المزة", "المالكي", "الشعلان", "باب توما", "أبو رمانة"] },
  { governorate: "ريف دمشق", cities: ["جرمانا", "قدسيا"] },
  { governorate: "حلب", cities: ["الشهباء", "العزيزية", "الفرقان"] },
  { governorate: "حمص", cities: ["الوعر", "الإنشاءات"] },
  { governorate: "حماة", cities: ["الحميدية", "مصياف"] },
  { governorate: "اللاذقية", cities: ["كورنيش اللاذقية", "المشروع", "الشاطئ الأزرق"] },
  { governorate: "طرطوس", cities: ["كورنيش طرطوس"] },
] as const;

export type PropertyStay = {
  id: string;
  title: string;
  description: string;
  governorate: string;
  city: string;
  neighborhood: string;
  /** سعر ليلي توضيحي بالدولار الأمريكي، وليس سعراً منشوراً. */
  pricePerNight: number;
  guests: number;
  bedrooms: number;
  bathrooms: number;
  amenities: string[];
  rentTypes: RentType[];
};

export type Apartment = PropertyStay & {
  featured: boolean;
  /** مجموعة نماذج للإقامة القصيرة، وليست توافراً حقيقياً. */
  sampleShortStay: boolean;
  family: boolean;
  majorCity: boolean;
  listedAt: string;
};

/**
 * نماذج عربية لصفحة الشقق. ليست إعلانات حقيقية ولا تعني التوفر أو التوثيق.
 */
export const apartments: Apartment[] = [
  {
    id: "mazzeh-balcony",
    title: "شقة مطلة في المزة",
    description: "نموذج لشقة من غرفتي نوم في حي سكني بدمشق، مناسب لتصور إقامة قصيرة لعائلة صغيرة.",
    governorate: "دمشق",
    city: "المزة",
    neighborhood: "المزة فيلات غربية",
    pricePerNight: 78,
    guests: 4,
    bedrooms: 2,
    bathrooms: 1,
    amenities: ["مطبخ مجهز", "إنترنت", "مصعد", "تدفئة"],
    rentTypes: ["daily", "weekly"],
    featured: true,
    sampleShortStay: true,
    family: false,
    majorCity: true,
    listedAt: "2026-11-02",
  },
  {
    id: "malki-house",
    title: "منزل عائلي في المالكي",
    description: "نموذج لمنزل واسع من أربع غرف نوم في المالكي، يوضّح كيف تبدو إقامة عائلية أطول داخل دمشق.",
    governorate: "دمشق",
    city: "المالكي",
    neighborhood: "المالكي",
    pricePerNight: 120,
    guests: 8,
    bedrooms: 4,
    bathrooms: 2,
    amenities: ["مطبخ واسع", "موقف سيارة", "تكييف", "غسالة"],
    rentTypes: ["weekly", "monthly"],
    featured: true,
    sampleShortStay: false,
    family: true,
    majorCity: true,
    listedAt: "2026-09-18",
  },
  {
    id: "shaalan-flat",
    title: "شقة حديثة في الشعلان",
    description: "نموذج لشقة من غرفة واحدة قرب الشعلان، بمطبخ صغير ومساحة تناسب ضيوفاً قليلين.",
    governorate: "دمشق",
    city: "الشعلان",
    neighborhood: "الشعلان",
    pricePerNight: 92,
    guests: 3,
    bedrooms: 1,
    bathrooms: 1,
    amenities: ["إنترنت", "مطبخ صغير", "تكييف"],
    rentTypes: ["daily"],
    featured: false,
    sampleShortStay: true,
    family: false,
    majorCity: true,
    listedAt: "2026-11-28",
  },
  {
    id: "abu-rummaneh",
    title: "شقة هادئة في أبو رمانة",
    description: "نموذج لشقة من غرفتين في أبو رمانة، مع موقف ومصعد، لإقامة يومية أو شهرية.",
    governorate: "دمشق",
    city: "أبو رمانة",
    neighborhood: "أبو رمانة",
    pricePerNight: 140,
    guests: 5,
    bedrooms: 2,
    bathrooms: 2,
    amenities: ["موقف سيارة", "تدفئة", "إنترنت", "مصعد"],
    rentTypes: ["daily", "weekly", "monthly"],
    featured: true,
    sampleShortStay: false,
    family: true,
    majorCity: true,
    listedAt: "2026-08-04",
  },
  {
    id: "bab-touma",
    title: "شقة في باب توما",
    description: "نموذج لشقة صغيرة في باب توما بدمشق القديمة، لغرفة نوم واحدة وضيفين.",
    governorate: "دمشق",
    city: "باب توما",
    neighborhood: "باب توما",
    pricePerNight: 64,
    guests: 2,
    bedrooms: 1,
    bathrooms: 1,
    amenities: ["مطبخ", "إنترنت", "تدفئة"],
    rentTypes: ["daily"],
    featured: false,
    sampleShortStay: true,
    family: false,
    majorCity: true,
    listedAt: "2026-12-01",
  },
  {
    id: "shahba",
    title: "شقة في الشهباء الجديدة",
    description: "نموذج لشقة من غرفتي نوم في حلب، مع موقف ومطبخ، لإيجار يومي أو أسبوعي.",
    governorate: "حلب",
    city: "الشهباء",
    neighborhood: "الشهباء الجديدة",
    pricePerNight: 52,
    guests: 4,
    bedrooms: 2,
    bathrooms: 1,
    amenities: ["مطبخ", "إنترنت", "موقف سيارة"],
    rentTypes: ["daily", "weekly"],
    featured: true,
    sampleShortStay: false,
    family: false,
    majorCity: true,
    listedAt: "2026-10-12",
  },
  {
    id: "azizieh-house",
    title: "منزل واسع في العزيزية",
    description: "نموذج لمنزل عائلي من أربع غرف في العزيزية بحلب، مناسب لإقامة شهرية أو سنوية.",
    governorate: "حلب",
    city: "العزيزية",
    neighborhood: "العزيزية",
    pricePerNight: 88,
    guests: 8,
    bedrooms: 4,
    bathrooms: 2,
    amenities: ["مطبخ واسع", "غسالة", "تدفئة", "موقف سيارة"],
    rentTypes: ["monthly", "yearly"],
    featured: false,
    sampleShortStay: false,
    family: true,
    majorCity: true,
    listedAt: "2026-07-20",
  },
  {
    id: "furqan",
    title: "شقة في الفرقان",
    description: "نموذج لشقة صغيرة في الفرقان بحلب، غرفة نوم واحدة ومطبخ مستقل.",
    governorate: "حلب",
    city: "الفرقان",
    neighborhood: "الفرقان",
    pricePerNight: 40,
    guests: 2,
    bedrooms: 1,
    bathrooms: 1,
    amenities: ["مطبخ", "إنترنت"],
    rentTypes: ["daily"],
    featured: false,
    sampleShortStay: true,
    family: false,
    majorCity: true,
    listedAt: "2026-11-20",
  },
  {
    id: "waer-family",
    title: "شقة عائلية في الوعر",
    description: "نموذج لشقة من ثلاث غرف في الوعر بحمص، مع غسالة وموقف للسيارة.",
    governorate: "حمص",
    city: "الوعر",
    neighborhood: "الوعر",
    pricePerNight: 58,
    guests: 6,
    bedrooms: 3,
    bathrooms: 2,
    amenities: ["مطبخ", "غسالة", "تدفئة", "موقف سيارة"],
    rentTypes: ["weekly", "monthly"],
    featured: false,
    sampleShortStay: false,
    family: true,
    majorCity: true,
    listedAt: "2026-09-01",
  },
  {
    id: "inshaat",
    title: "شقة قرب الإنشاءات",
    description: "نموذج لشقة من غرفة واحدة في حمص، بسعر ليلي أوضح لإقامة قصيرة.",
    governorate: "حمص",
    city: "الإنشاءات",
    neighborhood: "الإنشاءات",
    pricePerNight: 46,
    guests: 3,
    bedrooms: 1,
    bathrooms: 1,
    amenities: ["مطبخ", "إنترنت", "تكييف"],
    rentTypes: ["daily"],
    featured: false,
    sampleShortStay: true,
    family: false,
    majorCity: true,
    listedAt: "2026-11-15",
  },
  {
    id: "latakia-corniche",
    title: "شقة على كورنيش اللاذقية",
    description: "نموذج لشقة من غرفتين قرب كورنيش اللاذقية، لإيجار يومي أو أسبوعي.",
    governorate: "اللاذقية",
    city: "كورنيش اللاذقية",
    neighborhood: "الكورنيش الجنوبي",
    pricePerNight: 96,
    guests: 4,
    bedrooms: 2,
    bathrooms: 1,
    amenities: ["مطبخ", "تكييف", "إنترنت"],
    rentTypes: ["daily", "weekly"],
    featured: true,
    sampleShortStay: true,
    family: false,
    majorCity: true,
    listedAt: "2026-10-30",
  },
  {
    id: "latakia-mashrou",
    title: "منزل في المشروع",
    description: "نموذج لمنزل من ثلاث غرف في المشروع باللاذقية، مناسب لإقامة شهرية.",
    governorate: "اللاذقية",
    city: "المشروع",
    neighborhood: "المشروع السابع",
    pricePerNight: 74,
    guests: 6,
    bedrooms: 3,
    bathrooms: 2,
    amenities: ["مطبخ", "موقف سيارة", "غسالة", "تدفئة"],
    rentTypes: ["monthly"],
    featured: false,
    sampleShortStay: false,
    family: true,
    majorCity: true,
    listedAt: "2026-06-11",
  },
  {
    id: "blue-coast",
    title: "منزل في الشاطئ الأزرق",
    description: "نموذج لمنزل عائلي واسع في الشاطئ الأزرق، من أربع غرف وثلاثة حمّامات.",
    governorate: "اللاذقية",
    city: "الشاطئ الأزرق",
    neighborhood: "الشاطئ الأزرق",
    pricePerNight: 115,
    guests: 8,
    bedrooms: 4,
    bathrooms: 3,
    amenities: ["مطبخ واسع", "موقف سيارة", "تكييف", "إنترنت"],
    rentTypes: ["weekly", "monthly"],
    featured: true,
    sampleShortStay: false,
    family: true,
    majorCity: true,
    listedAt: "2026-08-22",
  },
  {
    id: "tartus-corniche",
    title: "شقة قرب كورنيش طرطوس",
    description: "نموذج لشقة من غرفتين في طرطوس، تتسع لخمسة ضيوف ومعها مصعد.",
    governorate: "طرطوس",
    city: "كورنيش طرطوس",
    neighborhood: "الكورنيش",
    pricePerNight: 84,
    guests: 5,
    bedrooms: 2,
    bathrooms: 1,
    amenities: ["مطبخ", "تكييف", "إنترنت", "مصعد"],
    rentTypes: ["daily", "weekly"],
    featured: true,
    sampleShortStay: false,
    family: true,
    majorCity: true,
    listedAt: "2026-10-05",
  },
  {
    id: "hama-hamidiyeh",
    title: "شقة في الحميدية",
    description: "نموذج لشقة متوسطة في الحميدية بحماة، غرفة نوم واحدة وثلاثة ضيوف.",
    governorate: "حماة",
    city: "الحميدية",
    neighborhood: "الحميدية",
    pricePerNight: 38,
    guests: 3,
    bedrooms: 1,
    bathrooms: 1,
    amenities: ["مطبخ", "تدفئة", "إنترنت"],
    rentTypes: ["daily"],
    featured: false,
    sampleShortStay: true,
    family: false,
    majorCity: false,
    listedAt: "2026-12-02",
  },
  {
    id: "masyaf-house",
    title: "منزل صغير في مصياف",
    description: "نموذج لمنزل من غرفتين في مصياف، مع موقف وتدفئة، لإيجار أسبوعي.",
    governorate: "حماة",
    city: "مصياف",
    neighborhood: "مصياف",
    pricePerNight: 54,
    guests: 5,
    bedrooms: 2,
    bathrooms: 1,
    amenities: ["مطبخ", "موقف سيارة", "تدفئة"],
    rentTypes: ["weekly"],
    featured: false,
    sampleShortStay: false,
    family: true,
    majorCity: false,
    listedAt: "2026-09-14",
  },
  {
    id: "jaramana",
    title: "شقة في جرمانا",
    description: "نموذج لشقة من غرفتين في جرمانا بريف دمشق، لإيجار يومي أو شهري.",
    governorate: "ريف دمشق",
    city: "جرمانا",
    neighborhood: "جرمانا البلد",
    pricePerNight: 44,
    guests: 4,
    bedrooms: 2,
    bathrooms: 1,
    amenities: ["مطبخ", "إنترنت", "مصعد"],
    rentTypes: ["daily", "monthly"],
    featured: false,
    sampleShortStay: false,
    family: false,
    majorCity: false,
    listedAt: "2026-11-08",
  },
  {
    id: "qadsaya",
    title: "شقة عائلية في قدسيا",
    description: "نموذج لشقة من ثلاث غرف في قدسيا، مناسبة في الوصف لإقامة شهرية أو سنوية.",
    governorate: "ريف دمشق",
    city: "قدسيا",
    neighborhood: "قدسيا",
    pricePerNight: 62,
    guests: 6,
    bedrooms: 3,
    bathrooms: 2,
    amenities: ["مطبخ", "موقف سيارة", "غسالة", "تدفئة"],
    rentTypes: ["monthly", "yearly"],
    featured: false,
    sampleShortStay: false,
    family: true,
    majorCity: false,
    listedAt: "2026-05-19",
  },
];

const filterKeys = [
  "governorate",
  "city",
  "checkIn",
  "checkOut",
  "guests",
  "bedrooms",
  "priceMin",
  "priceMax",
  "rentType",
] as const;

export type ApartmentFilterKey = (typeof filterKeys)[number];

export type ApartmentFilterValues = Record<ApartmentFilterKey, string> & {
  apartment: string;
};

export type ApartmentSearch = {
  values: ApartmentFilterValues;
  errors: {
    place?: string;
    dates?: string;
    price?: string;
    rent?: string;
  };
  nights: number | null;
  activeCount: number;
};

type RawSearch = Record<string, string | string[] | undefined>;

function firstParam(value: string | string[] | undefined): string {
  const raw = Array.isArray(value) ? value[0] : value;
  return raw?.trim() ?? "";
}

function knownCity(governorate: string, city: string): boolean {
  const area = locations.find((item) => item.governorate === governorate);
  if (!area) return false;
  return area.cities.some((item) => item === city);
}

function parseIsoDate(value: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null;
  return date;
}

function parseOptionalInt(value: string): number | null {
  if (!value) return null;
  if (!/^\d+$/.test(value)) return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

function stayRentTypes(nights: number): RentType[] {
  if (nights >= 365) return ["yearly"];
  if (nights >= 30) return ["monthly"];
  if (nights >= 7) return ["weekly", "daily"];
  return ["daily"];
}

export function emptyApartmentFilters(): ApartmentFilterValues {
  return {
    governorate: "",
    city: "",
    checkIn: "",
    checkOut: "",
    guests: "",
    bedrooms: "",
    priceMin: "",
    priceMax: "",
    rentType: "",
    apartment: "",
  };
}

export function parseApartmentSearch(raw: RawSearch): ApartmentSearch {
  const values = emptyApartmentFilters();
  for (const key of filterKeys) values[key] = firstParam(raw[key]);
  values.apartment = firstParam(raw.apartment);

  const governorateKnown = locations.some((item) => item.governorate === values.governorate);
  if (values.governorate && !governorateKnown) values.governorate = "";
  const cityKnown = locations.some((item) => item.cities.some((city) => city === values.city));
  if (values.city && !cityKnown) values.city = "";
  if (values.rentType && !rentTypes.includes(values.rentType as RentType)) values.rentType = "";

  const errors: ApartmentSearch["errors"] = {};
  if (values.governorate && values.city && !knownCity(values.governorate, values.city)) {
    errors.place = "المدينة المختارة لا تتبع هذه المحافظة.";
  }
  let nights: number | null = null;
  const checkIn = values.checkIn ? parseIsoDate(values.checkIn) : null;
  const checkOut = values.checkOut ? parseIsoDate(values.checkOut) : null;

  if ((values.checkIn && !checkIn) || (values.checkOut && !checkOut)) {
    errors.dates = "اكتب تاريخ الوصول والمغادرة بصيغة صحيحة.";
  } else if (checkIn && checkOut && checkOut <= checkIn) {
    errors.dates = "تاريخ المغادرة يجب أن يكون بعد تاريخ الوصول.";
  } else if (checkIn && checkOut) {
    nights = Math.round((checkOut.getTime() - checkIn.getTime()) / 86_400_000);
  } else if (values.checkIn || values.checkOut) {
    errors.dates = "أدخل تاريخ الوصول والمغادرة معاً.";
  }

  const priceMin = parseOptionalInt(values.priceMin);
  const priceMax = parseOptionalInt(values.priceMax);
  if ((values.priceMin && priceMin === null) || (values.priceMax && priceMax === null)) {
    errors.price = "اكتب نطاق السعر أرقاماً صحيحة.";
  } else if (priceMin !== null && priceMax !== null && priceMin > priceMax) {
    errors.price = "الحد الأدنى للسعر أكبر من الحد الأعلى.";
  }

  const explicitRent = values.rentType ? (values.rentType as RentType) : null;
  if (explicitRent && nights !== null && !stayRentTypes(nights).includes(explicitRent)) {
    errors.rent = "نوع الإيجار لا يوافق مدة الإقامة المحسوبة من التواريخ.";
  }

  const activeCount = filterKeys.filter((key) => values[key] !== "").length;

  return { values, errors, nights, activeCount };
}

function acceptedRentTypes(search: ApartmentSearch): RentType[] | null {
  const explicit = search.values.rentType ? (search.values.rentType as RentType) : null;
  const fromDates = search.nights === null ? null : stayRentTypes(search.nights);
  if (explicit && fromDates) return fromDates.includes(explicit) ? [explicit] : [];
  if (explicit) return [explicit];
  return fromDates;
}

export function filterApartments(list: Apartment[], search: ApartmentSearch): Apartment[] {
  const guests = parseOptionalInt(search.values.guests);
  const bedrooms = parseOptionalInt(search.values.bedrooms);
  const priceMin = search.errors.price ? null : parseOptionalInt(search.values.priceMin);
  const priceMax = search.errors.price ? null : parseOptionalInt(search.values.priceMax);
  const accepted = acceptedRentTypes(search);

  return list.filter((apartment) => {
    if (search.values.governorate && apartment.governorate !== search.values.governorate) return false;
    if (search.values.city && apartment.city !== search.values.city) return false;
    if (guests !== null && apartment.guests < guests) return false;
    if (bedrooms !== null && apartment.bedrooms < bedrooms) return false;
    if (priceMin !== null && apartment.pricePerNight < priceMin) return false;
    if (priceMax !== null && apartment.pricePerNight > priceMax) return false;
    if (accepted && !accepted.some((type) => apartment.rentTypes.includes(type))) return false;
    return true;
  });
}

export type ApartmentGroups = {
  featured: Apartment[];
  today: Apartment[];
  family: Apartment[];
  major: Apartment[];
  latest: Apartment[];
};

export function groupApartments(list: Apartment[]): ApartmentGroups {
  const latest = [...list].sort((a, b) => b.listedAt.localeCompare(a.listedAt)).slice(0, 6);
  return {
    featured: list.filter((item) => item.featured),
    today: list.filter((item) => item.sampleShortStay),
    family: list.filter((item) => item.family),
    major: list.filter((item) => item.majorCity),
    latest,
  };
}

export function apartmentById(id: string): Apartment | undefined {
  return apartments.find((item) => item.id === id);
}

function addApartmentFilters(params: URLSearchParams, values: ApartmentFilterValues): void {
  for (const key of filterKeys) {
    if (values[key]) params.set(key, values[key]);
  }
}

export function apartmentsHref(values: ApartmentFilterValues, apartmentId?: string): string {
  const params = new URLSearchParams({ category: apartmentCategory });
  addApartmentFilters(params, values);
  if (apartmentId) params.set("apartment", apartmentId);
  return `/properties?${params.toString()}`;
}

export function apartmentHref(id: string, values?: ApartmentFilterValues): string {
  const params = new URLSearchParams();
  if (values) addApartmentFilters(params, values);
  const query = params.toString();
  return `/properties/${encodeURIComponent(id)}${query ? `?${query}` : ""}`;
}

const numberFormat = new Intl.NumberFormat("ar-SY");

export function formatNumber(value: number): string {
  return numberFormat.format(value);
}

export function formatNightlyPrice(amount: number): string {
  return `${formatNumber(amount)} دولاراً / الليلة`;
}

function countPhrase(value: number, one: string, two: string, few: string, many: string): string {
  if (value === 1) return one;
  if (value === 2) return two;
  if (value >= 3 && value <= 10) return `${formatNumber(value)} ${few}`;
  return `${formatNumber(value)} ${many}`;
}

export function formatGuests(value: number): string {
  return countPhrase(value, "ضيف واحد", "ضيفان", "ضيوف", "ضيفاً");
}

export function formatBedrooms(value: number): string {
  return countPhrase(value, "غرفة نوم", "غرفتا نوم", "غرف نوم", "غرفة نوم");
}

export function formatBathrooms(value: number): string {
  return countPhrase(value, "حمّام واحد", "حمّامان", "حمّامات", "حمّاماً");
}

export function formatNights(value: number): string {
  if (value === 1) return "ليلة واحدة";
  if (value === 2) return "ليلتان";
  if (value >= 3 && value <= 10) return `${formatNumber(value)} ليالٍ`;
  return `${formatNumber(value)} ليلة`;
}

export function formatMatchCount(value: number): string {
  if (value === 0) return "لا توجد شقق مطابقة للبحث";
  if (value === 1) return "شقة واحدة مطابقة للبحث";
  if (value === 2) return "شقتان مطابقتان للبحث";
  if (value <= 10) return `${formatNumber(value)} شقق مطابقة للبحث`;
  return `${formatNumber(value)} شقة مطابقة للبحث`;
}

export function formatLocation({ city, neighborhood, governorate }: Pick<PropertyStay, "city" | "neighborhood" | "governorate">): string {
  const place = neighborhood === city ? city : `${city}، ${neighborhood}`;
  return `${place} — ${governorate}`;
}

export function formatRentTypes(types: RentType[]): string {
  return types.map((type) => rentTypeLabels[type]).join("، ");
}
