import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/Badge";
import { apartmentImage } from "@/lib/apartment-images";
import {
  apartmentHref,
  formatBathrooms,
  formatBedrooms,
  formatGuests,
  formatLocation,
  formatNightlyPrice,
  formatRentTypes,
  type Apartment,
  type ApartmentFilterValues,
} from "@/lib/apartments";

export function ApartmentCard({
  apartment,
  filters,
  sizes = "(min-width: 80rem) 400px, (min-width: 48rem) 44vw, 94vw",
}: { apartment: Apartment; filters?: ApartmentFilterValues; sizes?: string }) {
  const image = apartmentImage(apartment.id);

  return (
    <article className="home-stay-card" data-home-reveal="">
      <Link href={apartmentHref(apartment.id, filters)} className="home-stay-link" aria-label={`تفاصيل نموذج ${apartment.title}`}>
        <div className="home-stay-media">
          {image ? (
            <Image src={image} alt="" fill sizes={sizes} className="home-card-photo" />
          ) : <span className="stay-image-fallback">الصورة غير متوفرة</span>}
          <Badge className="home-stay-badge">{image ? "نموذج بصورة توضيحية" : "إقامة توضيحية"}</Badge>
        </div>
        <div className="home-stay-copy">
          <p className="home-stay-location">{formatLocation(apartment)}</p>
          <h3>{apartment.title}</h3>
          <p className="home-stay-facts">{formatGuests(apartment.guests)} · {formatBedrooms(apartment.bedrooms)} · {formatBathrooms(apartment.bathrooms)}</p>
          <p className="stay-rent-types">{formatRentTypes(apartment.rentTypes)}</p>
          <div className="home-stay-bottom">
            <strong>{formatNightlyPrice(apartment.pricePerNight)}</strong>
            <span className="stay-details-action">التفاصيل <span aria-hidden="true">←</span></span>
          </div>
        </div>
      </Link>
    </article>
  );
}
