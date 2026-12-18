import { categoryLinks, type CategoryId } from "@/lib/nav";

type CategoryDetails = {
  description: string;
  /**
   * مسار صورة البطاقة داخل مجلد public، مثل "/images/categories/apartments.jpg".
   * عندما تكون null تظهر مساحة بديلة بدل الصورة.
   */
  image: string | null;
};

const details: Record<CategoryId, CategoryDetails> = {
  apartments: {
    description: "نماذج لإقامات مفروشة داخل المدن السورية.",
    image: "/images/home/category-apartments.webp",
  },
  farms: {
    description: "مساحات ريفية بين البساتين والطبيعة.",
    image: "/images/home/category-farms.webp",
  },
  chalets: {
    description: "إقامات للعطلات قرب البحر أو في الطبيعة.",
    image: "/images/home/category-chalets.webp",
  },
};

/** الأقسام الثلاثة بترتيب nav.ts، مدموجة مع الوصف والصورة. */
export const categories = categoryLinks.map((link) => ({ ...link, ...details[link.id] }));
