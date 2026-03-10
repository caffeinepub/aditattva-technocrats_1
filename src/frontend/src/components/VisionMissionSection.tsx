const missionPoints = [
  "Deliver world-class engineering and management advisory with precision",
  "Enable enterprise-wide digital transformation and IT modernization",
  "Ensure safety, sustainability, and resilience through design and oversight",
  "Build long-term partnerships founded on integrity, innovation, and excellence",
];

const coreValues = [
  { label: "Integrity", desc: "Ethical, transparent, independent advisory" },
  { label: "Innovation", desc: "Technology-driven problem solving" },
  { label: "Excellence", desc: "Global standards in quality and performance" },
  { label: "Collaboration", desc: "Partnership-led engagement" },
  { label: "Sustainability", desc: "Environmental, social, and economic responsibility" },
  { label: "Resilience", desc: "Future-ready and adaptable solutions" },
];

export function VisionMissionSection() {
  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 lg:mb-20">
          <div className="section-eyebrow fade-in-up">
            <span className="text-gold text-xs font-semibold tracking-[0.2em] uppercase">
              Who We Are
            </span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-bold text-[oklch(0.14_0.04_248)] leading-[1.1] tracking-tight fade-in-up stagger-1 max-w-md">
            Vision, Mission<br />&amp; Values
          </h2>
        </div>

        {/* 3 Column Layout */}
        <div className="grid lg:grid-cols-3 gap-5 mb-14">
          {/* Vision */}
          <div className="fade-in-left stagger-2">
            <div className="h-full p-8" style={{ background: "oklch(0.14 0.04 248)" }}>
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-9 h-9 flex items-center justify-center"
                  style={{ background: "oklch(0.72 0.12 75 / 0.2)" }}
                >
                  <svg className="w-4 h-4 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <h3 className="font-bold text-gold uppercase tracking-[0.15em] text-xs">Vision</h3>
              </div>
              <p className="font-display text-[1.1rem] text-white leading-[1.75]">
                To be a globally trusted engineering and digital consulting partner enabling sustainable growth, intelligent infrastructure, and digitally empowered enterprises.
              </p>
            </div>
          </div>

          {/* Mission */}
          <div className="fade-in-up stagger-3">
            <div
              className="h-full p-8"
              style={{
                background: "oklch(0.978 0.003 248)",
                border: "1px solid oklch(0.91 0.007 248)",
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-9 h-9 flex items-center justify-center"
                  style={{ background: "oklch(0.72 0.12 75 / 0.12)" }}
                >
                  <svg className="w-4 h-4 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="font-bold text-[oklch(0.14_0.04_248)] uppercase tracking-[0.15em] text-xs">Mission</h3>
              </div>
              <ul className="space-y-4">
                {missionPoints.map((point, i) => (
                  <li key={point} className="flex items-start gap-3 text-[0.85rem] text-[oklch(0.30_0.04_238)] leading-snug">
                    <span
                      className="mt-1 font-black text-xs shrink-0"
                      style={{ color: "oklch(0.72 0.12 75)" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Purpose */}
          <div className="fade-in-right stagger-4">
            <div
              className="h-full p-8"
              style={{
                background: "linear-gradient(160deg, oklch(0.72 0.12 75) 0%, oklch(0.80 0.13 78) 100%)",
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-9 h-9 bg-white/20 flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="font-bold text-[oklch(0.12_0.04_248)] uppercase tracking-[0.15em] text-xs">Purpose</h3>
              </div>
              <p className="font-display text-[1.1rem] text-[oklch(0.12_0.04_248)] leading-[1.75]">
                To create long-term value by engineering intelligent, sustainable, and resilient systems that drive economic growth and social impact.
              </p>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="fade-in-up stagger-5">
          <h3 className="font-bold text-[oklch(0.14_0.04_248)] uppercase tracking-[0.15em] text-xs mb-7 text-center">
            Core Values
          </h3>
          <div className="flex flex-wrap justify-center gap-2.5">
            {coreValues.map((value) => (
              <div key={value.label} className="group relative">
                <div
                  className="px-6 py-3 text-sm font-semibold text-[oklch(0.14_0.04_248)] transition-all duration-200 cursor-default hover:bg-[oklch(0.14_0.04_248)] hover:text-white"
                  style={{ border: "1.5px solid oklch(0.72 0.12 75)" }}
                >
                  {value.label}
                </div>
                {/* Tooltip */}
                <div
                  className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 text-xs text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10"
                  style={{ background: "oklch(0.14 0.04 248)" }}
                >
                  {value.desc}
                  <div
                    className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent"
                    style={{ borderTopColor: "oklch(0.14 0.04 248)" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
