"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";

function CancelContent() {
  const params = useSearchParams();
  const token = params.get("token");
  const [state, setState] = useState<"loading" | "success" | "error" | "already">("loading");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (!token) { setState("error"); setMsg("Neplatný odkaz."); return; }

    fetch(`/api/cancel?token=${encodeURIComponent(token)}`, { method: "DELETE" })
      .then(async (res) => {
        const data = await res.json();
        if (res.ok) {
          setState("success");
        } else if (res.status === 404) {
          setState("already");
        } else {
          setState("error");
          setMsg(data.error ?? "Něco se pokazilo.");
        }
      })
      .catch(() => { setState("error"); setMsg("Síťová chyba."); });
  }, [token]);

  return (
    <main className="min-h-screen flex items-center justify-center px-6" style={{ background: "var(--bg)" }}>
      <div
        className="w-full max-w-md rounded-2xl p-10 text-center"
        style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
      >
        {state === "loading" && (
          <>
            <div className="text-4xl mb-4 animate-pulse" style={{ color: "var(--green)" }}>⏳</div>
            <p className="text-white/60">Rušíme rezervaci…</p>
          </>
        )}
        {state === "success" && (
          <>
            <div className="text-4xl mb-4" style={{ color: "var(--green)" }}>✓</div>
            <h1 className="text-2xl font-bold text-white mb-2">Rezervace zrušena</h1>
            <p className="text-white/60 mb-8">Tvoje místa jsou opět volná pro ostatní.</p>
            <Link
              href="/"
              className="inline-block px-8 py-3 rounded-xl font-semibold"
              style={{ background: "var(--green)", color: "var(--bg)" }}
            >
              Zpět na web →
            </Link>
          </>
        )}
        {state === "already" && (
          <>
            <div className="text-4xl mb-4">ℹ️</div>
            <h1 className="text-2xl font-bold text-white mb-2">Rezervace nenalezena</h1>
            <p className="text-white/60 mb-8">Tato rezervace již byla zrušena nebo neexistuje.</p>
            <Link href="/" className="text-sm" style={{ color: "var(--green)" }}>← Zpět na web</Link>
          </>
        )}
        {state === "error" && (
          <>
            <div className="text-4xl mb-4">⚠️</div>
            <h1 className="text-2xl font-bold text-white mb-2">Chyba</h1>
            <p className="text-white/60 mb-8">{msg}</p>
            <Link href="/moje-rezervace" className="text-sm" style={{ color: "var(--green)" }}>
              Zkusit přes profil →
            </Link>
          </>
        )}
      </div>
    </main>
  );
}

export default function CancelPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen flex items-center justify-center" style={{ background: "var(--bg)" }}>
        <p className="text-white/40">Načítám…</p>
      </main>
    }>
      <CancelContent />
    </Suspense>
  );
}
