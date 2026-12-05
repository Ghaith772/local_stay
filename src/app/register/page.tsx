import type { Metadata } from "next";
import { Badge } from "@/components/Badge";
import { RegisterForm } from "@/components/RegisterForm";
import { Section } from "@/components/Section";

export const metadata: Metadata = {
  title: "إنشاء حساب",
  description: "أنشئ حساباً في Local Stay بالبريد الإلكتروني وكلمة المرور.",
};

export default function RegisterPage() {
  return (
    <div className="home">
      <Section>
        <div className="auth-layout">
          <Badge>حساب جديد</Badge>
          <h1 className="text-3xl sm:text-4xl">إنشاء حساب</h1>
          <p className="leading-8 text-ink/80">أنشئ حساباً بالاسم والبريد وكلمة المرور لتبدأ استخدام المنصة.</p>
          <RegisterForm />
        </div>
      </Section>
    </div>
  );
}
