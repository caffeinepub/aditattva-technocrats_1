const stages = [
  {
    num: "01",
    title: "Discovery & Assessment",
    desc: "Due diligence, stakeholder interviews, and comprehensive risk identification",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Strategy & Design",
    desc: "Conceptualization, techno-economic analysis, feasibility studies and FEED",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Engineering & Architecture",
    desc: "Detailed engineering, BIM digital design, and IT/OT architecture",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Tendering & Procurement",
    desc: "Bid process management, tender documentation, and vendor evaluation",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    num: "05",
    title: "Construction Supervision",
    desc: "Construction oversight, QA/QC, HSE monitoring and contract administration",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    num: "06",
    title: "Testing & Commissioning",
    desc: "Performance testing, system integration, and formal handover management",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    num: "07",
    title: "Optimization & Enablement",
    desc: "Operational advisory, digital twin utilization, and capacity building",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
];

export function LifecycleSection() {
  return (
    <section id="lifecycle" className="py-24 lg:py-32 bg-[oklch(0.96_0.006_248)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 lg:mb-20">
          <div className="section-eyebrow fade-in-up">
            <span className="text-gold text-xs font-semibold tracking-[0.2em] uppercase">
              Our Process
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-bold text-[oklch(0.14_0.04_248)] leading-[1.1] tracking-tight fade-in-up stagger-1 max-w-2xl">
              The Aditattva<br />Consulting Lifecycle
            </h2>
            <p className="text-[oklch(0.40_0.03_248)] max-w-sm text-sm leading-relaxed fade-in-up stagger-2 lg:text-right">
              A structured, stage-gate framework guiding clients from<br className="hidden lg:block" /> concept through operational excellence.
            </p>
          </div>
        </div>

        {/* Desktop: rectangular step cards with gold connecting rail */}
        <div className="hidden lg:block">
          {/* Gold rail */}
          <div className="relative mb-0">
            <div
              className="absolute top-0 left-0 right-0 h-0.5"
              style={{
                background: "linear-gradient(90deg, oklch(0.72 0.12 75 / 0.15) 0%, oklch(0.72 0.12 75) 8%, oklch(0.72 0.12 75) 92%, oklch(0.72 0.12 75 / 0.15) 100%)",
              }}
            />
          </div>
          <div className="grid grid-cols-7 gap-3 pt-0">
            {stages.map((stage, i) => (
              <div
                key={stage.num}
                className={`lifecycle-card bg-white rounded-none fade-in-up stagger-${Math.min(i + 1, 8)}`}
                style={{
                  borderTop: "3px solid oklch(0.72 0.12 75)",
                }}
              >
                {/* Number + Icon header */}
                <div
                  className="flex items-center justify-between px-4 pt-5 pb-3"
                  style={{ borderBottom: "1px solid oklch(0.93 0.006 248)" }}
                >
                  <span
                    className="font-black text-xl tracking-tight"
                    style={{ color: "oklch(0.72 0.12 75)" }}
                  >
                    {stage.num}
                  </span>
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{
                      background: "oklch(0.14 0.04 248)",
                      color: "oklch(0.72 0.12 75)",
                    }}
                  >
                    {stage.icon}
                  </div>
                </div>
                {/* Content */}
                <div className="px-4 py-4">
                  <h4 className="font-bold text-[oklch(0.14_0.04_248)] text-xs leading-snug mb-2 uppercase tracking-wide">
                    {stage.title}
                  </h4>
                  <p className="text-[10px] text-[oklch(0.45_0.025_248)] leading-relaxed">
                    {stage.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile: clean vertical steps */}
        <div className="lg:hidden">
          <div className="relative pl-8">
            {/* Vertical line */}
            <div
              className="absolute left-3 top-3 bottom-3 w-px"
              style={{ background: "linear-gradient(180deg, oklch(0.72 0.12 75), oklch(0.72 0.12 75 / 0.2))" }}
            />
            <div className="space-y-0">
              {stages.map((stage, i) => (
                <div
                  key={stage.num}
                  className={`relative flex gap-5 pb-8 fade-in-left stagger-${Math.min(i + 1, 8)}`}
                >
                  {/* Node */}
                  <div
                    className="absolute -left-8 top-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-black z-10"
                    style={{
                      background: i === 0 ? "oklch(0.72 0.12 75)" : "oklch(0.14 0.04 248)",
                      color: i === 0 ? "oklch(0.14 0.04 248)" : "oklch(0.72 0.12 75)",
                      border: "2px solid oklch(0.72 0.12 75)",
                    }}
                  >
                    {i + 1}
                  </div>
                  {/* Content */}
                  <div
                    className="bg-white rounded-sm p-4 w-full"
                    style={{ border: "1px solid oklch(0.91 0.007 248)", borderLeft: "3px solid oklch(0.72 0.12 75)" }}
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-xs font-bold text-gold uppercase tracking-wider">{stage.num}</span>
                      <span className="font-bold text-[oklch(0.14_0.04_248)] text-sm">{stage.title}</span>
                    </div>
                    <p className="text-xs text-[oklch(0.45_0.025_248)] leading-relaxed">{stage.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
