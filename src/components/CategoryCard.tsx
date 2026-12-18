import Image from "next/image";
import Link from "next/link";
import type { CategoryId } from "@/lib/nav";

export type CategoryCardProps = {
  id: CategoryId;
  label: string;
  description: string;
  href: string;
  image: string | null;
};

export function CategoryCard({ id, label, description, href, image }: CategoryCardProps) {
  return (
    <article className="home-category-card" data-home-reveal="">
      <Link href={href} className="home-category-link">
        <div className="home-category-media">
          {image ? (
            <Image src={image} alt="" fill sizes="(min-width: 80rem) 400px, (min-width: 48rem) 33vw, 100vw" className="home-card-photo" />
          ) : null}
        </div>
        <div className="home-category-copy">
          <div>
            <h3>{label}</h3>
            <p>{description}</p>
            <span className="home-category-state">{id === "apartments" ? "تصفّح النماذج" : "غير متاح حالياً"}</span>
          </div>
          <span className="home-card-arrow" aria-hidden="true">←</span>
        </div>
      </Link>
    </article>
  );
}
