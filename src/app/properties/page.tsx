import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ApartmentCard } from "@/components/ApartmentCard";
import { ApartmentFilters } from "@/components/ApartmentFilters";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { RetreatCatalog } from "@/components/RetreatCatalog";
import { categories } from "@/lib/categories";
import { categoryLinks } from "@/lib/nav";
import { retreatContent, retreatLabel } from "@/lib/retreat-content";
import { parseRetreatSearch } from "@/lib/retreat-search";
import { isRetreatCategory } from "@/lib/retreats";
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
  emptyApartmentFilters,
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
  if (isRetreatCategory(category)) {
    return { title: retreatLabel(category), description: retreatContent[category].intro };
  }
  if (category !== apartmentCategory) {
    return { title: "العقارات" };
  }
  return {
    title: "الشقق والمنازل",
    description: "نماذج توضيحية لشقق ومنازل داخل سوريا، مع بحث حسب المدينة والتواريخ والضيوف والسعر ونوع الإيجار.",
  };
}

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
  if (isRetreatCategory(category)) {
    return <RetreatCatalog category={category} search={parseRetreatSearch(category, raw)} />;
  }
  const selectedCategory = categoryLinks.find((item) => item.id === category);
  const bannerImage = categories.find((item) => item.id === category)?.image ?? "/images/home/category-apartments.webp";
  const apartmentsPath = apartmentsHref(emptyApartmentFilters());
  const isApartmentCategory = category === apartmentCategory;
  const search = parseApartmentSearch(raw);
  const { governorate, city } = search.values;
  const place = [city, governorate].filter(Boolean).join("، ") || "كل المحافظات";
  const matches = isApartmentCategory ? filterApartments(apartments, search) : [];
  const selected = isApartmentCategory && search.values.apartment ? apartmentById(search.values.apartment) : undefined;
  const errors = Object.values(search.errors).filter(Boolean);

  return (
    <div className="property-catalog">
      <Container className="catalog-shell">
        <nav className="catalog-breadcrumb" aria-label="مسار التنقل">
          <ol>
            <li><Link href="/">الرئيسية</Link></li>
            {selectedCategory ? <li><Link href="/properties">العقارات</Link></li> : null}
            <li aria-current="page">{selectedCategory?.label ?? "العقارات"}</li>
          </ol>
        </nav>

        <section className="catalog-banner" aria-labelledby="catalog-title">
          <div className="catalog-banner-copy">
            <p className="catalog-kicker"><span aria-hidden="true" /> اكتشف إقامتك</p>
            <h1 id="catalog-title">{selectedCategory?.label ?? "تصفّح العقارات"}</h1>
            {isApartmentCategory ? (
              <p>نماذج إقامات مفروشة في <strong>{place}</strong>.</p>
            ) : (
              <p>استكشف أقسام الإقامات في سوريا واختر نوع العقار.</p>
            )}
          </div>
          <div className="catalog-banner-media" aria-hidden="true">
            <Image src={bannerImage} alt="" fill loading="eager" sizes="(min-width: 80rem) 600px, (min-width: 48rem) 46vw, 59vw" className="catalog-banner-photo" />
            <span>صورة توضيحية</span>
          </div>
        </section>

        <nav className="catalog-categories" aria-label="نوع العقار">
          {categoryLinks.map((item) => (
            <Link key={item.id} href={item.href} aria-current={item.id === category ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>

        {isApartmentCategory ? (
          <div className="catalog-layout">
            <aside aria-label="فلاتر العقارات">
              <ApartmentFilters values={search.values} />
            </aside>

            <section id="property-results" className="catalog-results" aria-labelledby="catalog-results-title">
              <div className="catalog-results-head">
                <div>
                  <h2 id="catalog-results-title">نتائج البحث</h2>
                  <p>البيانات والأسعار والصور في هذا الكتالوج توضيحية.</p>
                </div>
                <p className="catalog-match-count" role="status">{formatMatchCount(matches.length)}</p>
              </div>

              {errors.length ? (
                <div className="catalog-validation" role="alert">
                  <h3>راجع الفلاتر المختارة</h3>
                  <ul>{errors.map((error) => <li key={error}>{error}</li>)}</ul>
                </div>
              ) : null}
              {search.nights !== null ? (
                <p className="catalog-date-note">مدة البحث {formatNights(search.nights)}. تُستخدم التواريخ لمقارنة مدة الإقامة بنوع الإيجار.</p>
              ) : null}

              {selected ? (
                <div className="catalog-selected">
                  {!matches.some((item) => item.id === selected.id) ? (
                    <p className="catalog-date-note">هذا النموذج خارج نتائج التصفية الحالية. يمكنك رؤية تفاصيله لأن رابطه مفتوح.</p>
                  ) : null}
                  <ApartmentDetail apartment={selected} closeHref={apartmentsHref(search.values)} />
                </div>
              ) : null}

              {matches.length ? (
                <div className="catalog-grid">
                  {matches.map((apartment) => (
                    <ApartmentCard
                      key={apartment.id}
                      apartment={apartment}
                      filters={search.values}
                      sizes="(min-width: 80rem) 300px, (min-width: 64rem) 36vw, (min-width: 40rem) 47vw, 94vw"
                    />
                  ))}
                </div>
              ) : (
                <div className="catalog-state">
                  <span className="catalog-state-mark" aria-hidden="true" />
                  <h3>لا توجد إقامات مطابقة</h3>
                  <p>جرّب تغيير المنطقة أو توسيع نطاق السعر، أو امسح الفلاتر لعرض كل النماذج.</p>
                  <Button href={apartmentsPath} variant="outline">عرض كل النماذج</Button>
                </div>
              )}
            </section>
          </div>
        ) : (
          <section className="catalog-state">
            <span className="catalog-state-mark" aria-hidden="true" />
            <h2>اختر نوع إقامتك</h2>
            <p>تصفّح نماذج الشقق والمنازل في المدن، أو اختر المزارع والشاليهات للعطلات.</p>
            <Button href={apartmentsPath}>تصفّح الشقق والمنازل</Button>
          </section>
        )}
      </Container>
    </div>
  );
}
