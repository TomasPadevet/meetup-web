import { getSupabaseAdmin } from "@/lib/supabase";
import type { Mentor } from "@/lib/mentors";

async function getMentorsWithCounts(): Promise<
  (Mentor & { seats1: number; seats2: number })[]
> {
  const db = getSupabaseAdmin();
  const MAX = 5;

  const { data: mentors } = await db
    .from("mentors")
    .select("*")
    .order("order", { ascending: true });

  if (!mentors || mentors.length === 0) return [];

  const { data: bookings } = await db
    .from("bookings")
    .select("mentor_id, round");

  const counts: Record<string, { r1: number; r2: number }> = {};
  for (const b of bookings ?? []) {
    if (!counts[b.mentor_id]) counts[b.mentor_id] = { r1: 0, r2: 0 };
    if (b.round === 1) counts[b.mentor_id].r1++;
    if (b.round === 2) counts[b.mentor_id].r2++;
  }

  return mentors.map((m) => ({
    ...m,
    seats1: MAX - (counts[m.id]?.r1 ?? 0),
    seats2: MAX - (counts[m.id]?.r2 ?? 0),
  }));
}

function SeatDots({ taken, max = 5 }: { taken: number; max?: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: max }).map((_, i) => (
        <div
          key={i}
          className="w-2 h-2 rounded-full"
          style={{
            background: i < taken ? "var(--green)" : "rgba(96,199,15,0.2)",
          }}
        />
      ))}
    </div>
  );
}

export default async function MentorGrid() {
  let mentors: (Mentor & { seats1: number; seats2: number })[] = [];
  try {
    mentors = await getMentorsWithCounts();
  } catch {
    // Supabase not configured yet — fall back to empty state
  }

  return (
    <section id="mentori" className="py-24 px-6" style={{ background: "#0a2010" }}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-14">
          <p
            className="text-xs font-semibold tracking-[0.25em] uppercase mb-4"
            style={{ color: "var(--green)" }}
          >
            Kdo tam bude
          </p>
          <h2 className="text-4xl font-bold text-white">Mentoři</h2>
          <p className="mt-3 text-white/60">
            Každý mentor přijme maximálně 5 juniorů na kolo.
          </p>
        </div>

        {mentors.length === 0 ? (
          <p className="text-white/40">Mentoři se načítají…</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {mentors.map((mentor) => {
              const isFull = mentor.seats1 === 0 && mentor.seats2 === 0;
              return (
                <div
                  key={mentor.id}
                  className="rounded-2xl p-6 flex flex-col gap-4 transition-transform hover:-translate-y-1"
                  style={{
                    background: "var(--card-bg)",
                    border: "1px solid var(--card-border)",
                    opacity: isFull ? 0.6 : 1,
                  }}
                >
                  {/* Photo or initials */}
                  {mentor.photo_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={mentor.photo_url}
                      alt={mentor.name}
                      className="w-16 h-16 rounded-full object-cover shrink-0"
                    />
                  ) : (
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold shrink-0"
                      style={{ background: "var(--green)", color: "var(--bg)" }}
                    >
                      {mentor.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)}
                    </div>
                  )}

                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-white font-semibold text-lg leading-tight">
                        {mentor.name}
                      </h3>
                      {mentor.linkedin_url && (
                        <a
                          href={mentor.linkedin_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 mt-0.5 opacity-50 hover:opacity-100 transition-opacity"
                          aria-label={`${mentor.name} na LinkedIn`}
                        >
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-white">
                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                          </svg>
                        </a>
                      )}
                    </div>
                    <p className="text-sm mt-1" style={{ color: "var(--green)" }}>
                      {mentor.position}
                    </p>
                    <p className="text-white/60 text-sm mt-3 leading-relaxed">
                      {mentor.bio}
                    </p>
                  </div>

                  {/* Seat indicators */}
                  <div
                    className="pt-3 border-t space-y-2"
                    style={{ borderColor: "var(--card-border)" }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-white/40">Kolo 1</span>
                      <div className="flex items-center gap-2">
                        {mentor.seats1 === 0 ? (
                          <span className="text-xs text-red-400">Plno</span>
                        ) : (
                          <>
                            <span className="text-xs font-medium" style={{ color: "var(--green)" }}>
                              {mentor.seats1}/5
                            </span>
                            <SeatDots taken={5 - mentor.seats1} />
                          </>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-white/40">Kolo 2</span>
                      <div className="flex items-center gap-2">
                        {mentor.seats2 === 0 ? (
                          <span className="text-xs text-red-400">Plno</span>
                        ) : (
                          <>
                            <span className="text-xs font-medium" style={{ color: "var(--green)" }}>
                              {mentor.seats2}/5
                            </span>
                            <SeatDots taken={5 - mentor.seats2} />
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
