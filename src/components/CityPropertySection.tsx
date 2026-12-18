import { ApartmentFilters } from "@/components/ApartmentFilters";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { ApartmentCard } from "@/components/ApartmentCard";
import { formatNights, formatNumber, type Apartment, type ApartmentSearch } from "@/lib/apartments";
import { cityHref, type CityConfig } from "@/lib/cities";

type CityPropertySectionProps = {
  city: CityConfig;
  matches: Apartment[];
  total: number;
  search: ApartmentSearch;
};

export function CityPropertySection({ city, matches, total, search }: CityPropertySectionProps) {
  const errors = Object.values(search.errors).filter(Boolean);
  const hasFilters = search.activeCount > 1;

  return (
    <section id="city-properties" className="city-properties" aria-labelledby="city-properties-title">
      <Container>
        <div className="city-section-heading">
          <div>
            <h2 id="city-properties-title">إقامات في {city.governorate}</h2>
            <p>شقق ومنازل من الكتالوج التجريبي، بأسعار وصور توضيحية.</p>
          </div>
          <p className="city-results-count" role="status" aria-live="polite">
            <strong>{formatNumber(matches.length)}</strong> من {formatNumber(total)} نموذج توضيحي
          </p>
        </div>

        <details className="city-filter-panel" open={hasFilters || errors.length > 0}>
          <summary>
            <span>تصفية نماذج الإقامة</span>
            <span className="city-filter-caption">المنطقة، التواريخ، الضيوف والسعر</span>
          </summary>
          <ApartmentFilters values={search.values} context={{ path: cityHref(city.slug), governorate: city.governorate }} />
        </details>

        {errors.length > 0 ? (
          <div className="city-validation" role="alert">
            {errors.map((error) => <p key={error}>{error}</p>)}
          </div>
        ) : null}
        {search.nights !== null ? (
          <p className="city-date-note">مدة البحث {formatNights(search.nights)}. تُستخدم التواريخ لمقارنة مدة الإقامة بنوع الإيجار فقط.</p>
        ) : null}

        {matches.length > 0 ? (
          <div className="city-property-grid">
            {matches.map((apartment) => (
              <ApartmentCard
                key={apartment.id}
                apartment={apartment}
                filters={search.values}
              />
            ))}
          </div>
        ) : (
          <div className="city-empty-state" role="status">
            <h3>لا توجد نماذج مطابقة لهذه التصفية</h3>
            <p>جرّب نطاق سعر أوسع أو عدداً أقل من الضيوف داخل {city.governorate}.</p>
            <Button href={`${cityHref(city.slug)}#city-properties`} variant="outline">عرض كل نماذج المحافظة</Button>
          </div>
        )}
      </Container>
    </section>
  );
}
