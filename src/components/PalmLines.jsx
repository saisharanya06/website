import { motion } from "framer-motion";

const lines = [
  {
    num: "01",
    name: "Heart Line",
    title: "Emotional",
    titleSuffix: "Depth",
    desc: "Reveals your capacity for love, emotional resilience, and the patterns that shape your most intimate relationships.",
  },
  {
    num: "02",
    name: "Life Line",
    title: "Vital",
    titleSuffix: "Energy",
    desc: "Reflects the quality and richness of your life journey — vitality, physical strength, and your key turning points.",
  },
  {
    num: "03",
    name: "Head Line",
    title: "Mental",
    titleSuffix: "Clarity",
    desc: "Governs how you think, decide, and process the world — your intellectual style and natural depth of focus.",
  },
  {
    num: "04",
    name: "Fate Line",
    title: "Destined",
    titleSuffix: "Path",
    desc: "Shows how strongly external forces and destiny shape your career choices and overall life direction.",
  },
  {
    num: "05",
    name: "Apollo Line",
    title: "Creative",
    titleSuffix: "Fulfilment",
    desc: "Reveals your potential for recognition, creative achievement, and satisfaction in your chosen calling.",
  },
  {
    num: "06",
    name: "Mercury Line",
    title: "Intuition",
    titleSuffix: "& Acumen",
    desc: "Governs your business instincts, intuitive gifts, and the subtle art of reading what others leave unsaid.",
  },
];

const PalmLines = () => (
  <section id="insights" className="relative py-24 px-4 sm:px-8">
    <div className="mx-auto max-w-6xl">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="text-center max-w-2xl mx-auto mb-16 text-scan-reveal"
      >
        <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">
          Traditional Wisdom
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
            {"The Six Lines of Your ".split(" ").map((word, i) => (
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
              Destiny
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
            {"The Six Lines of Your ".split(" ").map((word, i) => (
              <span key={i} className="inline-block mr-[0.2em]">{word}</span>
            ))}
            <em className="not-italic font-medium inline-block text-transparent">Destiny</em>
          </motion.h2>
        </div>
        <motion.p
          initial={{ opacity: 0, y: 15, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-5 text-muted-foreground relative z-10"
        >
          Every hand is a unique cosmic blueprint. Each Rekha reveals a
          different chapter of your life's story.
        </motion.p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {lines.map((l, i) => {
          // Determine animation direction based on line number
          let aosType = "fade-up";
          if (l.num === "01" || l.num === "04") aosType = "fade-right";
          if (l.num === "03" || l.num === "06") aosType = "fade-left";
          if (l.num === "02") aosType = "fade-down";
          if (l.num === "05") aosType = "fade-up";

          return (
            <div
              key={l.num}
              data-aos={aosType}
              data-aos-delay={i * 100}
              className="group relative rounded-2xl glass p-7 overflow-hidden hover:border-primary/40 transition-all duration-500 hover:-translate-y-2 hover:[box-shadow:0_18px_40px_-20px_rgba(14,165,233,0.3)]"
            >
              {/* animated line illustration — only on hover */}
              <svg
                className="absolute top-3 right-3 h-10 w-16 opacity-0 group-hover:opacity-60 transition-opacity duration-500"
                viewBox="0 0 100 60"
                fill="none"
              >
                <path
                  d="M5 45 Q 25 10, 50 30 T 95 15"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeDasharray="160"
                  strokeDashoffset="160"
                  className="text-primary group-hover:[animation:draw-line_1.4s_ease-out_forwards]"
                />
              </svg>

              <p className="relative text-[11px] uppercase tracking-[0.2em] text-muted-foreground mb-5">
                <span className="text-primary">{l.num}</span> · {l.name}
              </p>
              <h3 className="relative font-display text-3xl mb-3">
                <em className="text-gold-gradient not-italic font-medium">
                  {l.title}
                </em>{" "}
                {l.titleSuffix}
              </h3>
              <p className="relative text-sm text-muted-foreground leading-relaxed">
                {l.desc}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

export default PalmLines;
