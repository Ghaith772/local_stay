import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CityAboutSection } from "@/components/CityAboutSection";
import { CityHero } from "@/components/CityHero";
import { CityPropertySection } from "@/components/CityPropertySection";
import { CityThemeWrapper } from "@/components/CityThemeWrapper";
import { apartments, filterApartments } from "@/lib/apartments";
import { cities, cityBySlug, cityHref, parseCitySearch } from "@/lib/cities";

type CityPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return cities.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: CityPageProps): Promise<Metadata> {
  const city = cityBySlug((await params).slug);
  if (!city) notFound();
  return {
    title: `إقامات في ${city.governorate}`,
    description: city.description,
    alternates: { canonical: cityHref(city.slug) },
  };
}

export default async function CityPage({ params, searchParams }: CityPageProps) {
  const city = cityBySlug((await params).slug);
  if (!city) notFound();

  const search = parseCitySearch(city, await searchParams);
  const cityApartments = apartments.filter((apartment) => apartment.governorate === city.governorate);
  const matches = filterApartments(cityApartments, search);

  return (
    <CityThemeWrapper city={city}>
      <CityHero city={city} count={cityApartments.length} />
      <CityPropertySection city={city} matches={matches} total={cityApartments.length} search={search} />
      <CityAboutSection city={city} otherCities={cities.filter((other) => other.slug !== city.slug)} />
    </CityThemeWrapper>
  );
}
