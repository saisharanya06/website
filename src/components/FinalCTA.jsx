import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Particles from "./Particles";

const FinalCTA = () => {
  const headline = "Your destiny is written in your palms.";

  return (
    <section className="relative py-28 px-4 sm:px-8 overflow-hidden">
      <Particles count={120} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-radial opacity-50" />
      <div className="relative mx-auto max-w-4xl text-center">
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-[0.3em] text-primary mb-8"
        >
          2 readings done today — yours takes under 60 seconds
        </motion.p>
        
        <div className="flex flex-col items-center gap-2 mb-12 px-4 sm:px-0">
          {/* Line 1 */}
          <div className="flex flex-wrap justify-center font-display text-3xl sm:text-5xl lg:text-7xl leading-[1.1] tracking-tight text-balance">
            {"Your destiny is".split("").map((char, i) => (
              <motion.span
                key={`l1-${i}`}
                initial={{ opacity: 0, filter: "blur(12px)", y: 10 }}
                whileInView={{ 
                  opacity: 1, 
                  filter: "blur(0px)",
                  y: 0,
                  transition: { 
                    duration: 0.8,
                    delay: i * 0.03,
                    ease: "easeOut"
                  } 
                }}
                viewport={{ once: true }}
                className="inline-block whitespace-pre text-foreground"
              >
                {char}
              </motion.span>
            ))}
          </div>

          {/* Line 2 */}
          <div className="flex flex-wrap justify-center font-display text-3xl sm:text-5xl lg:text-7xl leading-[1.1] tracking-tight text-balance italic">
            {"written in your palms.".split("").map((char, i) => (
              <motion.span
                key={`l2-${i}`}
                initial={{ opacity: 0, filter: "blur(12px)", y: 10 }}
                whileInView={{ 
                  opacity: 1, 
                  filter: "blur(0px)",
                  y: 0,
                  transition: { 
                    duration: 0.8,
                    delay: (i + 15) * 0.03,
                    ease: "easeOut"
                  } 
                }}
                viewport={{ once: true }}
                className="inline-block whitespace-pre text-gold-gradient font-medium"
              >
                {char}
              </motion.span>
            ))}
          </div>
        </div>

        <motion.a
          href="#uploadCard"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          whileHover={{ scale: 1.05 }}
          className="inline-flex items-center gap-2 px-9 py-4 rounded-full bg-gradient-gold text-primary-foreground font-medium animate-glow-pulse shadow-2xl shadow-primary/20"
        >
          Analyse My Destiny Now
          <ArrowRight className="h-5 w-5" />
        </motion.a>
      </div>
    </section>
  );
};

export default FinalCTA;
