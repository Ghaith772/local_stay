import { parseApartmentSearch, type locations } from "@/lib/apartments";

export type Governorate = (typeof locations)[number]["governorate"];
export type CityConfig = {
  slug: string;
  governorate: Governorate;
  theme: "brand" | "homs" | "latakia";
  headline: string;
  description: string;
  aboutTitle: string;
  about: string;
  imageAlt: string;
  subtitle: string;
  image: string;
  heroImage?: string;
  heroAlt?: string;
  heroCredit?: { source: string; author: string };
  primary?: boolean;
  credit: {
    source: string;
    author: string;
    license: string;
    licenseUrl: string;
  };
};

const imageDirectory = "/images/home";
const ccBySa = "https://creativecommons.org/licenses/by-sa/4.0/";

export const cities: CityConfig[] = [
  {
    governorate: "دمشق",
    slug: "damascus",
    theme: "brand",
    headline: "بين الأزقة والبيوت",
    description: "تصفّح نماذج الشقق والمنازل في محافظة دمشق، من المزة إلى باب توما، واختر ما يناسب مدة إقامتك.",
    aboutTitle: "حكايات في أزقة دمشق",
    about: "تلتقط الصورة زقاقاً في مدينة دمشق القديمة، حيث تتجاور الواجهات وتفاصيل المحال. ابدأ من هذا المشهد، ثم استكشف نماذج الإقامة في مناطق المحافظة.",
    imageAlt: "زقاق ومحال في مدينة دمشق القديمة",
    subtitle: "أزقة دمشق القديمة",
    image: `${imageDirectory}/city-damascus.webp`,
    primary: true,
    credit: {
      source: "https://commons.wikimedia.org/wiki/File:The_Old_City_of_Damascus_-_Alley.jpg",
      author: "Bassel Khabbaz",
      license: "CC BY-SA 4.0",
      licenseUrl: ccBySa,
    },
  },
  {
    governorate: "حمص",
    slug: "homs",
    theme: "homs",
    headline: "دفء الحجر وذاكرة المكان",
    description: "استكشف نماذج الشقق والمنازل في محافظة حمص، وصفِّ الخيارات بحسب المنطقة ومدة الإيجار وعدد الضيوف.",
    aboutTitle: "حمص، عند برج الساعة",
    about: "تُظهر هذه اللقطة برج الساعة في حمص مساءً. من تفاصيل البرج إلى الأضواء المحيطة به، يمنح المشهد المدينة حضورها الخاص في هذه الصفحة.",
    imageAlt: "برج الساعة في حمص مضاء مساءً",
    subtitle: "برج الساعة",
    image: `${imageDirectory}/city-homs.webp`,
    heroImage: "/images/cities/homs-hero.webp",
    heroAlt: "صورة أرشيفية نهارية لجامع خالد بن الوليد في حمص وواجهته الحجرية",
    heroCredit: {
      source: "https://commons.wikimedia.org/wiki/File:Homs_Khalid_Ibn_al-Walid_Mosque_3056.jpg",
      author: "Dosseman",
    },
    credit: {
      source: "https://commons.wikimedia.org/wiki/File:Homs_clock_tower_3136.jpg",
      author: "Dosseman",
      license: "CC BY-SA 4.0",
      licenseUrl: ccBySa,
    },
  },
  {
    governorate: "اللاذقية",
    slug: "latakia",
    theme: "latakia",
    headline: "على إيقاع البحر",
    description: "استكشف نماذج الإقامة في محافظة اللاذقية، من الكورنيش إلى الشاطئ الأزرق، وقارن السعة والسعر والمرافق.",
    aboutTitle: "نافذة على ساحل اللاذقية",
    about: "تُظهر الصورة شاطئ فشفيش على كورنيش اللاذقية. يلتقي لون الماء بالرمل والقوارب في مشهد ساحلي يرافق رحلة التصفّح.",
    imageAlt: "شاطئ فشفيش على كورنيش اللاذقية وقوارب قرب الماء",
    subtitle: "ساحل المتوسط",
    image: `${imageDirectory}/city-latakia.webp`,
    heroImage: "/images/cities/latakia-hero.webp",
    credit: {
      source: "https://commons.wikimedia.org/wiki/File:Fshifish_Beach_on_the_Latakia_Corniche,_Syria.jpg",
      author: "Abd Alsattar Ardati",
      license: "CC BY-SA 4.0",
      licenseUrl: ccBySa,
    },
  },
  {
    governorate: "حلب",
    slug: "aleppo",
    theme: "brand",
    headline: "القلعة وتفاصيل المدينة",
    description: "تصفّح نماذج الإقامة في محافظة حلب، واختر المنطقة وعدد الضيوف ومدة الإيجار المناسبة لك.",
    aboutTitle: "مشهد من قلعة حلب",
    about: "تُظهر هذه الصورة مدخل قلعة حلب وجسرها الحجري. تحتفظ تفاصيل الحجر بدورها في المشهد البصري للمدينة، قبل الانتقال إلى نماذج الإقامة في المحافظة.",
    imageAlt: "الجسر الحجري ومدخل قلعة حلب",
    subtitle: "القلعة والمدينة القديمة",
    image: `${imageDirectory}/city-aleppo.webp`,
    credit: {
      source: "https://commons.wikimedia.org/wiki/File:Aleppo_Citadel_2017.jpg",
      author: "Bassel Khabbaz",
      license: "CC BY-SA 4.0",
      licenseUrl: ccBySa,
    },
  },
  {
    governorate: "حماة",
    slug: "hama",
    theme: "brand",
    headline: "مشاهد من النواعير",
    description: "تصفّح نماذج الشقق والمنازل في محافظة حماة، مع تصفية بحسب المنطقة والسعر والسعة ونوع الإيجار.",
    aboutTitle: "حماة في صورة ناعورة",
    about: "تلتقط الصورة نواعير حماة وبناءها الحجري. تتكرر الخطوط الدائرية للخشب مع أقواس الحجر، لتمنح المدينة إيقاعها البصري في هذه الصفحة.",
    imageAlt: "ناعورة خشبية وأقواس حجرية في حماة",
    subtitle: "نواعير العاصي",
    image: `${imageDirectory}/city-hama.webp`,
    credit: {
      source: "https://commons.wikimedia.org/wiki/File:Norias_of_Hama.jpg",
      author: "Gusjer",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    },
  },
  {
    governorate: "طرطوس",
    slug: "tartus",
    theme: "brand",
    headline: "ملامح الساحل وأرواد",
    description: "استكشف نماذج الإقامة في محافظة طرطوس، وقارن المرافق والسعة والأسعار التوضيحية قبل فتح التفاصيل.",
    aboutTitle: "ساحل أرواد",
    about: "تُظهر الصورة جزءاً من الساحل والسور القديم في جزيرة أرواد بمحافظة طرطوس. يضيف تلاقي الحجر والماء وجهاً آخر إلى صور الساحل السوري.",
    imageAlt: "الماء وبقايا السور القديم على ساحل أرواد بمحافظة طرطوس",
    subtitle: "ساحل أرواد",
    image: `${imageDirectory}/city-tartus.webp`,
    credit: {
      source: "https://commons.wikimedia.org/wiki/File:Arwad.jpg",
      author: "Ameen Rehan",
      license: "CC BY-SA 4.0",
      licenseUrl: ccBySa,
    },
  },
  {
    governorate: "ريف دمشق",
    slug: "rif-damascus",
    theme: "brand",
    headline: "بيوت بين تضاريس القلمون",
    description: "استكشف نماذج الإقامة في محافظة ريف دمشق، ومنها جرمانا وقدسيا، مع فلاتر للسعر والسعة ومدة الإيجار.",
    aboutTitle: "معلولا في مشهد بانورامي",
    about: "تُظهر هذه اللقطة البانورامية بلدة معلولا في ريف دمشق. تتدرّج المباني تحت التكوينات الصخرية، في صورة عن تنوّع مشاهد المحافظة.",
    imageAlt: "مباني معلولا والتكوينات الصخرية المحيطة بها في ريف دمشق",
    subtitle: "ملامح القلمون",
    image: `${imageDirectory}/city-rif-damascus.webp`,
    credit: {
      source: "https://commons.wikimedia.org/wiki/File:Maaloula_pano.jpg",
      author: "Guillaume Piolle (Eusebius)",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
    },
  },
];

export function cityBySlug(slug: string): CityConfig | undefined {
  return cities.find((city) => city.slug === slug);
}

export function cityHref(slug: string): string {
  return `/cities/${slug}`;
}

/** The route determines the governorate even when a URL contains another value. */
export function parseCitySearch(city: CityConfig, raw: Parameters<typeof parseApartmentSearch>[0]) {
  return parseApartmentSearch({ ...raw, governorate: city.governorate });
}
