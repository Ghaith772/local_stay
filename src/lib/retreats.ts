import { type PropertyStay } from "@/lib/apartments";
import type { Governorate } from "@/lib/cities";

export const retreatAmenities = {
  pool: "مسبح",
  "sea-view": "إطلالة بحرية",
  "beach-access": "وصول إلى الشاطئ",
  "private-pool": "مسبح خاص",
  garden: "حديقة",
  "outdoor-seating": "جلسة خارجية",
  bbq: "منطقة شواء",
} as const;

export const retreatFeatures = {
  chalets: ["pool", "sea-view", "beach-access"],
  farms: ["private-pool", "garden", "outdoor-seating", "bbq"],
} as const;

export type RetreatCategory = keyof typeof retreatFeatures;
export type RetreatAmenity = keyof typeof retreatAmenities;

type RetreatSample<Category extends RetreatCategory> = Omit<PropertyStay, "amenities" | "rentTypes" | "governorate"> & {
  governorate: Governorate;
  features: readonly (typeof retreatFeatures)[Category][number][];
  otherAmenities: readonly string[];
};

export type RetreatListing = PropertyStay & {
  category: RetreatCategory;
  features: readonly RetreatAmenity[];
  images: readonly [string, ...string[]];
};

/** Fictional listings only. Each feature shown in search is sourced from these records. */
const samples = {
  chalets: [
    {
      id: "chalet-azure-cove",
      title: "شاليه خليج اللازورد",
      description: "أقواس بيضاء ومصاريع زرقاء تفتح على خليج صخري في رأس البسيط. يطل المسبح الصغير والتراس على البحر، وتتيح الجلسة المظللة مكاناً هادئاً لتناول الفطور.",
      governorate: "اللاذقية", city: "رأس البسيط", neighborhood: "رأس البسيط",
      guests: 6, bedrooms: 3, bathrooms: 2, pricePerNight: 145,
      features: ["pool", "sea-view"], otherAmenities: ["تراس مظلل", "مطبخ مجهّز"],
    },
    {
      id: "chalet-salt-terrace",
      title: "شاليه تراس الملح",
      description: "شاليه بلون الرمل عند تخوم شاطئ الأحلام، تتوزع غرفه حول فناء مضيء. تحيط بالمسبح مظلات وأسرّة استلقاء، وفي الفناء مساحة لاجتماع العائلة.",
      governorate: "طرطوس", city: "شاطئ الأحلام", neighborhood: "شاطئ الأحلام",
      guests: 8, bedrooms: 3, bathrooms: 2, pricePerNight: 120,
      features: ["pool"], otherAmenities: ["فناء", "تكييف"],
    },
    {
      id: "chalet-pebble-shore",
      title: "شاليه شاطئ الحصى",
      description: "بيت ساحلي صغير بأبواب زرقاء وتراس يطل على الماء. يقع الشاطئ الحصوي على بعد خطوات، وتكفي مساحة الشاليه لإقامة هادئة لمجموعة صغيرة.",
      governorate: "اللاذقية", city: "وادي قنديل", neighborhood: "وادي قنديل",
      guests: 4, bedrooms: 2, bathrooms: 1, pricePerNight: 88,
      features: ["sea-view", "beach-access"], otherAmenities: ["تراس", "مطبخ صغير"],
    },
    {
      id: "chalet-blue-balcony",
      title: "شاليه الشرفة الزرقاء",
      description: "شرفة زرقاء تقابل البحر من موقع مرتفع في المرقب قرب بانياس. يضم البيت الحجري غرفة نوم وصالة صغيرة تمتد إلى الشرفة.",
      governorate: "طرطوس", city: "بانياس", neighborhood: "المرقب",
      guests: 2, bedrooms: 1, bathrooms: 1, pricePerNight: 72,
      features: ["sea-view"], otherAmenities: ["شرفة", "تكييف"],
    },
    {
      id: "chalet-jasmine-courtyard",
      title: "شاليه فناء الياسمين",
      description: "فناء تحيط به أزهار الياسمين، وفي وسطه مسبح بين الجدران الحجرية الفاتحة. تفتح غرف الشاليه على الفناء لتبقى الجلسة والماء قريبَين.",
      governorate: "اللاذقية", city: "رأس البسيط", neighborhood: "رأس البسيط",
      guests: 5, bedrooms: 2, bathrooms: 2, pricePerNight: 105,
      features: ["pool"], otherAmenities: ["فناء", "موقف سيارة"],
    },
    {
      id: "chalet-horizon-house",
      title: "شاليه بيت الأفق",
      description: "تراسات من الحجر الجيري تطل على المتوسط في طرطوس. يجاور المسبح جلسة عائلية واسعة، ويقود درج حجري إلى الشاطئ الصخري.",
      governorate: "طرطوس", city: "طرطوس", neighborhood: "الشاطئ الجنوبي",
      guests: 10, bedrooms: 4, bathrooms: 3, pricePerNight: 190,
      features: ["pool", "sea-view", "beach-access"], otherAmenities: ["تراس واسع", "مطبخ مجهّز"],
    },
  ],
  farms: [
    {
      id: "farm-olive-shade",
      title: "مزرعة ظلّ الزيتون",
      description: "بيت حجري بين صفوف الزيتون، مع مسبح خاص وعريشة خشبية تطل على الحديقة. تتسع طاولة التراس لاجتماع العائلة في ظلّ الأغصان.",
      governorate: "ريف دمشق", city: "الزبداني", neighborhood: "الزبداني",
      guests: 10, bedrooms: 3, bathrooms: 2, pricePerNight: 135,
      features: ["private-pool", "garden", "outdoor-seating"], otherAmenities: ["مطبخ مجهّز", "موقف سيارات"],
    },
    {
      id: "farm-apricot-orchard",
      title: "مزرعة بستان المشمش",
      description: "بيت ريفي وسط بستان المشمش في بلودان، مع طاولة عائلية تحت الأشجار وموقد شواء حجري. المساحة المحيطة بالبيت مناسبة للتجول والجلوس في الحديقة.",
      governorate: "ريف دمشق", city: "بلودان", neighborhood: "بلودان",
      guests: 8, bedrooms: 3, bathrooms: 2, pricePerNight: 95,
      features: ["garden", "outdoor-seating", "bbq"], otherAmenities: ["موقف سيارة", "مطبخ"],
    },
    {
      id: "farm-pine-terrace",
      title: "مزرعة شرفة الصنوبر",
      description: "على تلة في وادي النضارة، يجاور المسبح الخاص بيتاً من الحجر والخشب. تمتد الجلسة الخشبية إلى حديقة تطل على التلال الخضراء.",
      governorate: "حمص", city: "وادي النضارة", neighborhood: "وادي النضارة",
      guests: 12, bedrooms: 4, bathrooms: 3, pricePerNight: 155,
      features: ["private-pool", "garden", "outdoor-seating"], otherAmenities: ["تراس خشبي", "مطبخ مجهّز"],
    },
    {
      id: "farm-valley-garden",
      title: "مزرعة حديقة الوادي",
      description: "منزل ريفي بسقف قرميدي في القصير، تحيط به حديقة تطل على الوادي. تحت الشجرة جلسة لتناول الطعام من موقد الشواء الحجري القريب.",
      governorate: "حمص", city: "القصير", neighborhood: "القصير",
      guests: 6, bedrooms: 2, bathrooms: 1, pricePerNight: 75,
      features: ["garden", "outdoor-seating", "bbq"], otherAmenities: ["مطبخ صغير", "موقف سيارة"],
    },
    {
      id: "farm-stone-house",
      title: "مزرعة الدار الحجرية",
      description: "دار ريفية بسيطة عند أطراف مصياف، بمصاريع بلوط ومسبح خاص تحيط به أرضية من الحجر الرملي. توفّر الغرف مساحات هادئة للنوم والاستراحة.",
      governorate: "حماة", city: "مصياف", neighborhood: "مصياف",
      guests: 4, bedrooms: 2, bathrooms: 1, pricePerNight: 68,
      features: ["private-pool"], otherAmenities: ["مطبخ صغير", "موقف سيارة"],
    },
    {
      id: "farm-vineyard-retreat",
      title: "مزرعة عريشة الكرمة",
      description: "بيت ريفي محاط بالكروم والزيتون في سهل الغاب. يجاور المسبح الخاص منطقة للشواء، وتمتد تحت العريشة الخشبية طاولة كبيرة للضيوف.",
      governorate: "حماة", city: "سهل الغاب", neighborhood: "سهل الغاب",
      guests: 14, bedrooms: 5, bathrooms: 3, pricePerNight: 175,
      features: ["private-pool", "garden", "outdoor-seating", "bbq"], otherAmenities: ["مطبخ مجهّز", "موقف سيارات"],
    },
  ],
} satisfies { [Category in RetreatCategory]: RetreatSample<Category>[] };

function createListings(category: RetreatCategory): RetreatListing[] {
  return samples[category].map(({ otherAmenities, ...property }) => {
    const imagePath = `/images/retreats/${category}/${property.id}`;
    return {
      ...property,
      category,
      images: [`${imagePath}.webp`, `${imagePath}-detail.webp`],
      amenities: [...property.features.map((feature) => retreatAmenities[feature]), ...otherAmenities],
      rentTypes: ["daily"],
    };
  });
}

export const retreatListings = {
  chalets: createListings("chalets"),
  farms: createListings("farms"),
};

export function isRetreatCategory(value: string): value is RetreatCategory {
  return Object.hasOwn(retreatFeatures, value);
}

export function retreatById(id: string): RetreatListing | undefined {
  return Object.values(retreatListings).flat().find((property) => property.id === id);
}
