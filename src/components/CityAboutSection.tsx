import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { cityHref, type CityConfig } from "@/lib/cities";

export function CityAboutSection({ city, otherCities }: { city: CityConfig; otherCities: CityConfig[] }) {
  return (
    <section className="city-about" aria-labelledby="city-about-title">
      <Container>
        <div className="city-about-grid">
          <figure className="city-about-figure">
            <div className="city-about-image">
              <Image src={city.image} alt={city.imageAlt} fill sizes="(min-width: 80rem) 500px, (min-width: 48rem) 45vw, 100vw" />
            </div>
            <figcaption>{city.subtitle}</figcaption>
          </figure>
          <div className="city-about-copy">
            <h2 id="city-about-title">{city.aboutTitle}</h2>
            <p>{city.about}</p>
            <p className="city-image-credit">
              الصورة بعد تعديل الحجم والاقتطاع — <a href={city.credit.source}>{city.credit.author}</a>
              {" · "}<a href={city.credit.licenseUrl}><bdi>{city.credit.license}</bdi></a>
            </p>
          </div>
        </div>
        <nav className="city-other-links" aria-label="استكشف محافظات أخرى">
          <p>وجهتك التالية</p>
          <ul>
            {otherCities.map((other) => (
              <li key={other.slug}><Link href={cityHref(other.slug)}>{other.governorate}<span aria-hidden="true">←</span></Link></li>
            ))}
          </ul>
        </nav>
      </Container>
    </section>
  );
}
