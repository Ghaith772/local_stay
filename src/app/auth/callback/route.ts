import { NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabase/server";

/** يستبدل رمز التأكيد القادم من البريد بجلسة دخول. */
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/";

  if (code) {
    const supabase = await createServerSupabase();
    if (supabase) {
      await supabase.auth.exchangeCodeForSession(code);
    }
  }

  return NextResponse.redirect(new URL(next, origin));
}
