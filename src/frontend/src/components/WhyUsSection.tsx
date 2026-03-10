const advantages = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
      </svg>
    ),
    title: "Independent Advisory",
    desc: "Unbiased, conflict-free recommendations. We hold no vendor relationships, supply no equipment, and accept no commissions.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: "Integrated Expertise",
    desc: "A unique blend of Engineering, IT, and Management Consulting under one roof, removing the need for multiple advisors.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "Digital-First Approach",
    desc: "BIM, Digital Twins, and AI-powered project delivery embedded into every engagement as standard practice.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Global Delivery",
    desc: "Scalable onsite, offshore, and hybrid delivery models for cross-border clients across India, Middle East, Africa, and SE Asia.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    title: "Global Standards",
    desc: "All engagements are aligned with ISO, World Bank, IFC, and international lending agency requirements and protocols.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    title: "Value Engineering",
    desc: "Global quality standards delivered at Indian cost efficiency — high-impact, high-integrity, without compromise.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: "Client-Centric KPIs",
    desc: "Engagement models built around measurable client outcomes, transparent governance, and milestone accountability.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    title: "Knowledge Partner",
    desc: "Capacity Building programs ensuring client self-sufficiency, long-term institutional strength, and operational readiness.",
  },
];

export function WhyUsSection() {
  return (
    <section id="why-us" className="py-24 lg:py-32 bg-[oklch(0.978_0.003_248)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 lg:mb-20">
          <div className="section-eyebrow fade-in-up">
            <span className="text-gold text-xs font-semibold tracking-[0.2em] uppercase">
              Our Differentiators
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-bold text-[oklch(0.14_0.04_248)] leading-[1.1] tracking-tight fade-in-up stagger-1 max-w-md">
              The Aditattva<br />Advantage
            </h2>
            <p className="text-[oklch(0.40_0.03_248)] max-w-sm text-sm leading-relaxed fade-in-up stagger-2 lg:text-right">
              Eight reasons why leading organisations trust<br className="hidden lg:block" />
              Aditattva as their strategic engineering partner.
            </p>
          </div>
        </div>

        {/* Advantages grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {advantages.map((adv, i) => (
            <div
              key={adv.title}
              className={`group bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg fade-in-up stagger-${Math.min(i + 1, 8)}`}
              style={{
                boxShadow: "0 1px 3px oklch(0.14 0.04 248 / 0.07), 0 1px 2px oklch(0.14 0.04 248 / 0.04)",
                border: "1px solid oklch(0.91 0.007 248)",
              }}
            >
              {/* Icon in navy square */}
              <div
                className="w-10 h-10 flex items-center justify-center mb-5"
                style={{
                  background: "oklch(0.14 0.04 248)",
                  color: "oklch(0.72 0.12 75)",
                }}
              >
                {adv.icon}
              </div>
              <h3 className="font-bold text-[oklch(0.14_0.04_248)] mb-2.5 text-[0.88rem] leading-snug tracking-tight">
                {adv.title}
              </h3>
              <p className="text-[0.78rem] text-[oklch(0.42_0.025_248)] leading-relaxed">
                {adv.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
