const techPartners = [
  "Microsoft",
  "SAP",
  "Oracle",
  "AWS",
  "Autodesk",
  "Bentley",
  "Schneider Electric",
  "Siemens",
];

const innovations = [
  {
    icon: "🔬",
    title: "Simulation & Performance Modelling",
    desc: "Advanced computational modelling for infrastructure performance prediction and optimization.",
  },
  {
    icon: "🏗️",
    title: "Digital Twin Development",
    desc: "Creating virtual replicas of physical assets for real-time monitoring and lifecycle management.",
  },
  {
    icon: "📊",
    title: "Advanced Analytics",
    desc: "Data-driven operations optimization using AI/ML for predictive insights and decision support.",
  },
];

export function TechnologySection() {
  return (
    <section className="py-24 lg:py-32 bg-navy relative overflow-hidden">
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 80%, oklch(0.72 0.12 75) 0%, transparent 50%), radial-gradient(circle at 80% 20%, oklch(0.72 0.12 75) 0%, transparent 50%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 lg:mb-20">
          <div className="section-eyebrow fade-in-up">
            <span className="text-gold text-xs font-semibold tracking-[0.2em] uppercase">
              Tech &amp; Innovation
            </span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-bold text-white leading-[1.1] tracking-tight fade-in-up stagger-1 max-w-md">
            Our Technology<br />Ecosystem
          </h2>
        </div>

        {/* Innovation Labs */}
        <div
          className="rounded-sm p-8 lg:p-10 mb-12 fade-in-up stagger-2"
          style={{ border: "1px solid oklch(0.72 0.12 75 / 0.25)", background: "oklch(0.18 0.05 250)" }}
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl">🔬</span>
            <h3 className="font-display text-2xl font-bold text-white">Aditattva Innovation Labs</h3>
          </div>
          <p className="text-white/70 mb-8 max-w-3xl leading-relaxed">
            Our R&amp;D wing incubates next-generation solutions at the intersection of engineering, AI, data, and sustainability — enabling future-ready advisory and project delivery.
          </p>

          <div className="grid sm:grid-cols-3 gap-5">
            {innovations.map((item, i) => (
              <div
                key={item.title}
                className={`p-5 rounded-sm fade-in-up stagger-${i + 3}`}
                style={{
                  background: "oklch(0.14 0.04 248)",
                  borderLeft: "3px solid oklch(0.72 0.12 75)",
                }}
              >
                <div className="text-2xl mb-3">{item.icon}</div>
                <h4 className="font-bold text-white text-sm mb-2">{item.title}</h4>
                <p className="text-xs text-white/55 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Technology Partners */}
        <div className="text-center fade-in-up stagger-6">
          <h3 className="text-white/60 text-xs font-semibold tracking-[0.2em] uppercase mb-8">
            Strategic Technology Ecosystem
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {techPartners.map((partner) => (
              <div
                key={partner}
                className="px-5 py-2.5 text-sm font-semibold rounded-sm transition-all duration-300 hover:scale-105 hover:border-gold hover:text-gold"
                style={{
                  background: "oklch(0.18 0.05 250)",
                  color: "white",
                  border: "1px solid oklch(0.72 0.12 75 / 0.3)",
                }}
              >
                {partner}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
