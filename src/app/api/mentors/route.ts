import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";

const MAX = 5;

export async function GET() {
  const db = getSupabaseAdmin();

  const [{ data: mentors }, { data: bookings }] = await Promise.all([
    db.from("mentors").select("*").order("order", { ascending: true }),
    db.from("bookings").select("mentor_id, round"),
  ]);

  const counts: Record<string, { r1: number; r2: number }> = {};
  for (const b of bookings ?? []) {
    if (!counts[b.mentor_id]) counts[b.mentor_id] = { r1: 0, r2: 0 };
    if (b.round === 1) counts[b.mentor_id].r1++;
    if (b.round === 2) counts[b.mentor_id].r2++;
  }

  const result = (mentors ?? []).map((m) => ({
    ...m,
    seats1: MAX - (counts[m.id]?.r1 ?? 0),
    seats2: MAX - (counts[m.id]?.r2 ?? 0),
  }));

  return NextResponse.json(result, {
    headers: { "Cache-Control": "no-store" },
  });
}
