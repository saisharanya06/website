import { motion } from "framer-motion";
import { Camera, Cpu, ScrollText, MoveRight } from "lucide-react";
import { useState } from "react";

const steps = [
  {
    num: "01",
    icon: Camera,
    title: "Capture & Upload",
    desc: "Take a clear photo of both palms in good light — natural or bright indoor. Upload directly from your camera or gallery.",
  },
  {
    num: "02",
    icon: Cpu,
    title: "Rekha Analysis",
    desc: "Our AI maps 80+ palm markers — major lines, mounts, and minor markings — cross-referenced with classical palmistry texts.",
  },
  {
    num: "03",
    icon: ScrollText,
    title: "Your Life Blueprint",
    desc: "Receive a personalised report on personality, relationships, career, and destiny — then ask Rekha anything in a live AI chat.",
  },
];

const Process = () => {
  const [active, setActive] = useState(null);

  return (
    <section
      id="process"
      className="relative py-24 px-4 sm:px-8 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-radial opacity-50" />
      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center max-w-2xl mx-auto mb-16 text-scan-reveal"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">
            The Process
          </p>
          <div className="relative">
            {/* Base Layer */}
            <motion.h2
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.08 }
                }
              }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl text-balance text-foreground relative z-10"
            >
              {"Three steps to your ".split(" ").map((word, i) => (
                <motion.span
                  key={i}
                  variants={{
                    hidden: { opacity: 0, y: 15, filter: "blur(15px)" },
                    visible: { opacity: 1, y: 0, filter: "blur(0px)" }
                  }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  className="inline-block mr-[0.2em]"
                >
                  {word}
                </motion.span>
              ))}
              <motion.em
                variants={{
                  hidden: { opacity: 0, scale: 0.9, filter: "blur(15px)" },
                  visible: { opacity: 1, scale: 1, filter: "blur(0px)" }
                }}
                transition={{ duration: 1.4, ease: "easeOut" }}
                className="text-gold-gradient not-italic font-medium inline-block"
              >
                destiny
              </motion.em>
            </motion.h2>

            {/* Shimmer Overlay */}
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 1.5 }}
              className="absolute inset-0 font-display text-4xl sm:text-5xl lg:text-6xl text-balance animate-text-scan pointer-events-none z-20"
              aria-hidden="true"
            >
              {"Three steps to your ".split(" ").map((word, i) => (
                <span key={i} className="inline-block mr-[0.2em]">{word}</span>
              ))}
              <em className="not-italic font-medium inline-block text-transparent">destiny</em>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 15, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-5 text-muted-foreground relative z-10"
          >
            From photo to full life blueprint — in under a minute.
          </motion.p>
        </motion.div>

        <div
          className="relative grid md:grid-cols-3 gap-6"
          onMouseLeave={() => setActive(null)}
        >
          {/* Arrow indicators between steps (Desktop) */}
          <div className="hidden md:flex absolute top-12 left-0 right-0 h-24 items-center justify-around pointer-events-none px-[12%] z-20">
            <div
              data-aos="fade-right"
              data-aos-delay="200"
              className="flex items-center"
            >
              <MoveRight className="w-8 h-8 text-primary/60" />
            </div>
            <div
              data-aos="fade-right"
              data-aos-delay="600"
              className="flex items-center"
            >
              <MoveRight className="w-8 h-8 text-primary/60" />
            </div>
          </div>

          {steps.map((s, i) => {
            const isActive = active === i;
            const isDim = active !== null && active !== i;
            // Sequential delay: 0, 400, 800 (Step 1 -> Arrow 1 (200) -> Step 2 (400) -> Arrow 2 (600) -> Step 3 (800))
            const delay = i * 400; 
            
            return (
              <div
                key={s.num}
                onMouseEnter={() => setActive(i)}
                data-aos="fade-up"
                data-aos-delay={delay}
                className={`relative text-center rounded-2xl p-6 transition-all duration-500 transform-gpu ${
                  isActive
                    ? "glass-strong glow-gold-bottom scale-105 opacity-100 z-30"
                    : ""
                } ${isDim ? "opacity-50 blur-[1px]" : "opacity-100"}`}
              >
                <div className="relative mx-auto mb-6 h-24 w-24">
                  <div
                    className={`absolute inset-0 rounded-full bg-gradient-mystic transition-all duration-300 ${isActive ? "glow-gold" : ""}`}
                  />
                  <div className="absolute inset-1 rounded-full glass-strong flex items-center justify-center">
                    <s.icon
                      className={`h-9 w-9 transition-colors duration-300 ${isActive ? "text-primary-glow" : "text-primary"}`}
                    />
                  </div>
                  <span className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-gradient-gold text-primary-foreground text-xs font-bold flex items-center justify-center">
                    {s.num}
                  </span>
                </div>
                <h3
                  className={`font-display text-2xl mb-3 transition-colors ${isActive ? "text-gold-gradient" : ""}`}
                >
                  {s.title}
                </h3>
                <p
                  className={`text-sm max-w-xs mx-auto leading-relaxed transition-colors ${isActive ? "text-foreground" : "text-muted-foreground"}`}
                >
                  {s.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Process;
