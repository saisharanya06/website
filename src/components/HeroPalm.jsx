import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import palmImg from "@/assets/palm.png";

const scanPoints = [
  {
    id: "heart",
    name: "Heart Line",
    subtitle: "Emotional Intelligence Identified",
    origin: { x: 345, y: 95 },
    path: "M 40,145 Q 80,100 180,125 T 345,95",
    labelY: "28%",
    trigger: 0.28,
  },
  {
    id: "head",
    name: "Head Line",
    subtitle: "Cognitive Processing Active",
    origin: { x: 340, y: 225 },
    path: "M 35,175 Q 100,155 190,195 T 340,225",
    labelY: "52%",
    trigger: 0.52,
  },
  {
    id: "life",
    name: "Life Line",
    subtitle: "Biometric Vitality Synchronized",
    origin: { x: 160, y: 380 },
    path: "M 35,195 Q 90,255 130,335 T 165,395",
    labelY: "78%",
    trigger: 0.78,
  },
];

const HeroPalm = ({ rx, ry, isReady }) => {
  const containerRef = useRef(null);
  const scannerRef = useRef(null);
  const heartRef = useRef(null);
  const headRef = useRef(null);
  const lifeRef = useRef(null);
  const heartLabelRef = useRef(null);
  const headLabelRef = useRef(null);
  const lifeLabelRef = useRef(null);
  const connRefs = useRef([]);

  useEffect(() => {
    if (!isReady) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        repeat: -1,
        defaults: { ease: "power2.inOut" }
      });

      const duration = 12; // Slower, more cinematic cycle

      // Initial Hidden State
      gsap.set([heartRef.current, headRef.current, lifeRef.current], {
        strokeDasharray: 400,
        strokeDashoffset: 400,
        opacity: 0
      });
      gsap.set([heartLabelRef.current, headLabelRef.current, lifeLabelRef.current], {
        opacity: 0,
        x: 60,
        filter: "blur(15px)"
      });
      gsap.set(connRefs.current, { strokeDasharray: 100, strokeDashoffset: 100, opacity: 0 });

      // 1. Scanner Movement (Full constant shine)
      tl.fromTo(scannerRef.current,
        { top: "-5%" },
        { top: "105%", duration: duration, ease: "none" },
        0
      );
      // Ensure it stays bright throughout
      gsap.set(scannerRef.current, { opacity: 1 });

      // 2. Heart Line Reveal Sequence (Scanner hits at 28%)
      const heartTrigger = duration * 0.28;
      tl.to(heartRef.current, { opacity: 0.8, strokeDashoffset: 0, duration: 2.5 }, heartTrigger);
      tl.to(connRefs.current[0], { opacity: 0.4, strokeDashoffset: 0, duration: 1.2 }, heartTrigger + 0.3);
      tl.to(heartLabelRef.current, { opacity: 1, x: 0, filter: "blur(0px)", duration: 1.5 }, heartTrigger + 0.6);

      // 3. Head Line Reveal Sequence (Scanner hits at 52%)
      const headTrigger = duration * 0.52;
      // Fade out Heart as Head starts
      tl.to([heartRef.current, connRefs.current[0], heartLabelRef.current], {
        opacity: 0, duration: 1, filter: "blur(8px)"
      }, headTrigger - 0.4);

      tl.to(headRef.current, { opacity: 0.8, strokeDashoffset: 0, duration: 2.5 }, headTrigger);
      tl.to(connRefs.current[1], { opacity: 0.4, strokeDashoffset: 0, duration: 1.2 }, headTrigger + 0.3);
      tl.to(headLabelRef.current, { opacity: 1, x: 0, filter: "blur(0px)", duration: 1.5 }, headTrigger + 0.6);

      // 4. Life Line Reveal Sequence (Scanner hits at 78%)
      const lifeTrigger = duration * 0.78;
      // Fade out Head as Life starts
      tl.to([headRef.current, connRefs.current[1], headLabelRef.current], {
        opacity: 0, duration: 1, filter: "blur(8px)"
      }, lifeTrigger - 0.4);

      tl.to(lifeRef.current, { opacity: 0.8, strokeDashoffset: 0, duration: 2.5 }, lifeTrigger);
      tl.to(connRefs.current[2], { opacity: 0.4, strokeDashoffset: 0, duration: 1.2 }, lifeTrigger + 0.3);
      tl.to(lifeLabelRef.current, { opacity: 1, x: 0, filter: "blur(0px)", duration: 1.5 }, lifeTrigger + 0.6);

      // Final Fade Out before loop
      tl.to([lifeRef.current, connRefs.current[2], lifeLabelRef.current], {
        opacity: 0, duration: 1, filter: "blur(8px)"
      }, duration - 0.4);

    }, containerRef);

    return () => ctx.revert();
  }, [isReady]);

  return (
    <motion.div
      ref={containerRef}
      style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
      className="relative w-full h-full flex items-center justify-center select-none group"
    >
      <div className="absolute inset-0 bg-[#38BDF8]/15 blur-[160px] rounded-full scale-110 opacity-70 group-hover:opacity-90 transition-opacity duration-1000" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.05)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative w-full h-full max-w-[400px] aspect-[4/5] perspective-[1200px]">
        <div className="relative w-full h-full overflow-hidden rounded-[2rem] bg-[#0B1120]/5 backdrop-blur-sm">
          <motion.img
            src={palmImg}
            alt="Futuristic AI Palm Scan"
            className="w-full h-full object-contain mix-blend-lighten contrast-[1.3] brightness-[1.05]"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.05)_0%,transparent_70%)] pointer-events-none" />

          <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full pointer-events-none mix-blend-screen">
            <defs>
              <filter id="glow-soft"><feGaussianBlur stdDeviation="3" result="blur" /><feComposite in="SourceGraphic" in2="blur" operator="over" /></filter>
            </defs>

            <path ref={heartRef} d={scanPoints[0].path} fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" filter="url(#glow-soft)" style={{ opacity: 0 }} />
            <path ref={headRef} d={scanPoints[1].path} fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" filter="url(#glow-soft)" style={{ opacity: 0 }} />
            <path ref={lifeRef} d={scanPoints[2].path} fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" filter="url(#glow-soft)" style={{ opacity: 0 }} />

            {scanPoints.map((point, i) => (
              <path
                key={`conn-${point.id}`}
                ref={el => connRefs.current[i] = el}
                d={`M ${point.origin.x}, ${point.origin.y} L 360, ${parseInt(point.labelY.replace('%', '')) * 4}`}
                fill="none"
                stroke="#A5F3FC"
                strokeWidth="0.75"
                style={{ opacity: 0 }}
              />
            ))}
          </svg>

          <div ref={scannerRef} className="absolute left-0 right-0 h-[2.5px] z-20 pointer-events-none opacity-0">
            <div className="absolute -top-[100px] left-0 right-0 h-[100px] bg-gradient-to-t from-[#38BDF8]/20 to-transparent blur-xl" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#38BDF8] to-transparent shadow-[0_0_30px_rgba(56,189,248,0.8)]" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/80 to-transparent h-[1px] top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {[heartLabelRef, headLabelRef, lifeLabelRef].map((ref, i) => (
          <div
            key={i}
            ref={ref}
            className="absolute right-[-40px] sm:right-[-100px] flex items-center z-30 pointer-events-none scale-75 sm:scale-100 origin-left"
            style={{ top: scanPoints[i].labelY }}
          >
            <div className="relative flex items-center justify-center mr-4 sm:mr-8">
              <div className="absolute h-3 w-3 bg-[#A5F3FC]/20 rounded-full animate-ping" />
              <div className="h-1 w-1 bg-[#A5F3FC] rounded-full shadow-[0_0_8px_#A5F3FC]" />
            </div>
            <div className="flex flex-col max-w-[120px] sm:max-w-none">
              <div className="flex items-center gap-2">
                <span className="text-[8px] sm:text-[10px] font-bold uppercase tracking-[0.4em] text-[#38BDF8] drop-shadow-[0_0_10px_rgba(56,189,248,0.5)] whitespace-nowrap">
                  {scanPoints[i].name}
                </span>
              </div>
              <div className="h-[1px] w-full bg-gradient-to-r from-[#38BDF8]/40 to-transparent mt-1" />
              <div className="mt-1 flex flex-col gap-0.5">
                <span className="text-[6px] sm:text-[7px] text-[#14B8A6]/80 uppercase tracking-[0.3em]">
                  Status: <span className="text-[#38BDF8] drop-shadow-[0_0_5px_#38BDF8]">Identified</span>
                </span>
              </div>
            </div>
          </div>
        ))}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isReady ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 2 }}
          className="absolute -bottom-16 -left-8 sm:-bottom-12 sm:-left-16 z-40 group-hover:-translate-y-1 transition-transform duration-700 scale-90 sm:scale-100"
        >
          <div className="glass-strong border border-[#38BDF8]/20 rounded-2xl p-4 sm:p-5 shadow-[0_25px_60px_rgba(0,0,0,0.4)] backdrop-blur-3xl">
            <div className="flex items-center gap-3 sm:gap-5">
              <div className="flex flex-col">
                <span className="text-[6px] sm:text-[8px] uppercase tracking-[0.4em] text-[#14B8A6]/80">System Status</span>
                <div className="flex items-center gap-2 mt-0.5 sm:mt-1">
                  <div className="h-1 sm:h-1.5 w-1 sm:w-1.5 rounded-full bg-[#14B8A6] animate-pulse" />
                  <span className="text-[10px] sm:text-xs font-bold text-foreground tracking-widest">LIVE SCAN</span>
                </div>
              </div>
              <div className="h-8 sm:h-10 w-[1px] bg-[#38BDF8]/10" />
              <div className="flex flex-col">
                <span className="text-[6px] sm:text-[8px] uppercase tracking-[0.4em] text-[#14B8A6]/80">Confidence</span>
                <span className="text-xs sm:text-sm font-display font-black text-[#38BDF8] mt-0.5">99.82%</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default HeroPalm;