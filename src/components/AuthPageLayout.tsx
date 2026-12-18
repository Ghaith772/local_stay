import Image from "next/image";
import type { ReactNode } from "react";
import { Container } from "@/components/Container";
import { homeImages } from "@/lib/home-content";

type AuthPageLayoutProps = {
  title: string;
  description?: string;
  children: ReactNode;
};

export function AuthPageLayout({ title, description, children }: AuthPageLayoutProps) {
  return (
    <Container className="support-shell">
      <div className="auth-split">
        <div className="auth-panel">
          <header className="support-heading">
            <h1>{title}</h1>
            {description ? <p>{description}</p> : null}
          </header>
          {children}
        </div>
        <figure className="auth-image">
          <Image src={homeImages.hero} alt="" fill sizes="(min-width: 74rem) 560px, (min-width: 48rem) 49vw, 93vw" loading="eager" fetchPriority="high" className="support-cover" />
          <figcaption>
            <strong>بيتك وين ما كنت</strong>
            <small>مشهد توضيحي مستوحى من البيوت الدمشقية</small>
          </figcaption>
        </figure>
      </div>
    </Container>
  );
}
