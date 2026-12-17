import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { AccountActions } from "@/components/AccountActions";
import { categoryLinks, companyLinks } from "@/lib/nav";

export function Footer() {
  return (
    <footer className="site-footer">
      <Container className="footer-grid">
        <div className="footer-brand">
          <Link href="/" className="footer-logo" aria-label="Local Stay — الصفحة الرئيسية">
            <Image src="/images/logo.webp" alt="" width={737} height={596} sizes="94px" className="footer-logo-image" />
          </Link>
          <p className="footer-description">
            منصة متخصصة في تأجير العقارات السكنية والترفيهية داخل سوريا: إيجار يومي وأسبوعي وشهري وسنوي.
          </p>
          <div className="footer-signature" aria-hidden="true">
            <span />
            <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.3">
              <path d="m16 2 4.1 4.1H26v5.8l4 4.1-4 4.1V26h-5.9L16 30l-4.1-4H6v-5.9L2 16l4-4.1V6h5.9L16 2Z" />
              <path d="m16 8 8 8-8 8-8-8 8-8Z" />
            </svg>
            <span />
          </div>
        </div>

        <nav aria-labelledby="footer-categories-heading">
          <h2 id="footer-categories-heading" className="footer-heading">اكتشف إقامتك</h2>
          <ul className="footer-links">
            {categoryLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="footer-link">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-company-heading">
          <h2 id="footer-company-heading" className="footer-heading">عن Local Stay</h2>
          <ul className="footer-links">
            {companyLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="footer-link">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-account-heading">
          <h2 id="footer-account-heading" className="footer-heading">حسابك</h2>
          <AccountActions variant="footer" />
        </nav>
      </Container>

      <div className="footer-bottom">
        <Container className="footer-bottom-row">
          <p>© {new Date().getFullYear()} Local Stay. جميع الحقوق محفوظة.</p>
          <p className="footer-note">إقامتك في سوريا، بروح المكان</p>
        </Container>
      </div>
    </footer>
  );
}
