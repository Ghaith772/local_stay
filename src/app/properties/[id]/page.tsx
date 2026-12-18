import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Badge } from "@/components/Badge";
import { Container } from "@/components/Container";
import { PropertyGallery } from "@/components/PropertyGallery";
import {
  PropertyAmenities,
  PropertyBreadcrumbs,
  PropertyIcon,
  PropertyLocation,
  PropertyOverview,
  PropertyStaySummary,
} from "@/components/PropertyInformation";
import { apartmentGallery } from "@/lib/apartment-images";
import {
  apartmentById,
  apartmentHref,
  apartmentsHref,
  formatLocation,
  parseApartmentSearch,
} from "@/lib/apartments";
import { cities, cityHref } from "@/lib/cities";

type PropertyPageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: PropertyPageProps): Promise<Metadata> {
  const apartment = apartmentById((await params).id);
  if (!apartment) return { title: "الإقامة غير موجودة" };

  return {
    title: apartment.title,
    description: apartment.description,
    alternates: { canonical: apartmentHref(apartment.id) },
  };
}

export default async function PropertyPage({ params, searchParams }: PropertyPageProps) {
  const apartment = apartmentById((await params).id);
  if (!apartment) notFound();

  const search = parseApartmentSearch(await searchParams);
  const listingsHref = `${apartmentsHref(search.values)}#property-results`;
  const city = cities.find(({ governorate }) => governorate === apartment.governorate);

  return (
    <article className="property-page" data-city-theme={city?.theme ?? "brand"}>
      <Container className="property-shell">
        <PropertyBreadcrumbs title={apartment.title} listingsHref={listingsHref} />
        <header className="property-heading">
          <Badge className="property-demo">إقامة توضيحية</Badge>
          <h1>{apartment.title}</h1>
          <p><PropertyIcon name="pin" /> {formatLocation(apartment)}</p>
        </header>

        <PropertyGallery key={apartment.id} images={apartmentGallery(apartment.id)} />

        <div className="property-content">
          <PropertyOverview apartment={apartment} />
          <div className="property-summary-slot">
            <PropertyStaySummary apartment={apartment} listingsHref={listingsHref} />
          </div>
          <div className="property-extra">
            <PropertyAmenities amenities={apartment.amenities} />
            <PropertyLocation apartment={apartment} cityHref={city ? cityHref(city.slug) : undefined} />
          </div>
        </div>
      </Container>
    </article>
  );
}
