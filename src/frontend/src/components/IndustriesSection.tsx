const industries = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    title: "Infrastructure",
    desc: "Smart Cities, Transportation, Roads, Bridges, Railways, Airports, Water & Environment Management",
    num: "01",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Power & Energy",
    desc: "Power Distribution, Renewable Energy, Oil & Gas, Petrochemicals, Mining, Metals & Cement",
    num: "02",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
      </svg>
    ),
    title: "Digital Infrastructure",
    desc: "Data Centers, IT Parks, Telecom Networks, and Commercial Real Estate",
    num: "03",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Industrial",
    desc: "Manufacturing, Process Industries, Factory Automation & Industry 4.0 / 5.0 Advisory",
    num: "04",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: "Social Sector",
    desc: "Healthcare, Education Infrastructure, Agriculture & Rural Development",
    num: "05",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
      </svg>
    ),
    title: "Government & Public Sector",
    desc: "Policy Advisory, Institutional Strengthening, PSUs, Multilateral Funded Projects",
    num: "06",
  },
];

export function IndustriesSection() {
  return (
    <section id="industries" className="py-24 lg:py-32 bg-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 lg:mb-20">
          <div className="section-eyebrow fade-in-up">
            <span className="text-gold text-xs font-semibold tracking-[0.2em] uppercase">
              Sectors We Serve
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-bold text-white leading-[1.1] tracking-tight fade-in-up stagger-1 max-w-xl">
              Industries &<br />Domain Expertise
            </h2>
            <p className="text-white/50 max-w-sm text-sm leading-relaxed fade-in-up stagger-2 lg:text-right">
              Deep sector knowledge across critical industries<br className="hidden lg:block" />
              driving economic growth and social development.
            </p>
          </div>
        </div>

        {/* Industry Grid — no gap, borderline separated */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: "oklch(0.22 0.045 248)" }}>
          {industries.map((industry, i) => (
            <div
              key={industry.title}
              className={`industry-tile p-8 lg:p-10 flex flex-col fade-in-up stagger-${Math.min(i + 1, 8)}`}
              style={{ background: "oklch(0.16 0.045 248)" }}
            >
              {/* Number tag */}
              <span
                className="text-xs font-black tracking-widest mb-5 block"
                style={{ color: "oklch(0.72 0.12 75 / 0.5)" }}
              >
                {industry.num}
              </span>

              {/* Icon */}
              <div
                className="w-14 h-14 flex items-center justify-center mb-6"
                style={{
                  background: "oklch(0.72 0.12 75 / 0.10)",
                  color: "oklch(0.72 0.12 75)",
                  border: "1px solid oklch(0.72 0.12 75 / 0.2)",
                }}
              >
                {industry.icon}
              </div>

              <h3 className="font-bold text-white text-lg leading-snug mb-3 tracking-tight">
                {industry.title}
              </h3>

              <p className="text-[0.82rem] text-white/50 leading-relaxed flex-1">
                {industry.desc}
              </p>

              {/* Bottom rule that brightens to gold on hover (via parent class) */}
              <div
                className="mt-8 h-px w-8"
                style={{ background: "oklch(0.72 0.12 75 / 0.35)" }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
