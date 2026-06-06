"use client";

import { useState } from "react";
import Link from "next/link";

type BookingRow = {
  id: string;
  round: number;
  mentor_id: string;
  mentors: { name: string; position: string } | null;
};

export default function MyBookingPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [bookings, setBookings] = useState<BookingRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [deleteMsg, setDeleteMsg] = useState<string | null>(null);

  async function lookup() {
    setLoading(true);
    setError(null);
    setDeleteMsg(null);
    try {
      const res = await fetch(`/api/my-booking?email=${encodeURIComponent(email)}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setBookings(data);
      setSubmitted(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Chyba.");
    } finally {
      setLoading(false);
    }
  }

  async function cancelBooking(id: string) {
    setLoading(true);
    setDeleteMsg(null);
    try {
      const res = await fetch("/api/my-booking", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, bookingId: id }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setBookings((prev) => prev.filter((b) => b.id !== id));
      setDeleteMsg("Rezervace zrušena.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Chyba.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen py-20 px-6" style={{ background: "var(--bg)" }}>
      <div className="max-w-xl mx-auto">
        <Link href="/" className="text-sm mb-10 inline-block" style={{ color: "var(--green)" }}>
          ← Zpět na hlavní stránku
        </Link>

        <h1 className="text-3xl font-bold text-white mb-2">Moje rezervace</h1>
        <p className="text-white/60 mb-10">
          Zadej email, se kterým jsi se registroval/a.
        </p>

        {!submitted ? (
          <div
            className="rounded-2xl p-8 space-y-5"
            style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
          >
            <div>
              <label className="block text-sm text-white/60 mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && lookup()}
                placeholder="tvuj@email.cz"
                className="w-full px-4 py-3 rounded-xl text-white placeholder:text-white/30 outline-none"
                style={{
                  background: "#0a1a0c",
                  border: "1px solid var(--card-border)",
                }}
              />
            </div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button
              onClick={lookup}
              disabled={loading || !email.trim()}
              className="w-full py-4 rounded-xl font-semibold transition-opacity disabled:opacity-40"
              style={{ background: "var(--green)", color: "var(--bg)" }}
            >
              {loading ? "Hledám…" : "Zobrazit rezervaci →"}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {deleteMsg && (
              <p className="text-sm" style={{ color: "var(--green)" }}>{deleteMsg}</p>
            )}
            {error && <p className="text-red-400 text-sm">{error}</p>}

            {bookings.length === 0 ? (
              <div
                className="rounded-2xl p-8 text-center"
                style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
              >
                <p className="text-white/60">Pro tento email není žádná rezervace.</p>
                <button
                  onClick={() => { setSubmitted(false); setEmail(""); }}
                  className="mt-4 text-sm"
                  style={{ color: "var(--green)" }}
                >
                  Zkusit jiný email
                </button>
              </div>
            ) : (
              <>
                {[1, 2].map((round) => {
                  const b = bookings.find((x) => x.round === round);
                  return (
                    <div
                      key={round}
                      className="rounded-2xl p-6"
                      style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
                    >
                      <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: "var(--green)" }}>
                        Kolo {round}
                      </p>
                      {b ? (
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="text-white font-semibold">{b.mentors?.name ?? "—"}</p>
                            <p className="text-white/50 text-sm mt-0.5">{b.mentors?.position}</p>
                          </div>
                          <button
                            onClick={() => cancelBooking(b.id)}
                            disabled={loading}
                            className="shrink-0 text-sm px-4 py-2 rounded-lg transition-colors hover:bg-red-900/30"
                            style={{ color: "#f87171", border: "1px solid #7f1d1d" }}
                          >
                            Zrušit
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between">
                          <p className="text-white/40">Bez rezervace</p>
                          <Link
                            href="/#rezervace"
                            className="text-sm"
                            style={{ color: "var(--green)" }}
                          >
                            Zarezervovat →
                          </Link>
                        </div>
                      )}
                    </div>
                  );
                })}
              </>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
