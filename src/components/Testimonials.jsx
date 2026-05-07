import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    initials: "RS",
    name: "Rohit Sharma",
    loc: "Pune · April 2026",
    rating: 5,
    quote:
      "The heart line reading described my relationship patterns so precisely — things I had never articulated to anyone.",
  },
  {
    initials: "MV",
    name: "Megha Verma",
    loc: "Jaipur · March 2026",
    rating: 5,
    quote:
      "The insights about my thinking style made me reflect on patterns I hadn't noticed. Genuinely useful and surprisingly deep.",
  },
  {
    initials: "DK",
    name: "Dr. Kavita Iyer",
    loc: "Chennai · March 2026",
    rating: 5,
    quote:
      "As a doctor, I appreciate thoughtful interpretation. The depth and accuracy genuinely impressed me — I wasn't expecting this.",
  },
  {
    initials: "SK",
    name: "Sneha Kulkarni",
    loc: "Nagpur · April 2026",
    rating: 5,
    quote:
      "I shared my results on WhatsApp and my whole family was amazed at the accuracy. Now everyone wants to try it!",
  },
  {
    initials: "AN",
    name: "Arjun Nair",
    loc: "Bangalore · Feb 2026",
    rating: 4,
    quote:
      "The fate line reading was spot on about my career shift last year. I finally felt like something made sense about that period.",
  },
  {
    initials: "PM",
    name: "Priya Menon",
    loc: "Mumbai · April 2026",
    rating: 5,
    quote:
      "Never believed in palmistry until this. The reading was surprisingly accurate and made me see my life differently.",
  },
];

const stats = [
  { v: "10,000+", l: "Readings Done" },
  { v: "4.9 ★", l: "Average Rating" },
  { v: "98%", l: "Personally Relevant" },
];

const Card = ({ t, idx }) => (
  <div className="w-[280px] sm:w-[380px] shrink-0 glass rounded-2xl p-6 mx-3 hover:border-primary/40 transition-colors">
    <div className="flex items-center gap-1 mb-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.03 + i * 0.04 }}
        >
          <Star
            className={`h-4 w-4 ${i < t.rating ? "fill-primary text-primary" : "text-muted"}`}
          />
        </motion.span>
      ))}
    </div>
    <p className="text-sm text-foreground/90 leading-relaxed mb-6">
      "{t.quote}"
    </p>
    <div className="flex items-center gap-3 pt-4">
      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary/40 to-secondary/40 flex items-center justify-center text-xs font-semibold">
        {t.initials}
      </div>
      <div>
        <p className="text-sm font-medium">{t.name}</p>
        <p className="text-xs text-muted-foreground">{t.loc}</p>
      </div>
    </div>
  </div>
);

const Testimonials = () => (
  <section id="testimonials" className="relative py-24 overflow-hidden">
    <div className="mx-auto max-w-6xl px-4 sm:px-8">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="text-center max-w-2xl mx-auto mb-12 text-scan-reveal"
      >
        <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">
          Real Experiences
        </p>
        <div className="relative">
          {/* Base Layer */}
          <motion.h2
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.05 }
              }
            }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl text-balance text-foreground relative z-10"
          >
            {"Thousands have found their ".split(" ").map((word, i) => (
              <motion.span
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 15, filter: "blur(15px)" },
                  visible: { opacity: 1, y: 0, filter: "blur(0px)" }
                }}
                transition={{ duration: 0.8, ease: "easeOut" }}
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
              transition={{ duration: 1.0, ease: "easeOut" }}
              className="text-gold-gradient not-italic font-medium inline-block"
            >
              path.
            </motion.em>
          </motion.h2>

          {/* Shimmer Overlay */}
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 1.0 }}
            className="absolute inset-0 font-display text-4xl sm:text-5xl lg:text-6xl text-balance animate-text-scan pointer-events-none z-20"
            aria-hidden="true"
          >
            {"Thousands have found their ".split(" ").map((word, i) => (
              <span key={i} className="inline-block mr-[0.2em]">{word}</span>
            ))}
            <em className="not-italic font-medium inline-block text-transparent">path.</em>
          </motion.h2>
        </div>
        <motion.p
          initial={{ opacity: 0, y: 15, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-5 text-muted-foreground relative z-10"
        >
          Here's what they say after their reading.
        </motion.p>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.1 } },
        }}
        className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-3xl mx-auto mb-14"
      >
        {stats.map((s) => (
          <motion.div
            key={s.l}
            variants={{
              hidden: { opacity: 0, y: 30, scale: 0.92 },
              show: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
              },
            }}
            whileHover={{ y: -4, scale: 1.03 }}
            className="text-center glass rounded-2xl py-5 hover:border-primary/40 transition-colors"
          >
            <div className="font-display text-3xl sm:text-4xl text-gold-gradient">
              {s.v}
            </div>
            <div className="mt-1 text-[11px] uppercase tracking-widest text-muted-foreground">
              {s.l}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>

    {/* infinite marquee */}
    <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className="flex animate-marquee w-max">
        {[...testimonials, ...testimonials].map((t, i) => (
          <Card key={i} t={t} idx={i} />
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
