import type { Metadata } from "next";
import { Badge } from "@/components/Badge";
import { LoginForm } from "@/components/LoginForm";
import { Section } from "@/components/Section";

export const metadata: Metadata = {
  title: "تسجيل الدخول",
  description: "سجّل الدخول إلى حسابك في Local Stay.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const params = await searchParams;
  const nextPath = params.next?.startsWith("/") && !params.next.startsWith("//") ? params.next : "/";

  return (
    <div className="home">
      <Section>
        <div className="auth-layout">
          <Badge>حسابك</Badge>
          <h1 className="text-3xl sm:text-4xl">تسجيل الدخول</h1>
          <p className="leading-8 text-ink/80">ادخل ببريدك وكلمة المرور للمتابعة في Local Stay.</p>
          <LoginForm nextPath={nextPath} />
        </div>
      </Section>
    </div>
  );
}
