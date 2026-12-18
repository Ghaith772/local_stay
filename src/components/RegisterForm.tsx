"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { AuthSubmit } from "@/components/AuthSubmit";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { authErrorMessage } from "@/lib/auth-error";
import { createBrowserSupabase } from "@/lib/supabase/client";
import { missingSupabaseMessage } from "@/lib/supabase/env";
import { loginLink } from "@/lib/nav";

export function RegisterForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sentEmail, setSentEmail] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const supabase = createBrowserSupabase();
    if (!supabase) return;
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) router.replace("/");
    });
  }, [router]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError("اكتب اسمك.");
      return;
    }
    if (password.length < 6) {
      setError("كلمة المرور يجب أن تكون 6 أحرف على الأقل.");
      return;
    }
    if (password !== confirm) {
      setError("كلمتا المرور غير متطابقتين.");
      return;
    }

    const supabase = createBrowserSupabase();
    if (!supabase) {
      setError(missingSupabaseMessage);
      return;
    }

    setPending(true);
    const { data, error: signUpError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { full_name: name.trim() },
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    setPending(false);

    if (signUpError) {
      setError(authErrorMessage(signUpError));
      return;
    }

    if (data.user && data.user.identities?.length === 0) {
      setError("هذا البريد مسجّل مسبقاً. سجّل الدخول بدلاً من ذلك.");
      return;
    }

    if (data.session) {
      router.replace("/");
      router.refresh();
      return;
    }

    setSentEmail(email.trim());
  }

  if (sentEmail) {
    return (
      <div className="message-success support-response" role="status">
        <h2 className="text-2xl">أكّد بريدك الإلكتروني</h2>
        <p className="leading-8">
          أرسلنا رسالة إلى <bdi>{sentEmail}</bdi>. افتح الرابط فيها لإكمال التسجيل، ثم سجّل الدخول.
        </p>
        <Button href={loginLink.href} variant="outline">
          {loginLink.label}
        </Button>
      </div>
    );
  }

  return (
    <form className="support-form" onSubmit={onSubmit} noValidate>
      <Input
        label="الاسم"
        name="name"
        autoComplete="name"
        required
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <Input
        label="البريد الإلكتروني"
        name="email"
        type="email"
        dir="ltr"
        autoComplete="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />
      <Input
        label="كلمة المرور"
        name="password"
        type="password"
        aria-describedby="register-password-hint"
        autoComplete="new-password"
        required
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />
      <p id="register-password-hint" className="support-field-hint">٦ أحرف على الأقل.</p>
      <Input
        label="تأكيد كلمة المرور"
        name="confirm"
        type="password"
        autoComplete="new-password"
        required
        value={confirm}
        onChange={(event) => setConfirm(event.target.value)}
      />
      {error ? <p className="support-form-error" role="alert">{error}</p> : null}
      <AuthSubmit pending={pending} label="إنشاء حساب" pendingLabel="جارٍ إنشاء الحساب…" />
      <p className="auth-switch">
        لديك حساب؟{" "}
        <Link href={loginLink.href} className="font-semibold text-olive underline-offset-4 hover:underline">
          {loginLink.label}
        </Link>
      </p>
    </form>
  );
}
