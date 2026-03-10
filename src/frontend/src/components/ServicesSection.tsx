interface ServiceCard {
  icon: React.ReactNode;
  title: string;
  num: string;
  bullets: string[];
}

const services: ServiceCard[] = [
  {
    num: "01",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    title: "Engineering Consulting & Advisory",
    bullets: [
      "Feasibility Studies & Technical Due Diligence",
      "Independent Engineer (IE) Services",
      "Lender's Engineer & Fund Management Advisory",
      "Risk Assessment & Mitigation Planning",
    ],
  },
  {
    num: "02",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    ),
    title: "Engineering & Design Services",
    bullets: [
      "Basic & Detailed Engineering Design",
      "Architectural & Structural Design",
      "BIM-based Digital Design Solutions",
      "Cost Estimation, BOQ & Technical Specs",
    ],
  },
  {
    num: "03",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
      </svg>
    ),
    title: "Project Management Consultancy (PMC/PMO)",
    bullets: [
      "Owner's Engineer Services",
      "Project Planning, Scheduling & Controls",
      "Procurement Management & Contract Admin",
      "Construction Supervision & Site Monitoring",
    ],
  },
  {
    num: "04",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    title: "EPCM / Construction Management",
    bullets: [
      "Procurement Strategy & Tender Management",
      "QA/QC Oversight & HSE Monitoring",
      "Construction Supervision & Contract Admin",
      "Commissioning Support & Project Close-Out",
    ],
  },
  {
    num: "05",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "MEP & Specialized Systems",
    bullets: [
      "HVAC, Mechanical & Firefighting Systems",
      "Electrical Systems Design",
      "BMS, ELV/ICT, Fire Alarm & CCTV",
      "Data Center Infrastructure Design",
    ],
  },
  {
    num: "06",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "Digital & IT Consulting",
    bullets: [
      "IT Strategy & Digital Transformation",
      "Enterprise Platforms (ERP, CRM)",
      "AI/ML, Data Analytics & Cybersecurity",
      "Software & Application Development",
    ],
  },
  {
    num: "07",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
      </svg>
    ),
    title: "Smart Systems & Industry 4.0",
    bullets: [
      "IIoT & Connected Asset Advisory",
      "Digital Twin Development",
      "IT–OT Convergence Strategy",
      "Smart Manufacturing & Factory Automation",
    ],
  },
  {
    num: "08",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "ESG & Sustainability Advisory",
    bullets: [
      "Environmental Impact Assessment (EIA)",
      "Carbon Footprint & GHG Accounting",
      "Net-Zero & Decarbonization Roadmaps",
      "Green Building Certification (LEED, IGBC)",
    ],
  },
  {
    num: "09",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    title: "Capacity Building & Training",
    bullets: [
      "Organizational Training Programs",
      "Knowledge Transfer & Skill Development",
      "Institutional Strengthening",
      "Asset Management & O&M Advisory",
    ],
  },
  {
    num: "10",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Cross-Border Advisory",
    bullets: [
      "International Market Entry Strategy",
      "EPC Contractor Bid Advisory",
      "Regulatory Frameworks Navigation",
      "Cross-Border Feasibility Studies",
    ],
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 lg:mb-20">
          <div className="section-eyebrow fade-in-up">
            <span className="text-gold text-xs font-semibold tracking-[0.2em] uppercase">
              What We Do
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-bold text-[oklch(0.14_0.04_248)] leading-[1.1] tracking-tight fade-in-up stagger-1 max-w-xl">
              Our Service<br />Portfolio
            </h2>
            <p className="text-[oklch(0.40_0.03_248)] max-w-sm text-sm leading-relaxed fade-in-up stagger-2 lg:text-right">
              Integrated advisory and consulting solutions<br className="hidden lg:block" /> across the full engineering and digital value chain.
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[oklch(0.91_0.007_248)]">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`service-card bg-white p-7 lg:p-8 flex flex-col fade-in-up stagger-${Math.min(i % 6 + 1, 8)}`}
            >
              {/* Top: number + icon */}
              <div className="flex items-start justify-between mb-6">
                <span
                  className="font-black text-3xl leading-none"
                  style={{ color: "oklch(0.91 0.007 248)" }}
                >
                  {service.num}
                </span>
                <div
                  className="w-11 h-11 rounded-sm flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg, oklch(0.14 0.04 248), oklch(0.22 0.055 249))",
                    color: "oklch(0.72 0.12 75)",
                  }}
                >
                  {service.icon}
                </div>
              </div>

              {/* Title */}
              <h3 className="font-bold text-[oklch(0.14_0.04_248)] text-[0.95rem] leading-snug mb-4 tracking-tight">
                {service.title}
              </h3>

              {/* Divider */}
              <div
                className="w-8 h-px mb-5"
                style={{ background: "oklch(0.72 0.12 75)" }}
              />

              {/* Bullets */}
              <ul className="space-y-2.5 flex-1">
                {service.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5 text-[0.8rem] text-[oklch(0.42_0.025_248)] leading-snug">
                    <span
                      className="mt-1.5 w-1 h-1 rounded-full shrink-0"
                      style={{ background: "oklch(0.72 0.12 75)" }}
                    />
                    {bullet}
                  </li>
                ))}
              </ul>

              {/* Learn more link */}
              <div className="mt-6 pt-4" style={{ borderTop: "1px solid oklch(0.93 0.005 248)" }}>
                <span className="text-xs font-semibold text-gold tracking-wider uppercase flex items-center gap-1.5 group-hover:gap-2.5 transition-all">
                  Learn more
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
