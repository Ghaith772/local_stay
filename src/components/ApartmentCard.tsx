import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import {
  formatBathrooms,
  formatBedrooms,
  formatGuests,
  formatLocation,
  formatNightlyPrice,
  formatNumber,
  type Apartment,
} from "@/lib/apartments";
const artClass = ["listing-art", "listing-art listing-art-b", "listing-art listing-art-c"];

function artVariant(id: string): number {
  return id.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0) % artClass.length;
}

function ApartmentArt({ apartment }: { apartment: Apartment }) {
  return (
    <div className="media-frame" role="img" aria-label={`رسم توضيحي لنموذج ${apartment.title}`}>
      <div className={artClass[artVariant(apartment.id)]} aria-hidden="true">
        <svg viewBox="0 0 80 64" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
          <path d="M8 28 40 8l32 20v28H8V28z" />
          <path d="M32 56V36h16v20" />
          <path d="M18 34h8v8h-8zM54 34h8v8h-8z" />
        </svg>
      </div>
    </div>
  );
}

export function ApartmentCard({ apartment, href }: { apartment: Apartment; href: string }) {
  const amenities = apartment.amenities.slice(0, 3);

  return (
    <Card className="property-card">
      <ApartmentArt apartment={apartment} />
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl">{apartment.title}</h3>
          <Badge>نموذج</Badge>
        </div>
        <p className="text-lg font-bold text-terracotta">{formatNightlyPrice(apartment.pricePerNight)}</p>
        <p className="leading-7 text-ink/80">{formatLocation(apartment)}</p>
        <p className="text-sm leading-7 text-ink/80">
          {formatGuests(apartment.guests)}
          <span aria-hidden="true"> · </span>
          {formatBedrooms(apartment.bedrooms)}
          <span aria-hidden="true"> · </span>
          {formatBathrooms(apartment.bathrooms)}
        </p>
        <ul className="flex flex-wrap gap-2">
          {amenities.map((amenity) => (
            <li key={amenity} className="hero-pill">
              {amenity}
            </li>
          ))}
          {apartment.amenities.length > amenities.length ? (
            <li className="hero-pill">+{formatNumber(apartment.amenities.length - amenities.length)}</li>
          ) : null}
        </ul>
      </div>
      <Button href={href} variant="outline" className="w-full">
        عرض التفاصيل
      </Button>
    </Card>
  );
}
