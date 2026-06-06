import { getSupabaseAdmin } from "@/lib/supabase";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import Link from "next/link";

const MAX = 5;

async function getAdminData() {
  const db = getSupabaseAdmin();

  const { data: mentors } = await db
    .from("mentors")
    .select("id, name, position, order")
    .order("order", { ascending: true });

  const { data: bookings } = await db
    .from("bookings")
    .select("id, mentor_id, round, junior_name, junior_email, created_at")
    .order("created_at", { ascending: true });

  return { mentors: mentors ?? [], bookings: bookings ?? [] };
}

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ pw?: string }>;
}) {
  const params = await searchParams;
  const adminPw = process.env.ADMIN_PASSWORD;

  if (!adminPw || params.pw !== adminPw) {
    redirect("/admin/login");
  }

  const { mentors, bookings } = await getAdminData();

  const stats = mentors.map((m) => {
    const r1 = bookings.filter((b) => b.mentor_id === m.id && b.round === 1);
    const r2 = bookings.filter((b) => b.mentor_id === m.id && b.round === 2);
    return { ...m, r1, r2 };
  });

  const totalBookings = bookings.length;
  const uniqueJuniors = new Set(bookings.map((b) => b.junior_email)).size;

  return (
    <main className="min-h-screen py-12 px-6" style={{ background: "var(--bg)" }}>
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase mb-1" style={{ color: "var(--green)" }}>
              Admin panel
            </p>
            <h1 className="text-3xl font-bold text-white">Speed Mentoring</h1>
          </div>
          <Link href="/" className="text-sm text-white/40 hover:text-white">
            ← Web
          </Link>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          {[
            { label: "Registrací celkem", value: totalBookings },
            { label: "Unikátních juniorů", value: uniqueJuniors },
            { label: "Kapacita (kolo 1)", value: `${mentors.length * MAX}` },
            { label: "Kapacita (kolo 2)", value: `${mentors.length * MAX}` },
          ].map(({ label, value }) => (
            <div
              key={label}
              className="rounded-xl p-5"
              style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
            >
              <p className="text-white/50 text-xs mb-1">{label}</p>
              <p className="text-2xl font-bold text-white">{value}</p>
            </div>
          ))}
        </div>

        {/* Mentor table */}
        <div
          className="rounded-2xl overflow-hidden"
          style={{ border: "1px solid var(--card-border)" }}
        >
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: "var(--card-bg)", borderBottom: "1px solid var(--card-border)" }}>
                <th className="text-left px-5 py-3 text-white/50 font-medium">Mentor</th>
                <th className="text-center px-5 py-3 text-white/50 font-medium">Kolo 1</th>
                <th className="text-center px-5 py-3 text-white/50 font-medium">Kolo 2</th>
              </tr>
            </thead>
            <tbody>
              {stats.map((m, i) => (
                <tr
                  key={m.id}
                  style={{
                    background: i % 2 === 0 ? "#0a1a0c" : "var(--card-bg)",
                    borderBottom: "1px solid var(--card-border)",
                  }}
                >
                  <td className="px-5 py-4">
                    <p className="text-white font-medium">{m.name}</p>
                    <p className="text-white/40 text-xs mt-0.5">{m.position}</p>
                  </td>
                  <td className="px-5 py-4 text-center">
                    <span
                      className="font-bold"
                      style={{ color: m.r1.length >= MAX ? "#f87171" : "var(--green)" }}
                    >
                      {m.r1.length}/{MAX}
                    </span>
                    {m.r1.length > 0 && (
                      <div className="mt-1 text-xs text-white/40">
                        {m.r1.map((b) => b.junior_name).join(", ")}
                      </div>
                    )}
                  </td>
                  <td className="px-5 py-4 text-center">
                    <span
                      className="font-bold"
                      style={{ color: m.r2.length >= MAX ? "#f87171" : "var(--green)" }}
                    >
                      {m.r2.length}/{MAX}
                    </span>
                    {m.r2.length > 0 && (
                      <div className="mt-1 text-xs text-white/40">
                        {m.r2.map((b) => b.junior_name).join(", ")}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* All bookings */}
        <h2 className="text-xl font-bold text-white mt-12 mb-5">Všechny rezervace</h2>
        <div
          className="rounded-2xl overflow-hidden"
          style={{ border: "1px solid var(--card-border)" }}
        >
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: "var(--card-bg)", borderBottom: "1px solid var(--card-border)" }}>
                <th className="text-left px-5 py-3 text-white/50 font-medium">Junior</th>
                <th className="text-left px-5 py-3 text-white/50 font-medium">Email</th>
                <th className="text-center px-5 py-3 text-white/50 font-medium">Kolo</th>
                <th className="text-left px-5 py-3 text-white/50 font-medium">Mentor</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b, i) => {
                const mentor = mentors.find((m) => m.id === b.mentor_id);
                return (
                  <tr
                    key={b.id}
                    style={{
                      background: i % 2 === 0 ? "#0a1a0c" : "var(--card-bg)",
                      borderBottom: "1px solid var(--card-border)",
                    }}
                  >
                    <td className="px-5 py-3 text-white">{b.junior_name}</td>
                    <td className="px-5 py-3 text-white/60">{b.junior_email}</td>
                    <td className="px-5 py-3 text-center">
                      <span
                        className="px-2 py-0.5 rounded text-xs font-semibold"
                        style={{
                          background: b.round === 1 ? "rgba(96,199,15,0.15)" : "rgba(96,199,15,0.05)",
                          color: "var(--green)",
                        }}
                      >
                        Kolo {b.round}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-white/80">{mentor?.name ?? "—"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
