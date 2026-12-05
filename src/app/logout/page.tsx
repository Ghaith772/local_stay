import type { Metadata } from "next";
import { LogoutScreen } from "@/components/LogoutScreen";
import { Section } from "@/components/Section";

export const metadata: Metadata = {
  title: "تسجيل الخروج",
};

export default function LogoutPage() {
  return (
    <div className="home">
      <Section>
        <div className="auth-layout">
          <h1 className="text-3xl sm:text-4xl">تسجيل الخروج</h1>
          <LogoutScreen />
        </div>
      </Section>
    </div>
  );
}
