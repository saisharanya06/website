import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { motion, AnimatePresence } from "framer-motion";
import palmImg from "@/assets/palm.png";

const Intro = ({ onComplete }) => {
  const containerRef = useRef(null);
  const handRef = useRef(null);
  const linesRef = useRef([]);
  const energyRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          // Final fade out of intro to reveal site
          gsap.to(containerRef.current, {
            opacity: 0,
            duration: 1.5,
            ease: "power2.inOut",
            onComplete
          });
        }
      });

      // 1. Initial State
      gsap.set(handRef.current, { opacity: 0, scale: 0.85, filter: "blur(20px)" });
      gsap.set(linesRef.current, { strokeDasharray: 500, strokeDashoffset: 500, opacity: 0 });
      gsap.set(energyRef.current, { scale: 0, opacity: 0, filter: "blur(40px)" });
      gsap.set(textRef.current, { opacity: 0, y: 20, filter: "blur(10px)" });

      // 2. Hand Emergence (Slow & Realistic)
      tl.to(handRef.current, {
        opacity: 1,
        scale: 1,
        filter: "blur(0px)",
        duration: 3,
        ease: "power2.out"
      }, 0.5);

      tl.to(textRef.current, {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 2,
        ease: "power2.out"
      }, 1.5);

      // 3. Rekha Activation (Energy Flow)
      tl.to(linesRef.current, {
        opacity: 0.8,
        strokeDashoffset: 0,
        duration: 3,
        stagger: 0.5,
        ease: "power1.inOut"
      }, 2.5);

      // 4. Energy Wave / Portal (Soft)
      tl.to(energyRef.current, {
        scale: 2.5,
        opacity: 0.15,
        duration: 4,
        ease: "power1.inOut"
      }, 4);

      // 5. Final Ascension
      tl.to(handRef.current, {
        y: -30,
        duration: 3,
        ease: "power1.inOut"
      }, 5);

    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-[100] bg-[#F5F7FB] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Ambient Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#A5F3FC]/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-[#38BDF8]/10 blur-[150px] rounded-full" />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              x: Math.random() * window.innerWidth, 
              y: Math.random() * window.innerHeight,
              opacity: Math.random() * 0.5 + 0.2
            }}
            animate={{ 
              y: [null, Math.random() * -100 - 50],
              opacity: [null, 0]
            }}
            transition={{ 
              duration: Math.random() * 5 + 5, 
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute w-1 h-1 bg-[#38BDF8] rounded-full blur-[1px]"
          />
        ))}
      </div>

      {/* Main Experience Container */}
      <div className="relative w-full max-w-xl aspect-square flex items-center justify-center">
        {/* Soft Portal Energy */}
        <div 
          ref={energyRef}
          className="absolute inset-0 bg-gradient-radial from-[#38BDF8]/40 to-transparent rounded-full" 
        />

        {/* Hand & Lines */}
        <div className="relative w-full h-full p-12">
          <img 
            ref={handRef}
            src={palmImg} 
            alt="Palm Awakening"
            className="w-full h-full object-contain mix-blend-multiply opacity-80"
          />
          
          <svg viewBox="0 0 300 400" className="absolute inset-0 w-full h-full pointer-events-none mix-blend-screen overflow-visible">
            <defs>
              <filter id="intro-glow">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Life Line */}
            <path 
              ref={el => linesRef.current[0] = el}
              d="M 35,195 Q 90,255 130,335 T 165,395" 
              fill="none" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" filter="url(#intro-glow)" 
            />
            {/* Head Line */}
            <path 
              ref={el => linesRef.current[1] = el}
              d="M 35,175 Q 100,155 190,195 T 310,215" 
              fill="none" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" filter="url(#intro-glow)" 
            />
            {/* Heart Line */}
            <path 
              ref={el => linesRef.current[2] = el}
              d="M 40,145 Q 80,100 180,125 T 345,95" 
              fill="none" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" filter="url(#intro-glow)" 
            />
          </svg>
        </div>
      </div>

      {/* Intro Text */}
      <div className="absolute bottom-12 sm:bottom-20 text-center px-6">
        <h2 className="font-display text-xl sm:text-2xl tracking-[0.4em] sm:tracking-[0.5em] text-[#0B1120]/60 uppercase flex flex-wrap justify-center gap-1 sm:gap-2">
          {"Palm Awakening".split("").map((char, i) => (
            <motion.span
              key={`i1-${i}`}
              initial={{ opacity: 0, filter: "blur(12px)", y: 5 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              transition={{ duration: 1.5, delay: 1 + i * 0.05, ease: "easeOut" }}
              className="inline-block whitespace-pre"
            >
              {char}
            </motion.span>
          ))}
        </h2>
        <div className="h-[1px] w-16 sm:w-24 bg-gradient-to-r from-transparent via-[#38BDF8]/40 to-transparent mx-auto mt-4" />
        <div className="flex flex-wrap justify-center gap-x-2 gap-y-1 mt-4 max-w-[280px] sm:max-w-none mx-auto">
          {"Futuristic Wellness · Spiritual Intelligence".split("").map((char, i) => (
            <motion.span
              key={`i2-${i}`}
              initial={{ opacity: 0, filter: "blur(8px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.2, delay: 2 + i * 0.02, ease: "easeOut" }}
              className="text-[8px] sm:text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.3em] text-[#14B8A6]/60 inline-block whitespace-pre"
            >
              {char}
            </motion.span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Intro;
