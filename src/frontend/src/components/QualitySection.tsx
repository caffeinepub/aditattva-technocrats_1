const isoStandards = [
  {
    code: "ISO 9001",
    title: "Quality Management",
    desc: "Systematic processes ensuring consistent quality delivery across all engagements.",
    status: "Under Implementation",
    icon: "🏅",
  },
  {
    code: "ISO 45001",
    title: "Occupational Health & Safety",
    desc: "Comprehensive OHS management ensuring zero-harm operations on all projects.",
    status: "Under Implementation",
    icon: "🛡️",
  },
  {
    code: "ISO 14001",
    title: "Environmental Management",
    desc: "Structured environmental responsibility embedded into our delivery approach.",
    status: "Under Implementation",
    icon: "🌿",
  },
];

export function QualitySection() {
  return (
    <section className="py-24 lg:py-32 bg-[oklch(0.96_0.006_248)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 lg:mb-20">
          <div className="section-eyebrow fade-in-up">
            <span className="text-gold text-xs font-semibold tracking-[0.2em] uppercase">
              Standards &amp; Compliance
            </span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-bold text-[oklch(0.14_0.04_248)] leading-[1.1] tracking-tight fade-in-up stagger-1 max-w-md">
            Quality, Safety<br />&amp; Compliance
          </h2>
        </div>

        {/* ISO Cards */}
        <div className="grid sm:grid-cols-3 gap-5 mb-10">
          {isoStandards.map((std, i) => (
            <div
              key={std.code}
              className={`bg-white p-8 text-center fade-in-up stagger-${i + 1}`}
              style={{
                boxShadow: "0 1px 3px oklch(0.14 0.04 248 / 0.07)",
                border: "1px solid oklch(0.91 0.007 248)",
              }}
            >
              <div className="text-4xl mb-4">{std.icon}</div>
              <div
                className="inline-block px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase mb-3"
                style={{
                  background: "oklch(0.14 0.04 248)",
                  color: "oklch(0.72 0.12 75)",
                }}
              >
                {std.code}
              </div>
              <h3 className="font-bold text-[oklch(0.14_0.04_248)] mb-2">{std.title}</h3>
              <p className="text-sm text-[oklch(0.40_0.03_248)] leading-relaxed mb-4">{std.desc}</p>
              <span
                className="text-xs font-semibold px-3 py-1 rounded-full"
                style={{
                  background: "oklch(0.72 0.12 75 / 0.12)",
                  color: "oklch(0.55 0.10 75)",
                  border: "1px solid oklch(0.72 0.12 75 / 0.3)",
                }}
              >
                {std.status}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom row: SDG + Philosophy */}
        <div className="grid sm:grid-cols-2 gap-6">
          {/* UN SDG Badge */}
          <div
            className="p-6 rounded-sm flex items-start gap-5 fade-in-left stagger-4"
            style={{
              background: "white",
              border: "1px solid oklch(0.88 0.01 248)",
            }}
          >
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center shrink-0 text-2xl"
              style={{ background: "oklch(0.60 0.15 200 / 0.12)" }}
            >
              🌍
            </div>
            <div>
              <h4 className="font-bold text-[oklch(0.14_0.04_248)] mb-1">UN SDG Commitment</h4>
              <p className="text-sm text-[oklch(0.40_0.03_248)]">
                All advisory services are aligned with the United Nations Sustainable Development Goals, embedding social and environmental responsibility into every engagement.
              </p>
            </div>
          </div>

          {/* Philosophy */}
          <div
            className="p-6 rounded-sm flex items-start gap-5 fade-in-right stagger-5"
            style={{
              background: "linear-gradient(135deg, oklch(0.14 0.04 248), oklch(0.20 0.06 250))",
            }}
          >
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center shrink-0 text-2xl"
              style={{ background: "oklch(0.72 0.12 75 / 0.2)" }}
            >
              ✅
            </div>
            <div>
              <h4 className="font-bold text-gold mb-1">Our Philosophy</h4>
              <p className="font-display text-lg text-white italic leading-relaxed">
                "Zero-harm, first-time-right advisory approach."
              </p>
              <p className="text-sm text-white/60 mt-2">
                Precision, diligence, and accountability on every project, every time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
