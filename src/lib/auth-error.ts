/** يحوّل رسائل Supabase الشائعة إلى نص عربي يظهر للمستخدم. */
export function authErrorMessage(error: { message: string; code?: string }): string {
  const code = error.code ?? "";
  const message = error.message.toLowerCase();

  if (code === "invalid_credentials" || message.includes("invalid login")) {
    return "البريد أو كلمة المرور غير صحيحة.";
  }
  if (code === "email_not_confirmed" || message.includes("email not confirmed")) {
    return "أكّد بريدك من الرسالة التي وصلتك قبل تسجيل الدخول.";
  }
  if (code === "user_already_exists" || message.includes("already registered") || message.includes("already been registered")) {
    return "هذا البريد مسجّل مسبقاً. سجّل الدخول بدلاً من ذلك.";
  }
  if (code === "weak_password" || message.includes("password should be")) {
    return "كلمة المرور قصيرة. استخدم 6 أحرف على الأقل.";
  }
  if (code === "over_request_rate_limit" || message.includes("rate limit")) {
    return "محاولات كثيرة. انتظر قليلاً ثم أعد المحاولة.";
  }
  return "تعذر إتمام العملية. حاول مرة أخرى.";
}
