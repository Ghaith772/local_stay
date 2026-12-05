/** مفاتيح Supabase العامة. تعيد null عندما لا يكون ملف البيئة جاهزاً. */
export function supabaseEnv(): { url: string; key: string } | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return { url, key };
}

export const missingSupabaseMessage = "أضف عنوان مشروع Supabase والمفتاح العام في ملف .env.local ثم أعد تشغيل الموقع.";
