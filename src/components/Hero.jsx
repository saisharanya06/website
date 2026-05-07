import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import Particles from "./Particles";
import HeroPalm from "./HeroPalm";

const initials = ["RS", "MV", "DK", "AN"];

const Hero = ({ isReady }) => {
  const wrapRef = useRef(null);

  // Mouse-based tilt
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), {
    stiffness: 80,
    damping: 18,
  });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), {
    stiffness: 80,
    damping: 18,
  });

  const handleMove = (e) => {
    const r = wrapRef.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section className="relative min-h-[600px] pt-20 pb-12 overflow-hidden">
      <Particles count={80} />
      
      {/* Premium Awakening Atmosphere */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[60%] h-[60%] bg-[#A5F3FC]/10 blur-[150px] rounded-full animate-slow-float" />
        <div className="absolute top-[20%] -right-[10%] w-[50%] h-[50%] bg-[#38BDF8]/5 blur-[130px] rounded-full animate-pulse" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-[40%] bg-gradient-to-t from-background via-transparent to-transparent z-10" />
      </div>

      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[600px] w-[600px] rounded-full bg-secondary/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-primary/10 blur-[100px]" />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8 grid md:grid-cols-2 gap-8 md:gap-10 items-center min-h-[calc(100vh-80px)]">
        <div className="space-y-6 text-center md:text-left pt-10 md:pt-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isReady ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-primary mx-auto md:mx-0"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            Ancient Wisdom · Modern Intelligence
          </motion.div>

          <div className="text-scan-reveal relative">
            {/* Unified Headline Container */}
            <div className="relative">
              {/* Base Layer (Blur Reveal) */}
              <motion.h1
                className="font-display text-4xl sm:text-5xl lg:text-7xl leading-[1.1] tracking-tight text-balance text-foreground relative z-10"
              >
                {"Your hands hold a story ".split("").map((char, i) => (
                  <motion.span
                    key={`h1-${i}`}
                    initial={{ opacity: 0, filter: "blur(12px)", y: 10 }}
                    animate={isReady ? { 
                      opacity: 1, 
                      filter: "blur(0px)",
                      y: 0 
                    } : {}}
                    transition={{ 
                      duration: 0.8, 
                      delay: i * 0.02,
                      ease: "easeOut" 
                    }}
                    className="inline-block whitespace-pre"
                  >
                    {char}
                  </motion.span>
                ))}
                <motion.em
                  initial={{ opacity: 0, filter: "blur(20px)", scale: 0.9 }}
                  animate={isReady ? { opacity: 1, filter: "blur(0px)", scale: 1 } : {}}
                  transition={{ duration: 1.0, delay: 0.5 }}
                  className="text-gold-gradient not-italic font-medium inline-block mx-2"
                >
                  only they
                </motion.em>
                {" can tell.".split("").map((char, i) => (
                  <motion.span
                    key={`h2-${i}`}
                    initial={{ opacity: 0, filter: "blur(12px)", y: 10 }}
                    animate={isReady ? { 
                      opacity: 1, 
                      filter: "blur(0px)",
                      y: 0 
                    } : {}}
                    transition={{ 
                      duration: 0.8, 
                      delay: (i + 30) * 0.02,
                      ease: "easeOut" 
                    }}
                    className="inline-block whitespace-pre"
                  >
                    {char}
                  </motion.span>
                ))}
              </motion.h1>

              {/* Shimmer Overlay Layer (Character-Split) */}
              <motion.h1
                initial={{ opacity: 0 }}
                animate={isReady ? { opacity: 1 } : {}}
                transition={{ duration: 0.7, delay: 1.0 }}
                className="absolute inset-0 font-display text-4xl sm:text-5xl lg:text-7xl leading-[1.1] tracking-tight text-balance animate-text-scan pointer-events-none z-20"
                aria-hidden="true"
              >
                {"Your hands hold a story ".split("").map((char, i) => (
                  <span key={`s1-${i}`} className="inline-block whitespace-pre">{char}</span>
                ))}
                <em className="not-italic font-medium inline-block text-transparent mx-2">only they</em>
                {" can tell.".split("").map((char, i) => (
                  <span key={`s2-${i}`} className="inline-block whitespace-pre">{char}</span>
                ))}
              </motion.h1>
            </div>

            <div className="relative mt-6">
              <motion.p
                initial={{ opacity: 0, y: 20, filter: "blur(15px)" }}
                animate={isReady ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
                transition={{ duration: 0.6, delay: 1.0 }}
                className="text-base sm:text-lg text-muted-foreground max-w-lg mx-auto md:mx-0 text-balance relative z-10 px-2 sm:px-0"
              >
                Every line on your palm holds a message. PalmRekha reads what your
                hands have always known — your nature, your path, and what the lines
                reveal about what's ahead.
              </motion.p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isReady ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 1.2 }}
            className="flex flex-wrap items-center justify-center md:justify-start gap-4"
          >
            <a
              href="#uploadCard"
              className="group relative inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-gold text-primary-foreground font-medium animate-glow-pulse hover:scale-105 transition-transform text-sm"
            >
              Start Your Reading
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#insights"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full glass text-foreground hover:border-primary/40 transition-colors text-sm"
            >
              Explore palm lines →
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isReady ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 1.5 }}
            className="flex items-center justify-center md:justify-start gap-4 pt-2"
          >
            <div className="flex -space-x-3">
              {initials.map((i, idx) => (
                <div
                  key={i}
                  className="h-9 w-9 rounded-full border-2 border-background bg-gradient-to-br from-secondary/60 to-primary/60 flex items-center justify-center text-[10px] font-semibold"
                  style={{ zIndex: 10 - idx }}
                >
                  {i}
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              <span className="text-foreground font-semibold">10,000+</span>{" "}
              readings done ·{" "}
              <span className="text-primary font-semibold">4.9★</span> rated
            </p>
          </motion.div>
        </div>

        {/* Palm visual */}
        <motion.div
          ref={wrapRef}
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isReady ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative aspect-[4/5] max-w-[280px] sm:max-w-[380px] mx-auto w-full mt-8 md:mt-0"
          style={{ perspective: 1000 }}
        >
          <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.15),transparent_60%)] blur-2xl" />
          <div className="pointer-events-none absolute inset-8 rounded-full bg-primary/10 blur-3xl" />

          <motion.div
            style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
            className="relative w-full h-full flex items-center justify-center"
          >
            <HeroPalm rx={rx} ry={ry} isReady={isReady} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
