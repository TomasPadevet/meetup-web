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
                    <h3 className="text-white font-semibold text-lg leading-tight">
                      {mentor.name}
                    </h3>
                    <p className="text-sm mt-1" style={{ color: "var(--green)" }}>
                      {mentor.position}
                    </p>
                    <p className="text-white/60 text-sm mt-3 leading-relaxed">
                      {mentor.bio}
                    </p>
                  </div>

                  {/* Topics */}
                  <div className="flex flex-wrap gap-1.5">
                    {mentor.topics?.map((topic: string) => (
                      <span
                        key={topic}
                        className="text-xs px-2.5 py-1 rounded-full"
                        style={{
                          background: "rgba(96,199,15,0.12)",
                          color: "var(--green)",
                        }}
                      >
                        {topic}
                      </span>
                    ))}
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
