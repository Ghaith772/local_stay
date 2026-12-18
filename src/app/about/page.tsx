import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { cityBySlug } from "@/lib/cities";
import { categoryLinks, contactLink } from "@/lib/nav";

export const metadata: Metadata = {
  title: "من نحن",
  description: "تعرّف على Local Stay وتصفّح نماذج الإقامة المفروشة في المدن السورية.",
};

const audiences = [
  { title: "المقيمون", description: "لمن يستكشف سكنًا مفروشًا في مدينة سورية للعمل أو الدراسة أو الزيارة." },
  { title: "المغتربون", description: "لمن يخطّط لزيارة الأهل ويريد التعرّف على الأحياء وخيارات الإقامة قبل السفر." },
  { title: "زوّار سوريا", description: "لمن يستكشف وجهة جديدة ويقارن بين المواقع والسعة والمرافق." },
];

export default function AboutPage() {
  const damascus = cityBySlug("damascus");

  return (
    <Container className="support-shell about-shell">
      <section className="about-hero" aria-labelledby="about-title">
        <div className="about-hero-copy">
          <p className="support-annotation">عن Local Stay</p>
          <h1 id="about-title">بيتك وين ما كنت</h1>
          <p>من ضيافة البيوت السورية إلى تفاصيل أحيائها، صُمّمت <bdi className="whitespace-nowrap">Local Stay</bdi> لتسهيل استكشاف الإقامات المفروشة داخل سوريا، بواجهة عربية تبدأ من المدينة التي ترغب في زيارتها.</p>
          <Button href="/#cities">استكشف المدن <span aria-hidden="true">←</span></Button>
        </div>
        {damascus ? (
          <figure className="about-photo">
            <Image src={damascus.image} alt={damascus.imageAlt} fill sizes="(min-width: 80rem) 585px, (min-width: 48rem) 46vw, 93vw" loading="eager" fetchPriority="high" className="support-cover" />
            <figcaption>
              <span>{damascus.subtitle}</span>
              <span dir="ltr"><a href={damascus.credit.source}>{damascus.credit.author}</a> · <a href={damascus.credit.licenseUrl}>{damascus.credit.license}</a></span>
            </figcaption>
          </figure>
        ) : null}
      </section>

      <section className="about-capabilities" aria-labelledby="about-capabilities-title">
        <div className="support-heading">
          <h2 id="about-capabilities-title">ما يمكنك تصفّحه اليوم</h2>
          <p>تصفّح صفحات المدن وصفِّ نماذج الإقامة حسب الموقع والسعة والسعر ونوع الإيجار. تتيح لك التفاصيل مقارنة المرافق والأسعار التوضيحية.</p>
        </div>
        <ul className="about-categories">
          {categoryLinks.map((category) => (
            <li key={category.id}>
              <Link href={category.href}>
                <span><strong>{category.label}</strong><small>{category.id === "apartments" ? "نماذج متاحة للتصفّح" : "غير متاح حالياً"}</small></span>
                <span aria-hidden="true">←</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="about-audiences" aria-labelledby="about-audiences-title">
        <h2 id="about-audiences-title">لمن صُمّمت Local Stay؟</h2>
        <ul>
          {audiences.map(({ title, description }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="about-contact">
        <p>هل لديك سؤال عن استخدام المنصة؟</p>
        <Button href={contactLink.href} variant="outline">{contactLink.label}</Button>
      </div>
    </Container>
  );
}
