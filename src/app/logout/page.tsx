import type { Metadata } from "next";
import { AuthPageLayout } from "@/components/AuthPageLayout";
import { LogoutScreen } from "@/components/LogoutScreen";

export const metadata: Metadata = {
  title: "تسجيل الخروج",
};

export default function LogoutPage() {
  return (
    <AuthPageLayout title="تسجيل الخروج">
      <LogoutScreen />
    </AuthPageLayout>
  );
}
