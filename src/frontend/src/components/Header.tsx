import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Industries", href: "#industries" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/98 backdrop-blur-sm"
          : "bg-transparent"
      }`}
      style={scrolled ? { boxShadow: "0 1px 0 oklch(0.91 0.007 248), 0 4px 20px oklch(0.14 0.04 248 / 0.06)" } : {}}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <button
            type="button"
            onClick={() => handleNavClick("#home")}
            className="flex items-center gap-3 group"
          >
            <img
              src="/assets/generated/logo-mark-transparent.dim_200x200.png"
              alt="Aditattva Logo"
              className="w-10 h-10 lg:w-12 lg:h-12 object-contain"
            />
            <div className="flex flex-col leading-tight">
              <span
                className={`font-black text-sm lg:text-base tracking-widest uppercase transition-colors duration-300 ${
                  scrolled ? "text-[oklch(0.14_0.04_248)]" : "text-white"
                }`}
              >
                ADITATTVA
              </span>
              <span
                className={`text-xs tracking-wider uppercase font-medium transition-colors duration-300 ${
                  scrolled ? "text-gold" : "text-gold-light"
                }`}
              >
                TECHNOCRATS
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className={`px-4 py-2 text-[0.8rem] font-medium tracking-wide transition-all duration-200 ${
                  scrolled
                    ? "text-[oklch(0.22_0.04_248)] hover:text-gold"
                    : "text-white/85 hover:text-gold-light"
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNavClick("#contact")}
              className="ml-4 px-5 py-2 btn-gold text-sm rounded"
            >
              Engage With Us
            </button>
          </nav>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className={`lg:hidden p-2 rounded-md transition-colors ${
              scrolled ? "text-[oklch(0.14_0.04_248)]" : "text-white"
            }`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden bg-white shadow-xl transition-all duration-300 overflow-hidden ${
          mobileOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="px-4 py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <button
              type="button"
              key={link.label}
              onClick={() => handleNavClick(link.href)}
              className="w-full text-left px-4 py-3 text-sm font-medium text-[oklch(0.14_0.04_248)] hover:text-gold hover:bg-[oklch(0.975_0.004_248)] rounded transition-colors"
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleNavClick("#contact")}
            className="mt-2 px-5 py-3 btn-gold text-sm rounded text-center"
          >
            Engage With Us
          </button>
        </nav>
      </div>
    </header>
  );
}
