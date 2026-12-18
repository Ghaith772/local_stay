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
import { retreatLabel } from "@/lib/retreat-content";
import { parseRetreatSearch, retreatCatalogHref, retreatPropertyHref } from "@/lib/retreat-search";
import { retreatById } from "@/lib/retreats";

type PropertyPageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: PropertyPageProps): Promise<Metadata> {
  const { id } = await params;
  const retreat = retreatById(id);
  const property = apartmentById(id) ?? retreat;
  if (!property) return { title: "الإقامة غير موجودة" };

  return {
    title: property.title,
    description: property.description,
    alternates: { canonical: retreat ? retreatPropertyHref(id) : apartmentHref(id) },
  };
}

export default async function PropertyPage({ params, searchParams }: PropertyPageProps) {
  const { id } = await params;
  const retreat = retreatById(id);
  const property = apartmentById(id) ?? retreat;
  if (!property) notFound();

  const rawSearch = await searchParams;
  const catalogHref = retreat
    ? retreatCatalogHref(retreat.category, parseRetreatSearch(retreat.category, rawSearch).values)
    : apartmentsHref(parseApartmentSearch(rawSearch).values);
  const listingsHref = `${catalogHref}#property-results`;
  const city = cities.find(({ governorate }) => governorate === property.governorate);

  return (
    <article className="property-page" data-city-theme={retreat ? undefined : city?.theme ?? "brand"} data-retreat-theme={retreat?.category}>
      <Container className="property-shell">
        <PropertyBreadcrumbs title={property.title} listingsHref={listingsHref} categoryLabel={retreat ? retreatLabel(retreat.category) : undefined} />
        <header className="property-heading">
          <Badge className="property-demo">إقامة توضيحية</Badge>
          <h1>{property.title}</h1>
          <p><PropertyIcon name="pin" /> {formatLocation(property)}</p>
        </header>

        <PropertyGallery key={id} images={retreat?.images ?? apartmentGallery(id)} subject={retreat ? "نموذج الإقامة" : undefined} />

        <div className="property-content">
          <PropertyOverview property={property} />
          <div className="property-summary-slot">
            <PropertyStaySummary property={property} listingsHref={listingsHref} />
          </div>
          <div className="property-extra">
            <PropertyAmenities amenities={property.amenities} />
            <PropertyLocation property={property} cityHref={city ? cityHref(city.slug) : undefined} />
          </div>
        </div>
      </Container>
    </article>
  );
}
