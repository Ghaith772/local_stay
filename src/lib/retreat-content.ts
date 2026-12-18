import { categoryLinks } from "@/lib/nav";
import type { RetreatCategory } from "@/lib/retreats";

export const retreatContent = {
  chalets: {
    heroTitle: "عطلتك بلون البحر",
    heroDescription: "من شرفة تطل على المتوسط إلى صباحٍ بجانب المسبح، تصفّح شاليهات الساحل السوري.",
    introTitle: "إقامتك على الساحل",
    intro: "قارن بين شاليهات في اللاذقية وطرطوس. اختر إطلالة بحرية، مسبحاً، أو طريقاً مباشراً إلى الشاطئ.",
    editorialTitle: "على مهلٍ بجانب المتوسط",
    editorial: "حين تقارن بين الشاليهات، فكّر كيف ترغب أن تقضي يومك. الإطلالة تناسب فطوراً هادئاً على الشرفة، والمسبح وسيلة لقضاء وقت أطول في مكان الإقامة. اختر الوصول إلى الشاطئ إذا أردت أن تبدأ صباحك عند الماء.",
    editorialAlt: "درج من الحجر الجيري يصل إلى شاطئ متوسطي صخري",
  },
  farms: {
    heroTitle: "بعيد عن الضجيج، أقرب للطبيعة",
    heroDescription: "بيوت ريفية بين البساتين، وجلسات عائلية في ظلّ الزيتون.",
    introTitle: "ملاذات بين البساتين",
    intro: "تصفّح مزارع في ريف دمشق وحمص وحماة، واختر مساحة تناسب جمعتكم من الحديقة إلى المسبح الخاص.",
    editorialTitle: "صباح بين أشجار الزيتون",
    editorial: "تبدأ الجمعة الريفية الجيدة بمساحة تناسب الجميع. اختر جلسة مظلّلة لوجبة طويلة في الهواء الطلق، أو حديقة ومسبحاً خاصاً لقضاء النهار مع العائلة. وتجد منطقة للشواء في بعض النماذج إذا كنتم تفضّلون إعداد الطعام معاً.",
    editorialAlt: "جلسة عائلية خشبية في فناء حجري بين أشجار الزيتون",
  },
} satisfies Record<RetreatCategory, Record<string, string>>;

export function retreatLabel(category: RetreatCategory) {
  return categoryLinks.find((item) => item.id === category)!.label;
}
