"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createBrowserSupabase } from "@/lib/supabase/client";

/** ينهي جلسة Supabase ثم يعيد الزائر إلى الصفحة الرئيسية. */
export function LogoutScreen() {
  const router = useRouter();
  const [message, setMessage] = useState("جارٍ تسجيل الخروج…");

  useEffect(() => {
    let active = true;

    async function signOut() {
      const supabase = createBrowserSupabase();
      if (supabase) await supabase.auth.signOut();
      if (!active) return;
      setMessage("تم تسجيل الخروج.");
      router.replace("/");
      router.refresh();
    }

    void signOut();
    return () => {
      active = false;
    };
  }, [router]);

  return (
    <div className="logout-status" role="status">
      <span className="support-progress-mark" aria-hidden="true" />
      <p>{message}</p>
    </div>
  );
}
