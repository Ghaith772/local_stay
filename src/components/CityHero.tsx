import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { apartmentsHref, emptyApartmentFilters, formatNumber } from "@/lib/apartments";
import type { CityConfig } from "@/lib/cities";

export function CityHero({ city, count }: { city: CityConfig; count: number }) {
  const listingsHref = apartmentsHref({ ...emptyApartmentFilters(), governorate: city.governorate });

  return (
    <section className="city-hero" aria-labelledby="city-title">
      <Container>
        <nav className="city-breadcrumb" aria-label="مسار التنقل">
          <ol>
            <li><Link href="/">الرئيسية</Link></li>
            <li><Link href="/#cities">المدن</Link></li>
            <li><span aria-current="page">{city.governorate}</span></li>
          </ol>
        </nav>
        <div className="city-hero-scene">
          <Image
            src={city.heroImage ?? city.image}
            alt={city.heroAlt ?? city.imageAlt}
            fill
            preload
            sizes="(min-width: 80rem) 1200px, 93vw"
            className="city-hero-photo"
          />
          <div className="city-hero-content">
            <div className="city-hero-copy">
              <h1 id="city-title">{city.governorate}</h1>
              <p className="city-hero-headline">{city.headline}</p>
              <p className="city-hero-description">{city.description}</p>
              <div className="city-hero-actions">
                <Button href="#city-properties" className="city-hero-discover">استكشف الإقامات <span aria-hidden="true">↓</span></Button>
                <Link href={listingsHref} className="city-hero-catalog">البحث في الكتالوج <span aria-hidden="true">←</span></Link>
              </div>
            </div>
            <div className="city-hero-count">
              <strong>{formatNumber(count)}</strong>
              <span>نماذج إقامة في المحافظة</span>
              <span className="city-hero-count-note">بيانات الكتالوج التجريبي</span>
            </div>
          </div>
        </div>
        {city.heroCredit ? (
          <p className="city-hero-credit">
            جامع خالد بن الوليد، صورة أرشيفية · <a href={city.heroCredit.source}>{city.heroCredit.author}</a>
            {" · "}<a href="https://creativecommons.org/licenses/by-sa/4.0/"><bdi>CC BY-SA 4.0</bdi></a>
            {" · عُدّل الحجم والاقتطاع"}
          </p>
        ) : null}
        <div className="city-theme-divider" aria-hidden="true">
          {city.theme === "latakia" ? (
            <svg className="city-wave" viewBox="0 0 1200 12" preserveAspectRatio="none" fill="none">
              <path d="M0 6 Q25 0 50 6 T100 6 T150 6 T200 6 T250 6 T300 6 T350 6 T400 6 T450 6 T500 6 T550 6 T600 6 T650 6 T700 6 T750 6 T800 6 T850 6 T900 6 T950 6 T1000 6 T1050 6 T1100 6 T1150 6 T1200 6" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
