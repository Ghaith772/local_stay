import type { Metadata } from "next";
import { AuthPageLayout } from "@/components/AuthPageLayout";
import { RegisterForm } from "@/components/RegisterForm";

export const metadata: Metadata = {
  title: "إنشاء حساب",
  description: "أنشئ حساباً في Local Stay بالبريد الإلكتروني وكلمة المرور.",
};

export default function RegisterPage() {
  return (
    <AuthPageLayout title="إنشاء حساب" description="أدخل اسمك وبريدك الإلكتروني واختر كلمة مرور لحسابك.">
      <RegisterForm />
    </AuthPageLayout>
  );
}
