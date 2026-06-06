import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";

export async function DELETE(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token");
  if (!token) return NextResponse.json({ error: "Token chybí." }, { status: 400 });

  const db = getSupabaseAdmin();

  const { data: bookings } = await db
    .from("bookings")
    .select("id")
    .eq("cancel_token", token);

  if (!bookings || bookings.length === 0) {
    return NextResponse.json({ error: "Token nenalezen nebo rezervace již zrušena." }, { status: 404 });
  }

  const { error } = await db
    .from("bookings")
    .delete()
    .eq("cancel_token", token);

  if (error) return NextResponse.json({ error: "Zrušení selhalo." }, { status: 500 });

  return NextResponse.json({ ok: true, cancelled: bookings.length });
}
