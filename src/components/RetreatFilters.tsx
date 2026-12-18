"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Button } from "@/components/Button";
import { formatNumber } from "@/lib/apartments";
import type { RetreatAmenity, RetreatCategory } from "@/lib/retreats";
import type { RetreatSearch, retreatFilterOptions } from "@/lib/retreat-search";

type Props = {
  category: RetreatCategory;
  options: ReturnType<typeof retreatFilterOptions>;
  features: readonly { key: RetreatAmenity; label: string }[];
  search: RetreatSearch;
  resetHref: string;
};

export function RetreatFilters({ category, options, features, search, resetHref }: Props) {
  const { values, errors } = search;
  const form = useRef<HTMLFormElement>(null);
  const [governorate, setGovernorate] = useState(values.governorate);
  const [city, setCity] = useState(values.city);
  const availableCities = options.areas.find((area) => area.governorate === governorate)?.cities
    ?? options.areas.flatMap((area) => area.cities);
  const guestOptions = [...options.guests];
  if (values.guests && !guestOptions.includes(Number(values.guests))) {
    guestOptions.push(Number(values.guests));
    guestOptions.sort((a, b) => a - b);
  }

  function reset() {
    form.current?.reset();
    setGovernorate("");
    setCity("");
  }

  return (
    <form ref={form} action="/properties#property-results" method="get" className="retreat-filters" role="search" aria-label="تصفية نماذج الإقامة">
      <input type="hidden" name="category" value={category} />
      <div className="retreat-filter-fields">
        <label>
          <span>المحافظة</span>
          <select className="input" name="governorate" value={governorate} aria-invalid={Boolean(errors.governorate)} onChange={(event) => {
            setGovernorate(event.target.value);
            setCity("");
          }}>
            <option value="">كل المحافظات</option>
            {options.areas.map((area) => <option key={area.governorate}>{area.governorate}</option>)}
          </select>
        </label>
        <label>
          <span>المنطقة</span>
          <select className="input" name="city" value={city} aria-invalid={Boolean(errors.city)} onChange={(event) => setCity(event.target.value)}>
            <option value="">كل المناطق</option>
            {availableCities.map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
        <label className="retreat-guests-field">
          <span>عدد الضيوف</span>
          <select className="input" name="guests" defaultValue={values.guests} aria-invalid={Boolean(errors.guests)}>
            <option value="">أي عدد</option>
            {guestOptions.map((count) => <option key={count} value={count}>{formatNumber(count)} فأكثر</option>)}
          </select>
        </label>
        <fieldset className="retreat-price-fields">
          <legend>السعر الليلي بالدولار</legend>
          <div>
            <input className="input" name="priceMin" type="number" min="0" step="1" inputMode="numeric" placeholder="من" aria-label="أدنى سعر ليلي بالدولار" aria-invalid={Boolean(errors.price)} defaultValue={values.priceMin} />
            <input className="input" name="priceMax" type="number" min="0" step="1" inputMode="numeric" placeholder="إلى" aria-label="أعلى سعر ليلي بالدولار" aria-invalid={Boolean(errors.price)} defaultValue={values.priceMax} />
          </div>
        </fieldset>
      </div>
      <div className="retreat-filter-bottom">
        <fieldset className="retreat-feature-fields" aria-invalid={Boolean(errors.amenities)}>
          <legend>المرافق</legend>
          <div>
            {features.map(({ key, label }) => (
              <label key={key}>
                <input type="checkbox" name="amenity" value={key} defaultChecked={values.amenities.includes(key)} />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="retreat-filter-actions">
          <Button type="submit">عرض النتائج <span aria-hidden="true">←</span></Button>
          <Link href={resetHref} onClick={reset} scroll={false}>مسح الفلاتر</Link>
        </div>
      </div>
    </form>
  );
}
