export function ContactSection() {
  return (
    <section id="contact" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 lg:mb-20">
          <div className="section-eyebrow fade-in-up">
            <span className="text-gold text-xs font-semibold tracking-[0.2em] uppercase">
              Reach Out
            </span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-bold text-[oklch(0.14_0.04_248)] leading-[1.1] tracking-tight fade-in-up stagger-1">
            Get In Touch
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: Contact Details */}
          <div className="fade-in-left stagger-2">
            <h3 className="font-display text-xl font-bold text-[oklch(0.14_0.04_248)] mb-3">
              Aditattva Technocrats Private Limited
            </h3>
            <p
              className="text-sm font-semibold tracking-wider uppercase mb-8"
              style={{ color: "oklch(0.72 0.12 75)" }}
            >
              Engineering Intelligence. Delivering Impact.
            </p>

            <div className="space-y-5 mb-10">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div
                  className="w-11 h-11 rounded-sm flex items-center justify-center shrink-0"
                  style={{ background: "oklch(0.14 0.04 248)" }}
                >
                  <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[oklch(0.14_0.04_248)] uppercase tracking-wider mb-0.5">
                    Address
                  </p>
                  <p className="text-sm text-[oklch(0.40_0.03_248)]">
                    Ratu Road, Ranchi,<br />
                    Jharkhand – 834001, India
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div
                  className="w-11 h-11 rounded-sm flex items-center justify-center shrink-0"
                  style={{ background: "oklch(0.14 0.04 248)" }}
                >
                  <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[oklch(0.14_0.04_248)] uppercase tracking-wider mb-0.5">
                    Phone
                  </p>
                  <a
                    href="tel:+919288363351"
                    className="text-sm text-[oklch(0.40_0.03_248)] hover:text-gold transition-colors"
                  >
                    +91 92883 63351
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div
                  className="w-11 h-11 rounded-sm flex items-center justify-center shrink-0"
                  style={{ background: "oklch(0.14 0.04 248)" }}
                >
                  <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[oklch(0.14_0.04_248)] uppercase tracking-wider mb-0.5">
                    Email
                  </p>
                  <a
                    href="mailto:info@aditattva.com"
                    className="text-sm text-[oklch(0.40_0.03_248)] hover:text-gold transition-colors"
                  >
                    info@aditattva.com
                  </a>
                </div>
              </div>

              {/* Website */}
              <div className="flex items-start gap-4">
                <div
                  className="w-11 h-11 rounded-sm flex items-center justify-center shrink-0"
                  style={{ background: "oklch(0.14 0.04 248)" }}
                >
                  <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[oklch(0.14_0.04_248)] uppercase tracking-wider mb-0.5">
                    Website
                  </p>
                  <a
                    href="https://www.aditattva.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[oklch(0.40_0.03_248)] hover:text-gold transition-colors"
                  >
                    www.aditattva.com
                  </a>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <a
              href="mailto:info@aditattva.com?subject=Project Inquiry - Aditattva Technocrats"
              className="inline-flex items-center gap-2 px-8 py-4 btn-gold rounded-sm text-sm font-bold tracking-wider uppercase"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Send an Email
            </a>
          </div>

          {/* Right: Inquiry Note */}
          <div className="fade-in-right stagger-3">
            <div
              className="p-8 lg:p-10 h-full"
              style={{
                background: "linear-gradient(160deg, oklch(0.14 0.04 248) 0%, oklch(0.20 0.06 250) 100%)",
              }}
            >
              <h3 className="font-display text-xl font-bold text-white mb-5">
                Partner With Us
              </h3>
              <p className="text-white/70 leading-relaxed mb-8">
                For project inquiries, strategic partnerships, and consultancy engagements, reach us at the details provided. We typically respond within 24 business hours.
              </p>

              <div className="space-y-4">
                {[
                  { icon: "🏗️", label: "Infrastructure & Engineering Projects" },
                  { icon: "💻", label: "Digital Transformation Advisory" },
                  { icon: "📋", label: "Project Management Consultancy" },
                  { icon: "🌱", label: "ESG & Sustainability Advisory" },
                  { icon: "🤝", label: "Strategic Alliances & Partnerships" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3">
                    <span className="text-xl">{item.icon}</span>
                    <span className="text-sm text-white/80">{item.label}</span>
                  </div>
                ))}
              </div>

              <div
                className="mt-8 p-4 rounded-sm"
                style={{ background: "oklch(0.72 0.12 75 / 0.12)", border: "1px solid oklch(0.72 0.12 75 / 0.25)" }}
              >
                <p className="text-xs text-gold font-semibold uppercase tracking-wider mb-1">
                  Global Reach
                </p>
                <p className="text-sm text-white/70">
                  Active in India · Expanding to Middle East, Africa & SE Asia
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
