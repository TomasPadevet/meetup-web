import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { sendBookingConfirmation } from "@/lib/email";
import { randomUUID } from "crypto";

const MAX_PER_MENTOR_ROUND = 5;

export async function POST(req: NextRequest) {
  let db;
  try {
    db = getSupabaseAdmin();
  } catch {
    return NextResponse.json({ error: "Server not configured." }, { status: 500 });
  }

  const body = await req.json();
  const { name, email, round1MentorId, round2MentorId } = body;

  if (!name || !email || !round1MentorId || !round2MentorId) {
    return NextResponse.json({ error: "Chybí povinná pole." }, { status: 400 });
  }
  if (round1MentorId === round2MentorId) {
    return NextResponse.json(
      { error: "Pro obě kola musíš vybrat různé mentory." },
      { status: 400 }
    );
  }

  // Check duplicate email
  const { data: existing } = await db
    .from("bookings")
    .select("id")
    .eq("junior_email", email.toLowerCase())
    .limit(1);

  if (existing && existing.length > 0) {
    return NextResponse.json(
      { error: "S tímto emailem již existuje rezervace. Přihlás se a uprav ji." },
      { status: 409 }
    );
  }

  // Check capacity for both rounds
  for (const [mentorId, round] of [
    [round1MentorId, 1],
    [round2MentorId, 2],
  ] as [string, number][]) {
    const { count, error } = await db
      .from("bookings")
      .select("id", { count: "exact", head: true })
      .eq("mentor_id", mentorId)
      .eq("round", round);

    if (error) return NextResponse.json({ error: "Chyba databáze." }, { status: 500 });
    if ((count ?? 0) >= MAX_PER_MENTOR_ROUND) {
      return NextResponse.json(
        { error: `Mentor pro kolo ${round} je již plný. Vyber jiného.` },
        { status: 409 }
      );
    }
  }

  // Single cancel token for both bookings of this person
  const cancelToken = randomUUID();

  const { error: insertError } = await db.from("bookings").insert([
    {
      mentor_id: round1MentorId,
      round: 1,
      junior_name: name,
      junior_email: email.toLowerCase(),
      cancel_token: cancelToken,
    },
    {
      mentor_id: round2MentorId,
      round: 2,
      junior_name: name,
      junior_email: email.toLowerCase(),
      cancel_token: cancelToken,
    },
  ]);

  if (insertError) {
    return NextResponse.json({ error: "Rezervace se nepodařila. Zkus to znovu." }, { status: 500 });
  }

  // Fetch mentor names for email
  const { data: mentors } = await db
    .from("mentors")
    .select("id, name")
    .in("id", [round1MentorId, round2MentorId]);

  const getName = (id: string) =>
    mentors?.find((m: { id: string; name: string }) => m.id === id)?.name ?? "—";

  // Send confirmation email (non-blocking — don't fail reservation if email fails)
  try {
    await sendBookingConfirmation({
      to: email,
      name,
      round1Mentor: getName(round1MentorId),
      round2Mentor: getName(round2MentorId),
      cancelToken,
    });
  } catch (emailErr) {
    console.error("Email send failed:", emailErr);
  }

  return NextResponse.json({ ok: true });
}
