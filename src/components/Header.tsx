import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { MobileMenu } from "@/components/MobileMenu";
import { AccountActions } from "@/components/AccountActions";
import { NavigationLinks } from "@/components/NavigationLinks";
import { categoryLinks, companyLinks } from "@/lib/nav";

/** الترويسة: الشعار + الأقسام الثلاثة بالترتيب + من نحن واتصل بنا + تسجيل الدخول وإنشاء حساب + قائمة الهاتف. */
export function Header() {
  return (
    <header className="site-header">
      <Container>
        <div className="site-header-row">
          <Link href="/" className="site-logo" aria-label="Local Stay — الصفحة الرئيسية">
            <Image src="/images/logo.webp" alt="" width={737} height={596} sizes="(min-width: 80rem) 88px, 85px" loading="eager" className="site-logo-image" />
            <span className="site-brand-caption">إقامتك في سوريا</span>
          </Link>

          <nav className="nav-desktop" aria-label="القائمة الرئيسية">
            <NavigationLinks items={categoryLinks} className="header-category-links" />
            <NavigationLinks items={companyLinks} className="header-company-links" />
          </nav>

          <div className="header-actions">
            <div className="header-account">
              <AccountActions variant="header" />
            </div>
            <MobileMenu />
          </div>
        </div>
      </Container>
    </header>
  );
}
