"use client";

import { useRouter } from "next/navigation";
import { useId, useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import {
  apartmentCategory,
  apartmentsHref,
  emptyApartmentFilters,
  formatNumber,
  locations,
  rentTypes,
  rentTypeLabels,
  type ApartmentFilterKey,
  type ApartmentFilterValues,
} from "@/lib/apartments";

const guestOptions = ["1", "2", "3", "4", "5", "6", "8", "10"];
const bedroomOptions = ["1", "2", "3", "4"];
const fields: ApartmentFilterKey[] = [
  "governorate", "city", "checkIn", "checkOut", "guests", "bedrooms", "priceMin", "priceMax", "rentType",
];

function SelectField({ label, name, defaultValue, children }: {
  label: string;
  name: string;
  defaultValue: string;
  children: ReactNode;
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-ink">{label}</label>
      <select id={id} name={name} defaultValue={defaultValue} className="input">{children}</select>
    </div>
  );
}

type ApartmentFiltersProps = {
  values: ApartmentFilterValues;
  context?: { path: string; governorate: string };
};

export function ApartmentFilters({ values, context }: ApartmentFiltersProps) {
  const router = useRouter();
  const panelId = useId();
  const [expanded, setExpanded] = useState(false);
  const clearHref = context ? `${context.path}#city-properties` : apartmentsHref(emptyApartmentFilters());
  const areas = context ? locations.filter((area) => area.governorate === context.governorate) : locations;
  const activeCount = fields.filter((key) => values[key]).length;

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next = emptyApartmentFilters();
    next.apartment = values.apartment;
    for (const key of fields) next[key] = String(data.get(key) ?? "").trim();
    const href = apartmentsHref(next, next.apartment || undefined);
    const query = href.slice(href.indexOf("?"));
    router.push(context ? `${context.path}${query}#city-properties` : href);
  }

  return (
    <div className={context ? "stay-filters stay-filters-city" : "stay-filters stay-filters-catalog"}>
      {!context ? (
        <button type="button" className="stay-filter-toggle" aria-expanded={expanded} aria-controls={panelId} onClick={() => setExpanded(!expanded)}>
          <span>تصفية النتائج {activeCount ? <small>{formatNumber(activeCount)} محددة</small> : null}</span>
          <span aria-hidden="true">{expanded ? "−" : "+"}</span>
        </button>
      ) : null}
      <form id={panelId} key={apartmentsHref(values, values.apartment || undefined)} data-expanded={expanded} className="listing-filters" method="get" action={context?.path ?? "/properties"} onSubmit={onSubmit}>
        <input type="hidden" name="category" value={apartmentCategory} />
        {values.apartment ? <input type="hidden" name="apartment" value={values.apartment} /> : null}
        {!context ? <h2 className="stay-filter-heading">تصفية النتائج</h2> : null}

        <div className="stay-filter-groups">
          <fieldset>
            <legend>الموقع</legend>
            <div className="stay-filter-fields">
              {context ? (
                <div>
                  <Input label="المحافظة" value={context.governorate} readOnly />
                  <input type="hidden" name="governorate" value={context.governorate} />
                </div>
              ) : (
                <SelectField label="المحافظة" name="governorate" defaultValue={values.governorate}>
                  <option value="">كل المحافظات</option>
                  {locations.map(({ governorate }) => <option key={governorate} value={governorate}>{governorate}</option>)}
                </SelectField>
              )}
              <SelectField label={context ? "المنطقة" : "المدينة أو المنطقة"} name="city" defaultValue={values.city}>
                <option value="">كل المناطق</option>
                {areas.map((area) => (
                  <optgroup key={area.governorate} label={area.governorate}>
                    {area.cities.map((city) => <option key={city} value={city}>{city}</option>)}
                  </optgroup>
                ))}
              </SelectField>
            </div>
          </fieldset>

          <fieldset>
            <legend>تفاصيل الإقامة</legend>
            <div className="stay-filter-fields">
              <Input label="تاريخ الوصول" name="checkIn" type="date" defaultValue={values.checkIn} />
              <Input label="تاريخ المغادرة" name="checkOut" type="date" defaultValue={values.checkOut} />
              <SelectField label="عدد الضيوف" name="guests" defaultValue={values.guests}>
                <option value="">أي عدد</option>
                {guestOptions.map((count) => <option key={count} value={count}>{formatNumber(Number(count))} فأكثر</option>)}
              </SelectField>
              <SelectField label="عدد غرف النوم" name="bedrooms" defaultValue={values.bedrooms}>
                <option value="">أي عدد</option>
                {bedroomOptions.map((count) => <option key={count} value={count}>{formatNumber(Number(count))} فأكثر</option>)}
              </SelectField>
              <SelectField label="نوع الإيجار" name="rentType" defaultValue={values.rentType}>
                <option value="">كل الأنواع</option>
                {rentTypes.map((type) => <option key={type} value={type}>{rentTypeLabels[type]}</option>)}
              </SelectField>
            </div>
          </fieldset>

          <fieldset>
            <legend>السعر الليلي بالدولار</legend>
            <div className="stay-filter-fields">
              <Input label="الحد الأدنى" name="priceMin" type="number" inputMode="numeric" min={0} step={1} placeholder="من" defaultValue={values.priceMin} />
              <Input label="الحد الأعلى" name="priceMax" type="number" inputMode="numeric" min={0} step={1} placeholder="إلى" defaultValue={values.priceMax} />
            </div>
          </fieldset>
        </div>

        <div className="stay-filter-actions">
          <Button type="submit">تطبيق التصفية</Button>
          <Button href={clearHref} variant="outline">مسح التصفية</Button>
        </div>
      </form>
    </div>
  );
}
