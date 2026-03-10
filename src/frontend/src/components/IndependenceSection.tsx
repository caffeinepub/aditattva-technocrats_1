const pillars = [
  {
    title: "We do not undertake EPC or Construction works",
    desc: "Pure-play advisory — never a contractor.",
  },
  {
    title: "We do not supply equipment or materials",
    desc: "No procurement conflict of interest.",
  },
  {
    title: "We do not accept vendor commissions",
    desc: "Fully independent, always.",
  },
  {
    title: "We represent only the client's interest",
    desc: "Your success is our only metric.",
  },
];

export function IndependenceSection() {
  return (
    <section className="py-24 lg:py-32 bg-navy relative overflow-hidden">
      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.72 0.12 75) 1px, transparent 1px), linear-gradient(90deg, oklch(0.72 0.12 75) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16 lg:mb-20">
          <div className="section-eyebrow-center fade-in-up">
            <span className="text-gold text-xs font-semibold tracking-[0.2em] uppercase">
              Our Commitment
            </span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-bold text-white leading-[1.1] tracking-tight fade-in-up stagger-1 mt-5">
            We Act Solely<br />in Your Interest
          </h2>
          <p className="text-white/50 mt-6 text-[0.95rem] leading-relaxed fade-in-up stagger-2">
            Aditattva operates as a pure-play consulting and advisory organization,<br className="hidden lg:block" />
            structurally free from all conflicts of interest.
          </p>
        </div>

        {/* Pillars */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px mb-14" style={{ background: "oklch(0.22 0.045 248)" }}>
          {pillars.map((pillar, i) => (
            <div
              key={pillar.title}
              className={`p-8 fade-in-up stagger-${i + 1}`}
              style={{ background: "oklch(0.16 0.045 248)" }}
            >
              <div
                className="w-10 h-10 flex items-center justify-center mb-5"
                style={{
                  background: "oklch(0.72 0.12 75 / 0.15)",
                  border: "1px solid oklch(0.72 0.12 75 / 0.3)",
                }}
              >
                <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h4 className="font-semibold text-white text-[0.88rem] leading-snug mb-2">
                {pillar.title}
              </h4>
              <p className="text-xs text-white/40">{pillar.desc}</p>
            </div>
          ))}
        </div>

        {/* Quote */}
        <div className="max-w-3xl mx-auto fade-in-up stagger-5">
          <blockquote
            className="p-8 lg:p-10 text-center"
            style={{
              background: "oklch(0.72 0.12 75 / 0.07)",
              border: "1px solid oklch(0.72 0.12 75 / 0.2)",
            }}
          >
            <div className="text-gold text-3xl mb-4 leading-none font-display">"</div>
            <p className="font-display text-lg sm:text-xl text-white/85 italic leading-[1.7]">
              Our independence ensures unbiased recommendations, transparent governance, and maximum value for our clients — particularly for government, lender-funded, and large-scale infrastructure projects.
            </p>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
