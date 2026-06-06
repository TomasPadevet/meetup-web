import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";

export async function GET(req: NextRequest) {
  const email = req.nextUrl.searchParams.get("email");
  if (!email) return NextResponse.json({ error: "Email required." }, { status: 400 });

  const db = getSupabaseAdmin();
  const { data, error } = await db
    .from("bookings")
    .select("id, round, mentor_id, mentors(name, position)")
    .eq("junior_email", email.toLowerCase());

  if (error) return NextResponse.json({ error: "DB error." }, { status: 500 });
  return NextResponse.json(data ?? []);
}

export async function DELETE(req: NextRequest) {
  const body = await req.json();
  const { email, bookingId } = body;
  if (!email || !bookingId) return NextResponse.json({ error: "Missing fields." }, { status: 400 });

  const db = getSupabaseAdmin();

  // Verify booking belongs to this email
  const { data: booking } = await db
    .from("bookings")
    .select("id, junior_email")
    .eq("id", bookingId)
    .single();

  if (!booking || booking.junior_email !== email.toLowerCase()) {
    return NextResponse.json({ error: "Rezervace nenalezena." }, { status: 404 });
  }

  const { error } = await db.from("bookings").delete().eq("id", bookingId);
  if (error) return NextResponse.json({ error: "Smazání selhalo." }, { status: 500 });

  return NextResponse.json({ ok: true });
}
