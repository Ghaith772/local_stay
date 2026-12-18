import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { PropertyIcon } from "@/components/PropertyInformation";
import { RetreatFilters } from "@/components/RetreatFilters";
import { formatGuests, formatNumber } from "@/lib/apartments";
import { categoryLinks } from "@/lib/nav";
import { retreatContent, retreatLabel } from "@/lib/retreat-content";
import {
  filterRetreats,
  retreatCatalogHref,
  retreatFilterOptions,
  retreatPropertyHref,
  type RetreatFilters as FilterValues,
  type RetreatSearch,
} from "@/lib/retreat-search";
import { retreatAmenities, retreatFeatures, retreatListings, type RetreatCategory, type RetreatListing } from "@/lib/retreats";

function RetreatMotif() {
  return <div className="retreat-motif" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>;
}

function RetreatCard({ listing, filters }: { listing: RetreatListing; filters: FilterValues }) {
  return (
    <article className="retreat-card">
      <Link href={retreatPropertyHref(listing.id, filters)} aria-label={`تفاصيل نموذج ${listing.title}`}>
        <div className="retreat-card-media">
          <Image
            src={listing.images[0]}
            alt=""
            fill
            sizes="(min-width: 80rem) 390px, (min-width: 64rem) 31vw, (min-width: 42rem) 47vw, 94vw"
          />
          <Badge className="retreat-card-badge">نموذج توضيحي</Badge>
        </div>
        <div className="retreat-card-copy">
          <p className="retreat-location"><PropertyIcon name="pin" /> {listing.city}، {listing.governorate}</p>
          <h3>{listing.title}</h3>
          <p className="retreat-card-guests"><PropertyIcon name="guests" /> {formatGuests(listing.guests)}</p>
          <ul className="retreat-card-features" aria-label="المرافق">
            {listing.features.map((feature) => <li key={feature}>{retreatAmenities[feature]}</li>)}
          </ul>
          <div className="retreat-card-footer">
            <span><strong>{formatNumber(listing.pricePerNight)}</strong> دولاراً / الليلة</span>
            <span className="retreat-card-arrow" aria-hidden="true">←</span>
          </div>
        </div>
      </Link>
    </article>
  );
}

export function RetreatCatalog({ category, search }: { category: RetreatCategory; search: RetreatSearch }) {
  const content = retreatContent[category];
  const label = retreatLabel(category);
  const matches = filterRetreats(category, search);
  const resetHref = `${retreatCatalogHref(category)}#property-results`;
  const errors = Object.values(search.errors);
  const assetPath = `/images/retreats/${category}`;

  return (
    <div className="retreat-catalog" data-retreat-theme={category}>
      <Container className="retreat-shell">
        <nav className="catalog-breadcrumb retreat-breadcrumb" aria-label="مسار التنقل">
          <ol>
            <li><Link href="/">الرئيسية</Link></li>
            <li><Link href="/properties">العقارات</Link></li>
            <li aria-current="page">{label}</li>
          </ol>
        </nav>

        <section className="retreat-hero" aria-labelledby="retreat-title">
          <figure className="retreat-hero-media">
            <Image src={`${assetPath}/hero.webp`} alt="" fill preload sizes={category === "chalets" ? "(min-width: 80rem) 1200px, 94vw" : "(min-width: 80rem) 690px, (min-width: 48rem) 55vw, 94vw"} />
            <figcaption className="retreat-photo-label">صورة توضيحية</figcaption>
          </figure>
          <RetreatMotif />
          <div className="retreat-hero-copy">
            <p className="retreat-hero-category">{label}</p>
            <h1 id="retreat-title">{content.heroTitle}</h1>
            <p className="retreat-hero-description">{content.heroDescription}</p>
            <a href="#property-results" className="btn-primary retreat-hero-link">تصفّح {label} <span aria-hidden="true">↓</span></a>
          </div>
        </section>

        <nav className="retreat-category-nav" aria-label="نوع العقار">
          {categoryLinks.map((item) => (
            <Link key={item.id} href={item.href} aria-current={item.id === category ? "page" : undefined}>{item.label}</Link>
          ))}
        </nav>

        <section className="retreat-introduction" aria-labelledby="retreat-intro-title">
          <div>
            <h2 id="retreat-intro-title">{content.introTitle}</h2>
            <p>{content.intro}</p>
          </div>
          <p className="retreat-demo-note"><PropertyIcon name="info" /> الإقامات والأسعار والصور توضيحية.</p>
        </section>

        <section id="property-results" className="retreat-results" aria-labelledby="retreat-results-title">
          <div className="retreat-results-heading">
            <h2 id="retreat-results-title">ابحث في {label}</h2>
            <p className="retreat-count" role="status"><strong>{formatNumber(matches.length)}</strong> من {formatNumber(retreatListings[category].length)} نماذج</p>
          </div>
          <RetreatFilters
            key={JSON.stringify(search)}
            category={category}
            options={retreatFilterOptions(category)}
            features={retreatFeatures[category].map((key) => ({ key, label: retreatAmenities[key] }))}
            search={search}
            resetHref={resetHref}
          />
          {errors.length ? (
            <div className="retreat-validation" role="alert">
              <h3>راجع الفلاتر المختارة</h3>
              <ul>{errors.map((error) => <li key={error}>{error}</li>)}</ul>
            </div>
          ) : null}
          {matches.length ? (
            <div className="retreat-grid">
              {matches.map((listing) => <RetreatCard key={listing.id} listing={listing} filters={search.values} />)}
            </div>
          ) : (
            <div className="retreat-empty">
              <RetreatMotif />
              <h3>لا توجد إقامات مطابقة</h3>
              <p>جرّب توسيع نطاق السعر، أو اختر منطقة أو مرافق أخرى.</p>
              <Button href={resetHref}>عرض كل النماذج <span aria-hidden="true">←</span></Button>
            </div>
          )}
        </section>

        <section className="retreat-editorial" aria-labelledby="retreat-editorial-title">
          <figure className="retreat-editorial-media">
            <Image src={`${assetPath}/editorial.webp`} alt={content.editorialAlt} fill sizes="(min-width: 80rem) 570px, (min-width: 48rem) 46vw, 94vw" />
            <figcaption className="retreat-photo-label">صورة توضيحية</figcaption>
          </figure>
          <div className="retreat-editorial-copy">
            <RetreatMotif />
            <h2 id="retreat-editorial-title">{content.editorialTitle}</h2>
            <p>{content.editorial}</p>
          </div>
        </section>
      </Container>
    </div>
  );
}
