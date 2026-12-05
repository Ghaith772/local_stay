"use client";

import { useRouter } from "next/navigation";
import { useId, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import {
  apartmentsHref,
  emptyApartmentFilters,
  formatNumber,
  locations,
  rentTypeLabels,
  rentTypes,
  type ApartmentFilterKey,
  type ApartmentFilterValues,
} from "@/lib/apartments";

const guestOptions = ["1", "2", "3", "4", "5", "6", "8", "10"];
const bedroomOptions = ["1", "2", "3", "4"];

function SelectField({
  label,
  name,
  defaultValue,
  children,
}: {
  label: string;
  name: string;
  defaultValue: string;
  children: ReactNode;
}) {
  const autoId = useId();

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={autoId} className="text-sm font-medium text-ink">
        {label}
      </label>
      <select id={autoId} name={name} defaultValue={defaultValue} className="input">
        {children}
      </select>
    </div>
  );
}

export function ApartmentFilters({ values }: { values: ApartmentFilterValues }) {
  const router = useRouter();
  const clearHref = apartmentsHref(emptyApartmentFilters());
  const fields: ApartmentFilterKey[] = [
    "governorate",
    "city",
    "checkIn",
    "checkOut",
    "guests",
    "bedrooms",
    "priceMin",
    "priceMax",
    "rentType",
  ];

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next = emptyApartmentFilters();
    next.apartment = values.apartment;
    for (const key of fields) next[key] = String(data.get(key) ?? "").trim();
    router.push(apartmentsHref(next, next.apartment || undefined));
  }

  return (
    <form key={apartmentsHref(values)} className="listing-filters" method="get" action="/properties" onSubmit={onSubmit}>
      <input type="hidden" name="category" value="apartments" />
      {values.apartment ? <input type="hidden" name="apartment" value={values.apartment} /> : null}
      <div>
        <h2 className="text-xl">بحث وتصفية</h2>
        <p className="mt-1 text-sm leading-7 text-ink/80">تُحفظ اختياراتك في رابط الصفحة حتى تبقى النتائج كما حدّدتها.</p>
      </div>
      <div className="listing-filter-grid">
        <SelectField label="المحافظة" name="governorate" defaultValue={values.governorate}>
          <option value="">كل المحافظات</option>
          {locations.map((area) => (
            <option key={area.governorate} value={area.governorate}>
              {area.governorate}
            </option>
          ))}
        </SelectField>

        <SelectField label="المدينة" name="city" defaultValue={values.city}>
          <option value="">كل المدن</option>
          {locations.map((area) => (
            <optgroup key={area.governorate} label={area.governorate}>
              {area.cities.map((city) => (
                <option key={`${area.governorate}-${city}`} value={city}>
                  {city}
                </option>
              ))}
            </optgroup>
          ))}
        </SelectField>

        <Input label="تاريخ الوصول" name="checkIn" type="date" defaultValue={values.checkIn} />
        <Input label="تاريخ المغادرة" name="checkOut" type="date" defaultValue={values.checkOut} />

        <SelectField label="عدد الضيوف" name="guests" defaultValue={values.guests}>
          <option value="">أي عدد</option>
          {guestOptions.map((count) => (
            <option key={count} value={count}>
              {formatNumber(Number(count))} فأكثر
            </option>
          ))}
        </SelectField>

        <SelectField label="عدد غرف النوم" name="bedrooms" defaultValue={values.bedrooms}>
          <option value="">أي عدد</option>
          {bedroomOptions.map((count) => (
            <option key={count} value={count}>
              {formatNumber(Number(count))} فأكثر
            </option>
          ))}
        </SelectField>

        <Input
          label="الحد الأدنى للسعر لليلة"
          name="priceMin"
          type="number"
          inputMode="numeric"
          min={0}
          step={1}
          placeholder="بالدولار"
          defaultValue={values.priceMin}
        />
        <Input
          label="الحد الأعلى للسعر لليلة"
          name="priceMax"
          type="number"
          inputMode="numeric"
          min={0}
          step={1}
          placeholder="بالدولار"
          defaultValue={values.priceMax}
        />

        <SelectField label="نوع الإيجار" name="rentType" defaultValue={values.rentType}>
          <option value="">كل الأنواع</option>
          {rentTypes.map((type) => (
            <option key={type} value={type}>
              {rentTypeLabels[type]}
            </option>
          ))}
        </SelectField>
      </div>
      <div className="flex flex-wrap gap-3">
        <Button type="submit">تطبيق التصفية</Button>
        <Button href={clearHref} variant="outline">
          مسح التصفية
        </Button>
      </div>
    </form>
  );
}
