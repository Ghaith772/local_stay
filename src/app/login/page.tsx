import type { Metadata } from "next";
import { AuthPageLayout } from "@/components/AuthPageLayout";
import { LoginForm } from "@/components/LoginForm";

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
    <AuthPageLayout title="تسجيل الدخول" description="ادخل ببريدك الإلكتروني وكلمة المرور للمتابعة في Local Stay.">
      <LoginForm nextPath={nextPath} />
    </AuthPageLayout>
  );
}
