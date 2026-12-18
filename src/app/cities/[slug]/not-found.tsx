import { Button } from "@/components/Button";
import { Section } from "@/components/Section";

export default function CityNotFound() {
  return (
    <Section>
      <div className="city-not-found">
        <h1>المدينة غير موجودة</h1>
        <p>اختر محافظة من وجهات Local Stay المتاحة.</p>
        <Button href="/#cities">استكشف المدن</Button>
      </div>
    </Section>
  );
}
