import Image from "next/image";
import Link from "next/link";
import { cx } from "@/lib/cx";

type CityCardProps = {
  title: string;
  subtitle: string;
  href: string;
  image?: string;
  primary?: boolean;
};

export function CityCard({ title, subtitle, href, image, primary }: CityCardProps) {
  return (
    <article className={cx("home-city-card", primary && "home-city-card-primary")} data-home-reveal="">
      <Link href={href} className="home-city-link" aria-label={`تصفّح نماذج الإقامة في ${title}`}>
        {image ? (
          <Image
            src={image}
            alt=""
            fill
            sizes={primary ? "(min-width: 80rem) 490px, (min-width: 48rem) 38vw, 100vw" : "(min-width: 80rem) 390px, (min-width: 48rem) 30vw, 50vw"}
            className="home-card-photo"
          />
        ) : null}
        <div className="home-city-copy">
          <div>
            <h3>{title}</h3>
            <p>{subtitle}</p>
          </div>
          <span className="home-card-arrow" aria-hidden="true">←</span>
        </div>
      </Link>
    </article>
  );
}
