import Link from "next/link";
import {
  formatBathrooms,
  formatBedrooms,
  formatGuests,
  formatLocation,
  formatNumber,
  formatRentTypes,
  type PropertyStay,
} from "@/lib/apartments";

const icons = {
  pin: "M20 10c0 5-8 10-8 10s-8-5-8-10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  guests: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-3.87M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm4-4a4 4 0 0 1 0 8",
  bed: "M3 7v14m18-9v9M3 18h18M3 15v-3h14a4 4 0 0 1 4 4v2M6 12V9h5v3",
  bath: "M3 12h18l-1.6 5a2 2 0 0 1-2 1.5H6.6a2 2 0 0 1-2-1.5ZM7 18.5V21m10-2.5V21M6 12V6a3 3 0 0 1 6 0v1",
  check: "m5 12 4 4L19 6",
  info: "M12 11v6m0-10h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z",
} as const;

export function PropertyIcon({ name }: { name: keyof typeof icons }) {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
      <path d={icons[name]} />
    </svg>
  );
}

export function PropertyBreadcrumbs({ title, listingsHref, categoryLabel = "الشقق والمنازل" }: { title: string; listingsHref: string; categoryLabel?: string }) {
  return (
    <nav className="catalog-breadcrumb property-breadcrumb" aria-label="مسار التنقل">
      <ol>
        <li><Link href="/">الرئيسية</Link></li>
        <li><Link href={listingsHref}>{categoryLabel}</Link></li>
        <li aria-current="page">{title}</li>
      </ol>
    </nav>
  );
}

export function PropertyOverview({ property }: { property: PropertyStay }) {
  const facts = [
    { label: "سعة الضيوف", value: formatGuests(property.guests), icon: "guests" },
    { label: "غرف النوم", value: formatBedrooms(property.bedrooms), icon: "bed" },
    { label: "الحمّامات", value: formatBathrooms(property.bathrooms), icon: "bath" },
  ] as const;

  return (
    <section className="property-overview" aria-labelledby="property-overview-title">
      <h2 id="property-overview-title">عن الإقامة</h2>
      <p>{property.description}</p>
      <dl className="property-facts">
        {facts.map(({ label, value, icon }) => (
          <div key={icon}>
            <dt><PropertyIcon name={icon} /> <span>{label}</span></dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function PropertyAmenities({ amenities }: { amenities: PropertyStay["amenities"] }) {
  if (!amenities.length) return null;

  return (
    <section className="property-amenities" aria-labelledby="property-amenities-title">
      <h2 id="property-amenities-title">مرافق الإقامة</h2>
      <ul>
        {amenities.map((amenity) => (
          <li key={amenity}><span><PropertyIcon name="check" /></span>{amenity}</li>
        ))}
      </ul>
    </section>
  );
}

export function PropertyLocation({ property, cityHref }: { property: PropertyStay; cityHref?: string }) {
  return (
    <section className="property-location" aria-labelledby="property-location-title">
      <span className="property-location-icon"><PropertyIcon name="pin" /></span>
      <div>
        <h2 id="property-location-title">موقع الإقامة</h2>
        <p>{formatLocation(property)}</p>
        {cityHref ? <Link href={cityHref}>تصفّح إقامات {property.governorate} <span aria-hidden="true">←</span></Link> : null}
      </div>
    </section>
  );
}

export function PropertyStaySummary({ property, listingsHref }: { property: PropertyStay; listingsHref: string }) {
  return (
    <aside className="property-summary" aria-labelledby="property-summary-title">
      <h2 id="property-summary-title">ملخّص الإقامة</h2>
      <p className="property-price-caption">سعر ليلي توضيحي</p>
      <p className="property-price"><strong>{formatNumber(property.pricePerNight)}</strong> دولاراً / الليلة</p>
      <dl>
        <div><dt>سعة الإقامة</dt><dd>{formatGuests(property.guests)}</dd></div>
        <div><dt>أنواع الإيجار</dt><dd>{formatRentTypes(property.rentTypes)}</dd></div>
      </dl>
      <p className="property-booking-note">الحجز والتحقّق من التوفّر غير متاحَين حالياً.</p>
      <Link href={listingsHref} className="property-return">العودة إلى قائمة الإقامات <span aria-hidden="true">←</span></Link>
    </aside>
  );
}
