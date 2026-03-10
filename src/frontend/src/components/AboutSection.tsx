export function AboutSection() {
  const whoWeServe = [
    "Central, State & Local Governments",
    "Public Sector Entities & Utilities",
    "Multilateral Funding Agencies (World Bank, ADB)",
    "Infrastructure Developers & Asset Owners",
    "Industrial & Manufacturing Enterprises",
    "Real Estate & Commercial Developers",
    "IT Parks, Data Centers & Digital Infrastructure",
  ];

  return (
    <section id="about" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header — left-aligned, generous bottom space */}
        <div className="mb-16 lg:mb-20">
          <div className="section-eyebrow fade-in-up">
            <span className="text-gold text-xs font-semibold tracking-[0.2em] uppercase">
              Our Story
            </span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-bold text-[oklch(0.14_0.04_248)] leading-[1.1] tracking-tight fade-in-up stagger-1 max-w-lg">
            About<br />Aditattva
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-start">
          {/* Left Content */}
          <div className="fade-in-left stagger-2">
            {/* Name Etymology Box */}
            <div
              className="mb-10 p-7"
              style={{
                borderLeft: "3px solid oklch(0.72 0.12 75)",
                background: "linear-gradient(135deg, oklch(0.97 0.004 248), oklch(0.955 0.018 78))",
              }}
            >
              <p className="text-[0.65rem] font-bold tracking-[0.2em] uppercase text-gold mb-3">
                The Name's Origin
              </p>
              <p className="font-display text-xl font-semibold text-[oklch(0.14_0.04_248)] leading-relaxed">
                <span className="text-gold">Adi (आदि)</span>
                <span className="mx-2 text-[oklch(0.72_0.12_75)/40%]">—</span>
                Primordial / Foundational
              </p>
              <p className="font-display text-xl font-semibold text-[oklch(0.14_0.04_248)] leading-relaxed mt-1">
                <span className="text-gold">Tattva (तत्त्व)</span>
                <span className="mx-2 text-[oklch(0.72_0.12_75)/40%]">—</span>
                Fundamental Principle / Truth
              </p>
            </div>

            <h3 className="font-display text-2xl font-bold text-[oklch(0.14_0.04_248)] mb-5 leading-snug">
              From Ancient Roots to<br />Modern Engineering
            </h3>

            <p className="text-[oklch(0.30_0.04_238)] leading-[1.8] mb-5 text-[0.95rem]">
              While our name is rooted in tradition, our methodology is strictly modern. Aditattva represents
              the application of <strong className="text-[oklch(0.14_0.04_248)]">"First-Principles Thinking"</strong> — stripping away
              assumptions to solve complex engineering challenges from the ground up.
            </p>

            <p className="text-[oklch(0.30_0.04_238)] leading-[1.8] mb-10 text-[0.95rem]">
              We combine timeless engineering fundamentals with future-ready digital intelligence — grounded in
              fundamentals, enabling us to build the intelligent, resilient infrastructure of tomorrow.
              Headquartered in Ranchi, India, with capabilities designed for global delivery across the
              Middle East, Africa, and SE Asia.
            </p>

            {/* Who We Serve */}
            <div className="mb-8">
              <h4
                className="font-bold text-[oklch(0.14_0.04_248)] uppercase tracking-[0.12em] text-xs mb-5"
                style={{ paddingBottom: "0.75rem", borderBottom: "1px solid oklch(0.91 0.007 248)" }}
              >
                Who We Serve
              </h4>
              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
                {whoWeServe.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[0.82rem] text-[oklch(0.30_0.04_238)] leading-snug">
                    <span
                      className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ background: "oklch(0.72 0.12 75)" }}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Corporate Details Bar */}
            <div
              className="p-6 grid sm:grid-cols-2 gap-4"
              style={{ background: "oklch(0.14 0.04 248)" }}
            >
              {[
                {
                  label: "Address",
                  value: "Ratu Road, Ranchi, Jharkhand – 834001, India",
                  icon: (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  ),
                },
                {
                  label: "Phone",
                  value: "+91 92883 63351",
                  icon: (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  ),
                },
                {
                  label: "Email",
                  value: "info@aditattva.com",
                  icon: (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  ),
                },
                {
                  label: "Website",
                  value: "www.aditattva.com",
                  icon: (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                    </svg>
                  ),
                },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-2.5">
                  <span className="text-gold mt-0.5 shrink-0">{item.icon}</span>
                  <div>
                    <p className="text-[0.65rem] font-bold uppercase tracking-widest text-white/40 mb-0.5">{item.label}</p>
                    <p className="text-[0.82rem] text-white/75">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="fade-in-right stagger-3">
            <div className="relative">
              <img
                src="/assets/generated/about-visual.dim_800x600.jpg"
                alt="Aditattva team of engineering consultants working on infrastructure projects"
                className="w-full h-auto"
                style={{ boxShadow: "0 24px 64px oklch(0.14 0.04 248 / 0.18)" }}
              />
              {/* Decorative offset frame */}
              <div
                className="absolute -bottom-5 -right-5 w-full h-full -z-10 hidden lg:block"
                style={{ border: "2px solid oklch(0.72 0.12 75 / 0.22)" }}
              />
              {/* Stats overlay */}
              <div
                className="absolute bottom-0 left-0 right-0 p-6"
                style={{ background: "linear-gradient(to top, oklch(0.14 0.04 248 / 0.97) 60%, transparent)" }}
              >
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div
                      className="font-display text-3xl font-bold mb-1"
                      style={{ color: "oklch(0.82 0.13 80)" }}
                    >
                      10+
                    </div>
                    <div className="text-[0.7rem] text-white/55 uppercase tracking-wider">Years Experience</div>
                  </div>
                  <div style={{ borderLeft: "1px solid oklch(1 0 0 / 0.08)", borderRight: "1px solid oklch(1 0 0 / 0.08)" }}>
                    <div
                      className="font-display text-3xl font-bold mb-1"
                      style={{ color: "oklch(0.82 0.13 80)" }}
                    >
                      10
                    </div>
                    <div className="text-[0.7rem] text-white/55 uppercase tracking-wider">Service Verticals</div>
                  </div>
                  <div>
                    <div
                      className="font-display text-3xl font-bold mb-1"
                      style={{ color: "oklch(0.82 0.13 80)" }}
                    >
                      4+
                    </div>
                    <div className="text-[0.7rem] text-white/55 uppercase tracking-wider">Global Regions</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
