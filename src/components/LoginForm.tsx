"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { authErrorMessage } from "@/lib/auth-error";
import { createBrowserSupabase } from "@/lib/supabase/client";
import { missingSupabaseMessage } from "@/lib/supabase/env";
import { registerLink } from "@/lib/nav";

export function LoginForm({ nextPath }: { nextPath: string }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const supabase = createBrowserSupabase();
    if (!supabase) return;
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) router.replace(nextPath);
    });
  }, [nextPath, router]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!email.trim() || !password) {
      setError("أدخل البريد وكلمة المرور.");
      return;
    }

    const supabase = createBrowserSupabase();
    if (!supabase) {
      setError(missingSupabaseMessage);
      return;
    }

    setPending(true);
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setPending(false);

    if (signInError) {
      setError(authErrorMessage(signInError));
      return;
    }

    router.replace(nextPath);
    router.refresh();
  }

  return (
    <form className="card auth-card" onSubmit={onSubmit} noValidate>
      <Input
        label="البريد الإلكتروني"
        name="email"
        type="email"
        autoComplete="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />
      <Input
        label="كلمة المرور"
        name="password"
        type="password"
        autoComplete="current-password"
        required
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />
      {error ? <p className="field-error">{error}</p> : null}
      <Button type="submit" disabled={pending}>
        {pending ? "جارٍ الدخول…" : "تسجيل الدخول"}
      </Button>
      <p className="text-sm leading-7 text-ink/80">
        ليس لديك حساب؟{" "}
        <Link href={registerLink.href} className="font-semibold text-olive underline-offset-4 hover:underline">
          {registerLink.label}
        </Link>
      </p>
    </form>
  );
}
