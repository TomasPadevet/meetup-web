export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden"
      style={{ background: "var(--bg)" }}
    >
      {/* Geometric accent lines from slide style */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(135deg, transparent 60%, rgba(96,199,15,0.06) 100%)`,
        }}
      />
      <div
        aria-hidden
        className="absolute bottom-0 right-0 w-[60vw] h-[60vw] max-w-3xl max-h-3xl pointer-events-none"
        style={{
          border: "1px solid rgba(96,199,15,0.15)",
          clipPath: "polygon(100% 0, 100% 100%, 0 100%)",
          transform: "translate(20%, 20%)",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
        {/* Logo */}
        <div className="flex justify-center mb-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-aux.svg"
            alt="AsociaceUX"
            className="h-10 w-auto"
          />
        </div>

        <p
          className="text-sm font-semibold tracking-[0.25em] uppercase"
          style={{ color: "var(--green)" }}
        >
          UX & Design Meetup
        </p>

        <h1 className="text-5xl sm:text-7xl font-bold leading-tight text-white">
          Speed<br />
          <span style={{ color: "var(--green)" }}>Mentoring</span>
        </h1>

        <p className="text-xl text-white/70 max-w-xl mx-auto leading-relaxed">
          Sedni si naproti zkušenému designérovi a proberte, co tě zajímá.
          Dvě kola, jedna šance — vyber si mentory, kteří ti dají nejvíc.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center text-white/60 text-sm">
          <span className="flex items-center gap-2">
            <span style={{ color: "var(--green)" }}>●</span>
            Čtvrtek 25. června 2026 od 18:30
          </span>
          <span className="hidden sm:block opacity-30">·</span>
          <span className="flex items-center gap-2">
            <span style={{ color: "var(--green)" }}>●</span>
            Kanceláře MEWS, I. P. Pavlova, Praha
          </span>
        </div>

        <a
          href="#rezervace"
          className="cta-btn inline-block px-10 py-4 text-base font-semibold rounded-full transition-all duration-200"
        >
          Zarezervovat místo →
        </a>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8" style={{ background: "var(--green)" }} />
      </div>
    </section>
  );
}
