import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";
import { CategoryCard } from "@/components/CategoryCard";
import { CityCard } from "@/components/CityCard";
import { Container } from "@/components/Container";
import { ApartmentCard } from "@/components/ApartmentCard";
import { HomeMotion } from "@/components/HomeMotion";
import { HomeSearch } from "@/components/HomeSearch";
import { apartments, apartmentsHref, emptyApartmentFilters, groupApartments } from "@/lib/apartments";
import { categories } from "@/lib/categories";
import { homeCities, homeImages } from "@/lib/home-content";
import { cityHref } from "@/lib/cities";

const stayPreviews = groupApartments(apartments).featured;
const featuredStays = stayPreviews
  .filter((stay, index) => stayPreviews.findIndex((option) => option.governorate === stay.governorate) === index)
  .slice(0, 3);

const steps = [
  {
    title: "اختر وجهتك",
    description: "استكشف المحافظات، أو اختر موقعك مباشرة من شريط البحث.",
    icon: "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  },
  {
    title: "ضيّق البحث",
    description: "حدّد عدد الضيوف والتواريخ، ثم صفِّ النتائج بالسعر أو نوع الإيجار.",
    icon: "M4 6h16M4 12h16M4 18h16 M8 4v4m8 2v4m-6 2v4",
  },
  {
    title: "تصفّح التفاصيل",
    description: "قارن السعة والمرافق والسعر التوضيحي لكل نموذج.",
    icon: "M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z M9 8h6m-6 4h6m-6 4h4",
  },
];

export default function HomePage() {
  const filters = emptyApartmentFilters();
  const browseHref = apartmentsHref(filters);

  return (
    <HomeMotion>
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-hero-scene">
          <Image
            src={homeImages.hero}
            alt=""
            fill
            preload
            sizes="100vw"
            className="home-hero-image"
          />
          <Container className="home-hero-inner">
            <div className="home-hero-copy">
              <p className="home-hero-eyebrow home-hero-enter">إقامات مفروشة في سوريا</p>
              <h1 id="home-title" className="home-hero-enter">بيتك وين ما كنت</h1>
              <p className="home-hero-description home-hero-enter">
                من حارات دمشق إلى ساحل اللاذقية، استكشف خيارات الإقامة حسب وجهتك ومدة زيارتك.
              </p>
            </div>
            <p className="home-hero-caption">مشهد توضيحي مستوحى من البيت الدمشقي</p>
          </Container>
        </div>
        <Container className="home-search-container">
          <HomeSearch />
        </Container>
      </section>

      <section id="cities" className="home-section" aria-labelledby="home-cities-title">
        <Container>
          <div className="home-section-heading" data-home-reveal="">
            <h2 id="home-cities-title">استكشف المدن السورية</h2>
            <p>اختر وجهتك لتصفّح نماذج الإقامة في محافظتها.</p>
          </div>
          <div className="home-city-grid">
            {homeCities.map(({ governorate, slug, ...city }) => (
              <CityCard key={governorate} {...city} title={governorate} href={cityHref(slug)} />
            ))}
          </div>
          <details className="home-photo-credits">
            <summary>مصادر صور المدن</summary>
            <ul>
              {homeCities.map(({ governorate, credit }) => credit ? (
                <li key={governorate}>
                  <span>{governorate} · </span>
                  <a href={credit.source}>{credit.author}</a>
                  <span> · </span>
                  <a href={credit.licenseUrl}><bdi>{credit.license}</bdi></a>
                </li>
              ) : null)}
            </ul>
            <p>عُدّل حجم الصور واقتُصّت للعرض.</p>
          </details>
        </Container>
      </section>

      <section id="categories" className="home-section home-categories" aria-labelledby="home-categories-title">
        <Container>
          <div className="home-section-heading" data-home-reveal="">
            <h2 id="home-categories-title">تصفّح حسب نوع العقار</h2>
            <p>صور الأقسام توضيحية.</p>
          </div>
          <div className="home-category-grid">
            {categories.map((category) => <CategoryCard key={category.id} {...category} />)}
          </div>
        </Container>
      </section>

      <section id="featured-stays" className="home-section home-featured" aria-labelledby="home-featured-title">
        <Container>
          <div className="home-section-heading home-section-heading-row" data-home-reveal="">
            <div>
              <h2 id="home-featured-title">إقامات مختارة للتصفّح</h2>
              <p>نماذج وأسعار توضيحية للتعرّف على الخيارات المعروضة.</p>
            </div>
            <Link href={browseHref} className="home-text-link">جميع النماذج <span aria-hidden="true">←</span></Link>
          </div>
          <div className="home-stay-grid">
            {featuredStays.map((stay) => (
              <ApartmentCard key={stay.id} apartment={stay} />
            ))}
          </div>
        </Container>
      </section>

      <section id="how-it-works" className="home-section home-guide" aria-labelledby="home-guide-title">
        <Container>
          <div className="home-guide-panel" data-home-reveal="">
            <div className="home-guide-intro">
              <span className="home-guide-ornament" aria-hidden="true" />
              <h2 id="home-guide-title">كيف تجد إقامتك؟</h2>
              <Button href={browseHref} variant="outline">تصفّح النماذج</Button>
            </div>
            <ol className="home-guide-list">
              {steps.map((step) => (
                <li key={step.title}>
                  <span className="home-guide-icon" aria-hidden="true">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d={step.icon} />
                    </svg>
                  </span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>
    </HomeMotion>
  );
}
