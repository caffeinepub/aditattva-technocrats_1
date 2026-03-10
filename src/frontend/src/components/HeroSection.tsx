export function HeroSection() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative min-h-screen flex flex-col">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/assets/generated/hero-bg.dim_1920x1080.jpg')",
        }}
      />
      {/* Navy overlay */}
      <div
        className="absolute inset-0"
        style={{ background: "oklch(0.14 0.04 248 / 0.68)" }}
      />
      {/* Subtle gradient at bottom */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32"
        style={{
          background: "linear-gradient(to bottom, transparent, oklch(0.14 0.04 248 / 0.4))",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 lg:pt-36 pb-16">
        {/* Main Hero Text */}
        <div className="flex-1 flex flex-col justify-center">
          <div className="max-w-4xl">
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-gold" />
              <span className="text-gold text-xs font-semibold tracking-[0.2em] uppercase">
                Aditattva Technocrats Private Limited
              </span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-[5rem] font-bold text-white leading-[1.05] tracking-tight mb-7">
              Engineering Intelligence.{" "}
              <span className="text-gold-gradient">Delivering Impact.</span>
            </h1>

            <p className="text-xl sm:text-2xl text-white/75 font-light leading-relaxed mb-5 max-w-2xl">
              Independent Engineering, Project Management &amp; Digital Consulting
            </p>

            {/* Tagline strip */}
            <p className="text-sm text-gold/80 font-medium tracking-widest uppercase mb-10">
              Advisory · Engineering · Project Management · Digital Strategy · ESG · Capacity Building
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-14">
              <button
                type="button"
                onClick={() => scrollTo("#services")}
                className="btn-gold px-8 py-4 rounded-sm text-sm font-bold tracking-wider uppercase inline-flex items-center justify-center gap-2"
              >
                Explore Our Services
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => scrollTo("#contact")}
                className="btn-outline-white px-8 py-4 rounded-sm text-sm font-bold tracking-wider uppercase"
              >
                Engage With Us
              </button>
            </div>

            {/* Value Proposition Badges */}
            <div className="flex flex-wrap gap-3">
              {["Strategy-led", "Independent", "Expertise-driven", "ESG-aligned", "Digitally enabled"].map(
                (badge) => (
                  <span
                    key={badge}
                    className="px-4 py-1.5 text-xs font-semibold tracking-wider text-white/90 border border-white/25 rounded-full backdrop-blur-sm bg-white/5"
                  >
                    {badge}
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="flex justify-center pb-4">
          <button
            type="button"
            onClick={() => scrollTo("#about")}
            className="flex flex-col items-center gap-2 text-white/50 hover:text-gold transition-colors group"
          >
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <div className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent group-hover:from-gold/60" />
          </button>
        </div>
      </div>
    </section>
  );
}
