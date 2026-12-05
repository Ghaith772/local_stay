import type { Metadata } from "next";
import { ApartmentCard } from "@/components/ApartmentCard";
import { ApartmentFilters } from "@/components/ApartmentFilters";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Section } from "@/components/Section";
import {
  apartmentById,
  apartmentCategory,
  apartments,
  apartmentsHref,
  filterApartments,
  formatBathrooms,
  formatBedrooms,
  formatGuests,
  formatLocation,
  formatMatchCount,
  formatNightlyPrice,
  formatNights,
  formatRentTypes,
  groupApartments,
  parseApartmentSearch,
  type Apartment,
} from "@/lib/apartments";

type PropertiesPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function firstParam(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value)?.trim() ?? "";
}

export async function generateMetadata({ searchParams }: PropertiesPageProps): Promise<Metadata> {
  const category = firstParam((await searchParams).category);
  if (category !== apartmentCategory) {
    return { title: "العقارات" };
  }
  return {
    title: "اكتشف شقتك القادمة في سوريا",
    description: "نماذج توضيحية لشقق ومنازل داخل سوريا، مع بحث حسب المدينة والتواريخ والضيوف والسعر ونوع الإيجار.",
  };
}

const sections: Array<{
  key: "featured" | "today" | "family" | "major" | "latest";
  title: string;
  text: string;
}> = [
  {
    key: "featured",
    title: "شقق مميزة",
    text: "مجموعة نماذج اختيرت للعرض في أعلى الصفحة، من دون تقييمات أو شارات توثيق.",
  },
  {
    key: "today",
    title: "شقق متاحة اليوم",
    text: "هذه مجموعة نماذج لإقامة قصيرة. التواريخ في البحث لا تؤكد أن الشقة متاحة اليوم أو في أي يوم محدد.",
  },
  {
    key: "family",
    title: "شقق عائلية",
    text: "نماذج تتسع لخمسة ضيوف أو أكثر.",
  },
  {
    key: "major",
    title: "شقق في المدن الرئيسية",
    text: "نماذج داخل دمشق وحلب وحمص واللاذقية وطرطوس.",
  },
  {
    key: "latest",
    title: "أحدث الشقق",
    text: "أحدث ستة نماذج ضمن نتيجة البحث حسب تاريخ إضافتها إلى هذه القائمة التوضيحية.",
  },
];

function ApartmentDetail({ apartment, closeHref }: { apartment: Apartment; closeHref: string }) {
  return (
    <Card id="apartment-detail" className="info-card flex flex-col gap-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-col gap-2">
          <Badge>نموذج توضيحي</Badge>
          <h2 className="text-2xl sm:text-3xl">{apartment.title}</h2>
        </div>
        <p className="text-lg font-bold text-terracotta">{formatNightlyPrice(apartment.pricePerNight)}</p>
      </div>
      <p className="leading-8">{apartment.description}</p>
      <dl className="grid gap-3 text-sm leading-7 sm:grid-cols-2">
        <div>
          <dt className="font-semibold text-olive">الموقع</dt>
          <dd>{formatLocation(apartment)}</dd>
        </div>
        <div>
          <dt className="font-semibold text-olive">السعة</dt>
          <dd>
            {formatGuests(apartment.guests)} · {formatBedrooms(apartment.bedrooms)} · {formatBathrooms(apartment.bathrooms)}
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-olive">أنواع الإيجار في النموذج</dt>
          <dd>{formatRentTypes(apartment.rentTypes)}</dd>
        </div>
        <div>
          <dt className="font-semibold text-olive">المرافق</dt>
          <dd>{apartment.amenities.join("، ")}</dd>
        </div>
      </dl>
      <p className="text-sm leading-7 text-ink/80">
        السعر والموقع والمرافق أرقام ووصف توضيحي. لا يوجد حجز، ولا تقييم، ولا تأكيد توفر، ولا شارة توثيق.
      </p>
      <div>
        <Button href={closeHref} variant="outline">
          إغلاق التفاصيل
        </Button>
      </div>
    </Card>
  );
}

export default async function PropertiesPage({ searchParams }: PropertiesPageProps) {
  const raw = await searchParams;
  const category = firstParam(raw.category);

  if (category !== apartmentCategory) {
    return (
      <div className="home">
        <Section>
          <div className="page-banner">
            <Badge>العقارات</Badge>
            <h1 className="text-3xl sm:text-4xl">هذا القسم غير جاهز بعد</h1>
            <p className="max-w-2xl leading-8">صفحة الشقق والمنازل هي المتاحة حالياً ضمن قائمة العقارات.</p>
            <Button href={`/properties?category=${apartmentCategory}`}>الانتقال إلى الشقق</Button>
          </div>
        </Section>
      </div>
    );
  }

  const search = parseApartmentSearch(raw);
  const matches = filterApartments(apartments, search);
  const groups = groupApartments(matches);
  const selected = search.values.apartment ? apartmentById(search.values.apartment) : undefined;
  const detailHref = (id: string) => `${apartmentsHref(search.values, id)}#apartment-detail`;
  const errorMessages = [search.errors.place, search.errors.dates, search.errors.price, search.errors.rent].filter(Boolean);

  return (
    <div className="home">
      <Section>
        <div className="page-banner">
          <Badge>الشقق والمنازل</Badge>
          <h1 className="max-w-3xl text-3xl sm:text-4xl lg:text-5xl">اكتشف شقتك القادمة في سوريا</h1>
          <p className="max-w-2xl leading-8 sm:text-lg">
            تصفّح نماذج شقق ومنازل داخل المدن السورية، ثم ضيّق البحث بالمحافظة والمدينة والتواريخ وعدد الضيوف وغرف النوم
            والسعر ونوع الإيجار.
          </p>
        </div>
      </Section>

      <Section className="pt-0 sm:pt-0 lg:pt-0">
        <ApartmentFilters values={search.values} />
      </Section>

      <Section className="pt-0 sm:pt-0 lg:pt-0">
        <div className="flex flex-col gap-4">
          <p className="listing-note" role="status">
            القوائم التالية بيانات توضيحية وليست إعلانات حقيقية. لا تُعرض تقييمات أو توثيق أو توفر مؤكد.
            {search.nights !== null ? ` مدة الإقامة في البحث ${formatNights(search.nights)}، وتُستخدم فقط لمقارنتها بنوع الإيجار.` : ""}
          </p>
          {errorMessages.map((message) => (
            <p key={message} className="field-error" role="alert">
              {message}
            </p>
          ))}
          <p className="font-semibold text-olive">{formatMatchCount(matches.length)}</p>
          {selected && !matches.some((item) => item.id === selected.id) ? (
            <p className="field-error">هذه الشقة خارج نتائج التصفية الحالية، والتفاصيل ما زالت ظاهرة لأن رابطها مفتوح.</p>
          ) : null}
          {selected ? <ApartmentDetail apartment={selected} closeHref={apartmentsHref(search.values)} /> : null}
        </div>
      </Section>

      {matches.length === 0 ? (
        <Section className="pt-0 sm:pt-0 lg:pt-0">
          <Card className="info-card flex flex-col items-start gap-3">
            <h2 className="text-2xl">لا توجد شقق ضمن هذه التصفية</h2>
            <p className="leading-8">جرّب محافظة أخرى، أو أزل نوع الإيجار أو نطاق السعر.</p>
            <Button href={`/properties?category=${apartmentCategory}`} variant="outline">
              عرض كل النماذج
            </Button>
          </Card>
        </Section>
      ) : (
        sections.map((section) => {
          const items = groups[section.key];
          if (items.length === 0) return null;
          return (
            <Section key={section.key} className="pt-0 sm:pt-0 lg:pt-0">
              <div className="mb-8 flex flex-col gap-2">
                <h2 className="text-2xl sm:text-3xl">{section.title}</h2>
                <p className="max-w-3xl leading-8 text-ink/80">{section.text}</p>
              </div>
              <div className="listing-grid">
                {items.map((apartment) => (
                  <ApartmentCard key={apartment.id} apartment={apartment} href={detailHref(apartment.id)} />
                ))}
              </div>
            </Section>
          );
        })
      )}
    </div>
  );
}
