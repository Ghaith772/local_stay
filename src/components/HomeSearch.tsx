"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/Button";
import { apartmentCategory, apartmentsHref, formatNumber, locations, parseApartmentSearch } from "@/lib/apartments";
import { useRouter } from "next/navigation";

const guestOptions = [1, 2, 3, 4, 5, 6, 8, 10];

export function HomeSearch() {
  const router = useRouter();
  const [dateError, setDateError] = useState<string>();

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const { values, errors } = parseApartmentSearch({
      governorate: String(fields.get("governorate") ?? ""),
      checkIn: String(fields.get("checkIn") ?? ""),
      checkOut: String(fields.get("checkOut") ?? ""),
      guests: String(fields.get("guests") ?? ""),
    });

    setDateError(errors.dates);
    if (!errors.dates) router.push(apartmentsHref(values));
  }

  return (
    <form className="home-search" action="/properties" method="get" role="search" aria-label="البحث عن الشقق والمنازل" onSubmit={search}>
      <input type="hidden" name="category" value={apartmentCategory} />
      <div className="home-search-fields">
        <label className="home-search-location">
          <span>المحافظة</span>
          <select className="input" name="governorate" defaultValue="">
            <option value="">كل المحافظات</option>
            {locations.map(({ governorate }) => (
              <option key={governorate} value={governorate}>{governorate}</option>
            ))}
          </select>
        </label>
        <label>
          <span>الوصول</span>
          <input className="input" type="date" name="checkIn" aria-describedby={dateError ? "home-date-error" : "home-date-hint"} aria-invalid={dateError ? true : undefined} onChange={() => setDateError(undefined)} />
        </label>
        <label>
          <span>المغادرة</span>
          <input className="input" type="date" name="checkOut" aria-describedby={dateError ? "home-date-error" : "home-date-hint"} aria-invalid={dateError ? true : undefined} onChange={() => setDateError(undefined)} />
        </label>
        <label className="home-search-guests">
          <span>الضيوف</span>
          <select className="input" name="guests" defaultValue="">
            <option value="">أي عدد</option>
            {guestOptions.map((count) => (
              <option key={count} value={count}>{formatNumber(count)} فأكثر</option>
            ))}
          </select>
        </label>
        <Button type="submit" className="home-search-submit">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6" />
            <path d="m15 15 4.5 4.5" strokeLinecap="round" />
          </svg>
          ابحث عن إقامة
        </Button>
      </div>
      {dateError ? <p id="home-date-error" className="field-error" role="alert">{dateError}</p> : null}
      <p id="home-date-hint" className="home-search-note">البحث في نماذج الشقق والمنازل. التواريخ اختيارية وتحدد مدة الإيجار فقط.</p>
    </form>
  );
}
