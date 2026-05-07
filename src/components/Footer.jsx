const cols = [
  {
    title: "NAVIGATE",
    links: [
      { label: "Upload Palm", href: "#uploadCard" },
      { label: "How It Works", href: "#process" },
      { label: "Palm Lines", href: "#insights" },
      { label: "Testimonials", href: "#testimonials" },
      { label: "FAQs", href: "#faq" },
    ],
  },
  {
    title: "CONTACT",
    links: [{ label: "info@palmrekha.com", href: "mailto:info@palmrekha.com" }],
  },
  {
    title: "LEGAL",
    links: [
      { label: "Terms & Conditions", href: "#" },
      { label: "Privacy Policy", href: "#" },
    ],
  },
];

const Footer = () => (
  <footer className="relative pt-0 pb-6">
    {/* Main Glass Box */}
    <div className="mx-4 sm:mx-8 rounded-[3rem] sm:rounded-[4rem] glass-strong text-foreground px-8 pt-12 pb-12 shadow-xl border border-white/40">
      <div className="mx-auto max-w-6xl grid gap-16 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        {/* Branding Column */}
        <div data-aos="fade-right" className="space-y-8">
          <div className="flex flex-col items-start">
            <div className="flex flex-col items-center">
              <span className="text-primary text-2xl mb-1">
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0" />
                  <path d="M14 4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0" />
                  <path d="M10 4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v5" />
                  <path d="M11.5 21h-2a8 8 0 0 1-7.8-5.8l-.5-2.2a2 2 0 0 1 2.3-2.4l1.5.3A2 2 0 0 1 6 12.8L6.4 15" />
                  <path d="M18 11a2.5 2.5 0 0 1 2.5 2.5V16a8 8 0 0 1-8 8h-1" />
                  <path d="M14 15l-3-3" />
                  <path d="M18 15l-3-3" />
                </svg>
              </span>
              <span className="font-display text-xl tracking-[0.2em] text-primary">
                PALM REKHA
              </span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
            Ancient wisdom decoded by modern intelligence. Every line tells a
            story only you can live.
          </p>

        </div>

        {/* Link Columns */}
        {cols.map((c, i) => (
          <div key={c.title} data-aos="fade-up" data-aos-delay={(i + 1) * 100}>
            <p className="text-xs uppercase tracking-[0.2em] text-primary font-bold mb-8">
              {c.title}
            </p>
            <ul className="space-y-4 text-sm text-muted-foreground/80">
              {c.links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="hover:text-primary transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Internal Bottom Bar */}
      <div className="mt-10 pt-10 flex flex-col md:flex-row items-center justify-center gap-x-12 gap-y-6 border-t border-primary/5 text-center">
        <div className="text-[11px] text-muted-foreground font-medium order-2 md:order-1">
          © 2026 PalmRekha. All rights reserved.
        </div>

        {/* Action Pill */}
        <div className="flex items-center p-1.5 bg-white rounded-full shadow-lg border border-gray-100 order-1 md:order-2">
          <a
            href="#uploadCard"
            className="flex items-center gap-2 px-10 py-3 rounded-full bg-gradient-gold text-white text-xs font-bold hover:scale-[1.02] transition-all"
          >
            READ MY PALM ✦
          </a>
        </div>

        <div className="text-[11px] text-muted-foreground font-medium order-3">
          Made with <span className="text-primary">✦</span> for seekers everywhere.
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
