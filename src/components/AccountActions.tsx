"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { Button } from "@/components/Button";
import { createBrowserSupabase } from "@/lib/supabase/client";
import { loginLink, registerLink } from "@/lib/nav";
import Link from "next/link";

type Variant = "header" | "menu" | "footer";

function displayName(user: User) {
  const name = user.user_metadata?.full_name;
  if (typeof name === "string" && name.trim()) return name.trim();
  return user.email ?? "حسابي";
}

/** أزرار الدخول وإنشاء الحساب، أو اسم المستخدم وزر الخروج بعد تسجيل الجلسة. */
export function AccountActions({ variant, onNavigate }: { variant: Variant; onNavigate?: () => void }) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const supabase = createBrowserSupabase();
    if (!supabase) return;

    supabase.auth.getUser().then(({ data }) => setUser(data.user));
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  async function logout() {
    const supabase = createBrowserSupabase();
    setPending(true);
    if (supabase) await supabase.auth.signOut();
    setUser(null);
    setPending(false);
    onNavigate?.();
    router.push("/");
    router.refresh();
  }

  if (variant === "footer") {
    return (
      <ul className="footer-links">
        {user ? (
          <li>
            <button type="button" className="footer-button" onClick={logout} disabled={pending}>
              {pending ? "جارٍ الخروج…" : "تسجيل الخروج"}
            </button>
          </li>
        ) : (
          <>
            <li>
              <Link href={loginLink.href} className="footer-link">
                {loginLink.label}
              </Link>
            </li>
            <li>
              <Link href={registerLink.href} className="footer-link">
                {registerLink.label}
              </Link>
            </li>
          </>
        )}
      </ul>
    );
  }

  if (!user) {
    return (
      <div className={`account-actions account-actions-${variant}`}>
        <Button href={loginLink.href} variant="outline" onClick={onNavigate}>
          {loginLink.label}
        </Button>
        <Button href={registerLink.href} onClick={onNavigate}>
          {registerLink.label}
        </Button>
      </div>
    );
  }

  return (
    <div className={`account-actions account-actions-${variant}`}>
      <span className="account-name" title={displayName(user)}>{displayName(user)}</span>
      <Button type="button" variant="outline" onClick={logout} disabled={pending}>
        {pending ? "جارٍ الخروج…" : "تسجيل الخروج"}
      </Button>
    </div>
  );
}
