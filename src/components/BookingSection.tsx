"use client";

import { useState, useEffect } from "react";

type MentorWithSeats = {
  id: string;
  name: string;
  position: string;
  bio: string;
  topics: string[];
  photo_url: string | null;
  seats1: number;
  seats2: number;
};

type Step = "info" | "round1" | "round2" | "confirm" | "done";

function Avatar({ mentor }: { mentor: MentorWithSeats }) {
  if (mentor.photo_url) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={mentor.photo_url}
        alt={mentor.name}
        className="w-12 h-12 rounded-full object-cover shrink-0"
      />
    );
  }
  return (
    <div
      className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
      style={{ background: "var(--green)", color: "var(--bg)" }}
    >
      {mentor.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
    </div>
  );
}

function SeatBadge({ seats, round }: { seats: number; round: 1 | 2 }) {
  if (seats <= 0)
    return (
      <span className="text-xs px-2 py-0.5 rounded-full bg-red-900/40 text-red-400">
        Kolo {round} plné
      </span>
    );
  return (
    <span
      className="text-xs px-2 py-0.5 rounded-full"
      style={{ background: "rgba(96,199,15,0.12)", color: "var(--green)" }}
    >
      Kolo {round}: {seats} míst
    </span>
  );
}

function MentorCard({
  mentor,
  selected,
  disabled,
  onClick,
  round,
}: {
  mentor: MentorWithSeats;
  selected: boolean;
  disabled: boolean;
  onClick: () => void;
  round: 1 | 2;
}) {
  const seats = round === 1 ? mentor.seats1 : mentor.seats2;

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="w-full text-left p-4 rounded-xl transition-all disabled:cursor-not-allowed"
      style={{
        background: selected
          ? "rgba(96,199,15,0.15)"
          : disabled
          ? "rgba(10,26,12,0.5)"
          : "#0a1a0c",
        border: `1px solid ${selected ? "var(--green)" : "var(--card-border)"}`,
        opacity: disabled ? 0.45 : 1,
      }}
    >
      <div className="flex items-start gap-3">
        <Avatar mentor={mentor} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <p className="font-semibold text-white">{mentor.name}</p>
            <SeatBadge seats={seats} round={round} />
          </div>
          <p className="text-sm mt-0.5" style={{ color: "var(--green)" }}>
            {mentor.position}
          </p>
          <p className="text-white/55 text-sm mt-2 leading-relaxed">{mentor.bio}</p>
          {mentor.topics?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-2">
              {mentor.topics.map((t: string) => (
                <span
                  key={t}
                  className="text-xs px-2 py-0.5 rounded-full"
                  style={{ background: "rgba(96,199,15,0.08)", color: "var(--green)" }}
                >
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </button>
  );
}

export default function BookingSection() {
  const [mentors, setMentors] = useState<MentorWithSeats[]>([]);
  const [step, setStep] = useState<Step>("info");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [round1Id, setRound1Id] = useState<string | null>(null);
  const [round2Id, setRound2Id] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/mentors")
      .then((r) => r.json())
      .then(setMentors)
      .catch(console.error);
  }, []);

  const getMentor = (id: string | null) =>
    id ? mentors.find((m) => m.id === id) : null;

  async function handleSubmit() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          round1MentorId: round1Id,
          round2MentorId: round2Id,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Rezervace selhala.");
      setStep("done");
      // Refresh seat counts
      fetch("/api/mentors").then((r) => r.json()).then(setMentors);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Neznámá chyba.");
    } finally {
      setLoading(false);
    }
  }

  const stepLabels = ["Údaje", "Kolo 1", "Kolo 2", "Shrnutí"];
  const stepKeys: Step[] = ["info", "round1", "round2", "confirm"];
  const currentStepIndex = stepKeys.indexOf(step);

  return (
    <section id="rezervace" className="py-24 px-6" style={{ background: "var(--bg)" }}>
      <div className="max-w-2xl mx-auto">
        <div className="mb-12">
          <p
            className="text-xs font-semibold tracking-[0.25em] uppercase mb-4"
            style={{ color: "var(--green)" }}
          >
            Zabezpeč si místo
          </p>
          <h2 className="text-4xl font-bold text-white">Rezervace</h2>
          <p className="mt-3 text-white/60">
            Vyber mentora pro každé kolo. Max 5 míst na mentora.
          </p>
        </div>

        {/* Step indicator */}
        {step !== "done" && (
          <div className="flex items-center gap-2 mb-10">
            {stepLabels.map((label, i) => (
              <div key={label} className="flex items-center gap-2">
                <div className="flex items-center gap-1.5">
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{
                      background:
                        i <= currentStepIndex ? "var(--green)" : "var(--card-border)",
                      color: i <= currentStepIndex ? "var(--bg)" : "white",
                    }}
                  >
                    {i < currentStepIndex ? "✓" : i + 1}
                  </div>
                  <span
                    className="text-xs hidden sm:block"
                    style={{
                      color: i === currentStepIndex ? "var(--green)" : "rgba(255,255,255,0.3)",
                    }}
                  >
                    {label}
                  </span>
                </div>
                {i < stepLabels.length - 1 && (
                  <div className="w-6 h-px" style={{ background: "var(--card-border)" }} />
                )}
              </div>
            ))}
          </div>
        )}

        {step === "done" ? (
          <div
            className="rounded-2xl p-10 text-center"
            style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
          >
            <div className="text-5xl mb-4" style={{ color: "var(--green)" }}>✓</div>
            <h3 className="text-2xl font-bold text-white mb-2">Rezervace potvrzena!</h3>
            <p className="text-white/60">
              Těšíme se na tebe, {name}. Potvrzení jsme poslali na{" "}
              <strong className="text-white">{email}</strong>.
            </p>
            <div className="mt-4 text-sm text-white/40 space-y-1">
              <p>Kolo 1: {getMentor(round1Id)?.name ?? "—"}</p>
              <p>Kolo 2: {getMentor(round2Id)?.name ?? "—"}</p>
            </div>
            <p className="mt-6 text-sm text-white/40">
              Chceš změnit rezervaci?{" "}
              <a href="/moje-rezervace" style={{ color: "var(--green)" }}>
                Přihlás se →
              </a>
            </p>
          </div>
        ) : (
          <div
            className="rounded-2xl p-8"
            style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
          >
            {/* Step 1 */}
            {step === "info" && (
              <div className="space-y-5">
                <h3 className="text-xl font-semibold text-white">Tvoje údaje</h3>
                <div>
                  <label className="block text-sm text-white/60 mb-2">Jméno a příjmení</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jana Nováková"
                    className="w-full px-4 py-3 rounded-xl text-white placeholder:text-white/30 outline-none focus:ring-2 focus:ring-green-500"
                    style={{ background: "#0a1a0c", border: "1px solid var(--card-border)" }}
                  />
                </div>
                <div>
                  <label className="block text-sm text-white/60 mb-2">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jana@email.cz"
                    className="w-full px-4 py-3 rounded-xl text-white placeholder:text-white/30 outline-none focus:ring-2 focus:ring-green-500"
                    style={{ background: "#0a1a0c", border: "1px solid var(--card-border)" }}
                  />
                </div>
                <button
                  onClick={() => { if (name.trim() && email.trim()) setStep("round1"); }}
                  disabled={!name.trim() || !email.trim()}
                  className="w-full py-4 rounded-xl font-semibold transition-opacity disabled:opacity-40"
                  style={{ background: "var(--green)", color: "var(--bg)" }}
                >
                  Pokračovat →
                </button>
              </div>
            )}

            {/* Step 2 — Round 1 */}
            {step === "round1" && (
              <div className="space-y-5">
                <h3 className="text-xl font-semibold text-white">Kolo 1 — vyber mentora</h3>
                <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
                  {mentors.map((m) => (
                    <MentorCard
                      key={m.id}
                      mentor={m}
                      round={1}
                      selected={round1Id === m.id}
                      disabled={m.seats1 <= 0}
                      onClick={() => setRound1Id(m.id)}
                    />
                  ))}
                </div>
                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => setStep("info")}
                    className="flex-1 py-3 rounded-xl font-semibold text-white/60 hover:text-white transition-colors"
                    style={{ border: "1px solid var(--card-border)" }}
                  >
                    ← Zpět
                  </button>
                  <button
                    onClick={() => { if (round1Id) setStep("round2"); }}
                    disabled={!round1Id}
                    className="flex-1 py-3 rounded-xl font-semibold transition-opacity disabled:opacity-40"
                    style={{ background: "var(--green)", color: "var(--bg)" }}
                  >
                    Pokračovat →
                  </button>
                </div>
              </div>
            )}

            {/* Step 3 — Round 2 */}
            {step === "round2" && (
              <div className="space-y-5">
                <h3 className="text-xl font-semibold text-white">Kolo 2 — vyber mentora</h3>
                <p className="text-sm text-white/50">
                  Kolo 1: <span className="text-white">{getMentor(round1Id)?.name}</span>
                </p>
                <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
                  {mentors
                    .filter((m) => m.id !== round1Id)
                    .map((m) => (
                      <MentorCard
                        key={m.id}
                        mentor={m}
                        round={2}
                        selected={round2Id === m.id}
                        disabled={m.seats2 <= 0}
                        onClick={() => setRound2Id(m.id)}
                      />
                    ))}
                </div>
                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => setStep("round1")}
                    className="flex-1 py-3 rounded-xl font-semibold text-white/60 hover:text-white transition-colors"
                    style={{ border: "1px solid var(--card-border)" }}
                  >
                    ← Zpět
                  </button>
                  <button
                    onClick={() => { if (round2Id) setStep("confirm"); }}
                    disabled={!round2Id}
                    className="flex-1 py-3 rounded-xl font-semibold transition-opacity disabled:opacity-40"
                    style={{ background: "var(--green)", color: "var(--bg)" }}
                  >
                    Pokračovat →
                  </button>
                </div>
              </div>
            )}

            {/* Step 4 — Confirm */}
            {step === "confirm" && (
              <div className="space-y-5">
                <h3 className="text-xl font-semibold text-white">Potvrzení rezervace</h3>
                <div className="space-y-3">
                  {[
                    { label: "Jméno", value: name },
                    { label: "Email", value: email },
                    { label: "Kolo 1", value: getMentor(round1Id)?.name ?? "—" },
                    { label: "Kolo 2", value: getMentor(round2Id)?.name ?? "—" },
                  ].map(({ label, value }) => (
                    <div
                      key={label}
                      className="flex justify-between items-center px-4 py-3 rounded-xl"
                      style={{ background: "#0a1a0c", border: "1px solid var(--card-border)" }}
                    >
                      <span className="text-white/50 text-sm">{label}</span>
                      <span className="text-white font-medium">{value}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-white/40">
                  Po potvrzení dostaneš email s odkazem pro případné zrušení rezervace.
                </p>
                {error && <p className="text-red-400 text-sm">{error}</p>}
                <div className="flex gap-3">
                  <button
                    onClick={() => setStep("round2")}
                    className="flex-1 py-3 rounded-xl font-semibold text-white/60 hover:text-white"
                    style={{ border: "1px solid var(--card-border)" }}
                  >
                    ← Zpět
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="flex-1 py-3 rounded-xl font-semibold transition-opacity disabled:opacity-60"
                    style={{ background: "var(--green)", color: "var(--bg)" }}
                  >
                    {loading ? "Ukládám…" : "Potvrdit rezervaci"}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        <p className="mt-6 text-center text-white/40 text-sm">
          Chceš změnit nebo zrušit rezervaci?{" "}
          <a href="/moje-rezervace" style={{ color: "var(--green)" }}>
            Přihlás se sem →
          </a>
        </p>
      </div>
    </section>
  );
}
