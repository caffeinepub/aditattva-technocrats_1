export function Footer() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[oklch(0.10_0.03_248)]" style={{ borderTop: "1px solid oklch(0.25 0.04 248)" }}>
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <img
                src="/assets/generated/logo-mark-transparent.dim_200x200.png"
                alt="Aditattva Technocrats Logo"
                className="w-12 h-12 object-contain"
              />
              <div>
                <div className="font-black text-white tracking-widest text-sm uppercase">ADITATTVA</div>
                <div className="text-xs tracking-wider text-gold uppercase font-medium">TECHNOCRATS</div>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-4 max-w-sm">
              An independent, multidisciplinary engineering and digital consulting firm. Operating at the convergence of physical assets and digital intelligence.
            </p>
            <p className="font-display text-base italic text-gold/80">
              "Engineering Intelligence. Delivering Impact."
            </p>

            {/* Contact mini */}
            <div className="mt-6 space-y-1.5 text-xs text-white/40">
              <p>📍 Ratu Road, Ranchi, Jharkhand – 834001, India</p>
              <p>📞 +91 92883 63351</p>
              <p>✉️ info@aditattva.com</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white/80 font-semibold uppercase tracking-wider text-xs mb-5">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: "About Us", href: "#about" },
                { label: "Services", href: "#services" },
                { label: "Industries", href: "#industries" },
                { label: "Why Aditattva", href: "#why-us" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.href)}
                    className="text-sm text-white/50 hover:text-gold transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white/80 font-semibold uppercase tracking-wider text-xs mb-5">
              Services
            </h4>
            <ul className="space-y-2.5">
              {[
                "Engineering Advisory",
                "Project Management (PMC)",
                "Digital & IT Consulting",
                "ESG & Sustainability",
                "Smart Systems & IoT",
                "Cross-Border Advisory",
              ].map((service) => (
                <li key={service}>
                  <button
                    type="button"
                    onClick={() => scrollTo("#services")}
                    className="text-sm text-white/50 hover:text-gold transition-colors text-left"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        className="border-t"
        style={{ borderColor: "oklch(0.22 0.04 248)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/35">
            <div className="text-center sm:text-left">
              <p>© 2025 Aditattva Technocrats Private Limited. All rights reserved.</p>
              <p className="mt-0.5">Legal Name: Aditattva Technocrats Private Limited · Incorporated in India</p>
            </div>
            <div className="flex items-center gap-1 text-white/25">
              Built with{" "}
              <span className="text-gold/60">♥</span>
              {" "}using{" "}
              <a
                href="https://caffeine.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold/60 transition-colors"
              >
                caffeine.ai
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
