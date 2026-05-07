import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Upload Palm", href: "#uploadCard" },
    { name: "How It Works", href: "#process" },
    { name: "Palm Lines", href: "#insights" },
    { name: "Reviews", href: "#testimonials" },
    { name: "FAQs", href: "#faq" },
  ];

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 h-[72px] flex items-center justify-between">
        {/* Left side: Logo */}
        <div className="flex items-center">
          <a href="#" className="flex flex-col items-center group pt-1">
            <span className="text-primary group-hover:scale-105 transition-transform mb-1.5 relative">
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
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
              <span className="absolute -top-1 -left-2 text-[10px]">✦</span>
            </span>
            <span className="font-display text-[11px] tracking-[0.2em] text-primary">
              PALM REKHA
            </span>
          </a>
        </div>

        {/* Middle: Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-8 text-[10px] uppercase tracking-[0.2em] text-muted-foreground/70 font-medium">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right side: Button & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <a
            href="#uploadCard"
            className="hidden sm:inline-flex text-[10px] font-medium px-5 py-2 text-primary uppercase tracking-[0.2em] bg-primary/5 hover:bg-primary/10 transition-colors"
          >
            Begin Reading
          </a>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-muted-foreground hover:text-primary transition-colors"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background/95 backdrop-blur-xl overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-primary transition-colors py-2"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#uploadCard"
                onClick={() => setIsOpen(false)}
                className="mt-4 text-center text-[10px] font-medium px-5 py-3 bg-primary text-primary-foreground uppercase tracking-[0.2em] rounded-full"
              >
                Begin Reading
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Nav;
