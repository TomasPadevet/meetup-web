const steps = [
  {
    number: "01",
    title: "Vyber si mentory",
    desc: "Prohlédni si seznam mentorů a jejich zaměření. Vyber jednoho pro první kolo a jednoho pro druhé.",
  },
  {
    number: "02",
    title: "Zarezervuj místo",
    desc: "Zadej jméno a email, potvrď rezervaci. U každého mentora jsou maximálně 4 místa — kdo dřív přijde.",
  },
  {
    number: "03",
    title: "Přijď a ptej se",
    desc: "Na místě se posadíš ke svému mentorovi. Po 30 minutách se přesuneš ke druhému. Pak pivo.",
  },
];

export default function About() {
  return (
    <section className="py-24 px-6" style={{ background: "var(--bg)" }}>
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <p
              className="text-xs font-semibold tracking-[0.25em] uppercase mb-4"
              style={{ color: "var(--green)" }}
            >
              Jak to funguje
            </p>
            <h2 className="text-4xl font-bold text-white leading-tight">
              Speed mentoring<br />pro juniory
            </h2>
            <p className="mt-6 text-white/60 leading-relaxed">
              Přijde 14–20 zkušených UX a product designérů. Ty si vybereš dva,
              ke kterým si chceš sednout. Každé kolo trvá přibližně 30 minut —
              dost na to, aby ses dostal/a k věci. Pak pivo a networking.
            </p>
            <p className="mt-4 text-white/60 leading-relaxed">
              Akci pořádá <span className="text-white">Asociace UX</span> —
              profesní organizace UX designérů v Česku.
            </p>
          </div>

          <div className="space-y-8">
            {steps.map((step) => (
              <div key={step.number} className="flex gap-6">
                <span
                  className="text-3xl font-bold shrink-0 leading-none"
                  style={{ color: "var(--green)" }}
                >
                  {step.number}
                </span>
                <div>
                  <h3 className="text-white font-semibold text-lg">{step.title}</h3>
                  <p className="text-white/60 mt-1 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
