"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const [pw, setPw] = useState("");
  const router = useRouter();

  return (
    <main className="min-h-screen flex items-center justify-center px-6" style={{ background: "var(--bg)" }}>
      <div
        className="w-full max-w-sm rounded-2xl p-8 space-y-5"
        style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
      >
        <h1 className="text-xl font-bold text-white">Admin přístup</h1>
        <input
          type="password"
          value={pw}
          onChange={(e) => setPw(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") router.push(`/admin?pw=${encodeURIComponent(pw)}`);
          }}
          placeholder="Heslo"
          className="w-full px-4 py-3 rounded-xl text-white placeholder:text-white/30 outline-none"
          style={{ background: "#0a1a0c", border: "1px solid var(--card-border)" }}
        />
        <button
          onClick={() => router.push(`/admin?pw=${encodeURIComponent(pw)}`)}
          className="w-full py-3 rounded-xl font-semibold"
          style={{ background: "var(--green)", color: "var(--bg)" }}
        >
          Přihlásit
        </button>
      </div>
    </main>
  );
}
