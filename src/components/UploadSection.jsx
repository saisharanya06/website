import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { Camera, Upload, Check, RotateCcw, Sparkles, Plus } from "lucide-react";
import CameraModal from "./CameraModal";

const PalmUpload = ({ side, label, hint, onPreviewChange }) => {
  const [preview, setPreview] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showCamera, setShowCamera] = useState(false);
  const uploadRef = useRef(null);

  const handleFile = (file) => {
    if (!file) return;
    setScanning(true);
    setProgress(0);
    const url = URL.createObjectURL(file);
    const start = performance.now();
    const duration = 1000;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / duration);
      setProgress(Math.round(p * 100));
      if (p < 1) requestAnimationFrame(tick);
      else {
        setPreview(url);
        if (onPreviewChange) onPreviewChange(url);
        setScanning(false);
      }
    };
    requestAnimationFrame(tick);
  };

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className="relative group"
    >
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          handleFile(e.dataTransfer.files?.[0]);
        }}
        className={`relative rounded-2xl border border-dashed ${preview ? "border-primary/50" : "border-primary/25"
          } bg-background/30 px-6 py-8 transition-all duration-500 min-h-[280px] flex flex-col`}
      >
        {/* Header */}
        <div className="text-center">
          <p className="font-display text-2xl text-foreground">{label}</p>
          <p className="text-sm text-muted-foreground mt-1">{hint}</p>
        </div>

        {/* Center area */}
        <div className="flex-1 flex items-center justify-center my-5">
          {preview ? (
            <div className="relative w-32 h-32 rounded-xl overflow-hidden ring-2 ring-primary/40">
              <img
                src={preview}
                alt={label}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-1.5 right-1.5 inline-flex items-center gap-1 text-[10px] text-primary bg-background/80 px-1.5 py-0.5 rounded-full">
                <Check className="h-3 w-3" /> Ready
              </span>
            </div>
          ) : scanning ? (
            <div className="relative w-40 h-40 rounded-xl overflow-hidden border border-primary/30 bg-background/60">
              <div className="absolute inset-0 animate-shimmer opacity-70" />
              <div
                className="absolute left-0 right-0 h-16 bg-gradient-to-b from-transparent via-primary/60 to-transparent blur-md"
                style={{ animation: "scan-sweep 1.0s ease-in-out infinite" }}
              />

              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                <Sparkles className="h-5 w-5 text-primary animate-pulse" />
                <p className="text-[10px] uppercase tracking-[0.3em] text-primary">
                  Scanning
                </p>
                <p className="text-[10px] tabular-nums text-muted-foreground">
                  {progress}%
                </p>
              </div>
            </div>
          ) : (
            <button
              onClick={() => uploadRef.current?.click()}
              aria-label={`Add ${label} photo`}
              className="relative h-16 w-16 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center hover:bg-primary/20 hover:scale-105 transition-all"
            >
              <Plus className="h-6 w-6 text-primary" strokeWidth={1.5} />
            </button>
          )}
        </div>

        {/* Footer buttons */}
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={() => uploadRef.current?.click()}
            className="inline-flex items-center justify-center gap-1.5 px-5 py-1.5 rounded-full border border-border/60 bg-background/40 text-sm text-foreground hover:border-primary/40 transition-colors"
          >
            <Upload className="h-3.5 w-3.5" /> Upload
          </button>
          <button
            onClick={() => setShowCamera(true)}
            className="inline-flex items-center justify-center gap-1.5 px-5 py-1.5 rounded-full border border-border/60 bg-background/40 text-sm text-foreground hover:border-primary/40 transition-colors"
          >
            <Camera className="h-3.5 w-3.5" /> Camera
          </button>
          {preview && (
            <button
              onClick={() => setPreview(null)}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              <RotateCcw className="h-3 w-3" /> Retake
            </button>
          )}
        </div>

        <input
          ref={uploadRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />

        <CameraModal
          isOpen={showCamera}
          onClose={() => setShowCamera(false)}
          onCapture={handleFile}
          label={label}
        />
      </div>
    </motion.div>
  );
};

const UploadSection = () => {
  const [name, setName] = useState("");
  const [leftPalm, setLeftPalm] = useState(null);
  const [rightPalm, setRightPalm] = useState(null);
  const [error, setError] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const handleAnalyze = () => {
    if (!name.trim()) {
      setError("Please enter your name to begin your reading.");
      return;
    }
    if (!leftPalm || !rightPalm) {
      setError("Please upload both left and right palm images to continue.");
      return;
    }

    setError("");
    setIsAnalyzing(true);
    // Simulate AI processing delay
    setTimeout(() => {
      setIsAnalyzing(false);
      setIsComplete(true);
    }, 1500);
  };

  return (
    <section
      id="uploadCard"
      className="relative py-24 px-4 sm:px-8 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-radial" />
      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center max-w-2xl mx-auto mb-14 text-scan-reveal relative"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">
            Your Journey Starts Here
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
              {"Get Your ".split(" ").map((word, i) => (
                <motion.span
                  key={i}
                  variants={{
                    hidden: { opacity: 0, y: 15, filter: "blur(10px)" },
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
                  hidden: { opacity: 0, scale: 0.9, filter: "blur(10px)" },
                  visible: { opacity: 1, scale: 1, filter: "blur(0px)" }
                }}
                className="text-gold-gradient not-italic font-medium inline-block"
              >
                Personalised
              </motion.em>
              {" Palm Reading".split(" ").map((word, i) => (
                <motion.span
                  key={i}
                  variants={{
                    hidden: { opacity: 0, y: 15, filter: "blur(10px)" },
                    visible: { opacity: 1, y: 0, filter: "blur(0px)" }
                  }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="inline-block ml-[0.2em]"
                >
                  {word}
                </motion.span>
              ))}
            </motion.h2>

            {/* Shimmer Overlay */}
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.8 }}
              className="absolute inset-0 font-display text-4xl sm:text-5xl lg:text-6xl text-balance animate-text-scan pointer-events-none z-20"
              aria-hidden="true"
            >
              {"Get Your ".split(" ").map((word, i) => (
                <span key={i} className="inline-block mr-[0.2em]">{word}</span>
              ))}
              <em className="not-italic font-medium inline-block text-transparent">Personalised</em>
              {" Palm Reading".split(" ").map((word, i) => (
                <span key={i} className="inline-block ml-[0.2em]">{word}</span>
              ))}
            </motion.h2>
          </div>

          <div className="relative mt-5">
            <motion.p
              initial={{ opacity: 0, y: 15, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-muted-foreground text-balance relative z-10"
            >
              Upload both palms. Our AI, trained on centuries of palmistry
              tradition, reads what eyes alone cannot see - your personality, your
              path, and what lies ahead.
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 1.0 }}
              className="absolute inset-0 text-balance animate-text-scan pointer-events-none z-20"
              aria-hidden="true"
            >
              Upload both palms. Our AI, trained on centuries of palmistry
              tradition, reads what eyes alone cannot see - your personality, your
              path, and what lies ahead.
            </motion.p>
          </div>
        </motion.div>

        {!isComplete ? (
          <motion.div
            key="upload-form"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="glass-strong rounded-3xl p-6 sm:p-10"
          >
            {/* Top row: step pill + counter */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/40 bg-primary/5 text-[11px] uppercase tracking-[0.25em] text-primary">
                ✦ Step 1 of 2 — Upload Your Palms
              </span>
              <div className="inline-flex items-center gap-2 text-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                <span className="text-foreground font-semibold">2 people</span>
                <span className="text-muted-foreground">
                  got their reading today
                </span>
              </div>
            </div>

            {/* Name */}
            <div className="mb-8">
              <label className="block text-xs uppercase tracking-[0.25em] text-muted-foreground mb-3">
                Your Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Aanya"
                className="w-full bg-background/40 border border-border/60 rounded-full px-5 py-3.5 outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>

            {/* Palms */}
            <div className="grid sm:grid-cols-2 gap-5">
              <PalmUpload
                side="left"
                label="Left Palm"
                hint="Innate traits & potential"
                onPreviewChange={(url) => setLeftPalm(url)}
              />
              <PalmUpload
                side="right"
                label="Right Palm"
                hint="Current path & destiny"
                onPreviewChange={(url) => setRightPalm(url)}
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="mt-8 text-center text-red-400 text-sm font-medium animate-in fade-in slide-in-from-bottom-2">
                {error}
              </div>
            )}

            {/* CTA */}
            <div className="mt-4 flex flex-col items-center">
              <button
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className={`relative group inline-flex items-center justify-center gap-2 px-10 py-4 rounded-full bg-gradient-gold text-primary-foreground font-medium transition-transform ${isAnalyzing ? 'opacity-80 cursor-wait' : 'animate-glow-pulse hover:scale-[1.02]'}`}
              >
                {isAnalyzing ? (
                  <>
                    <Sparkles className="h-4 w-4 animate-spin-slow" /> Analyzing...
                  </>
                ) : (
                  "Analyse My Destiny ✦"
                )}
              </button>
              <p className="mt-4 text-center text-xs text-muted-foreground">
                Instant · No subscription · No account needed
              </p>
            </div>

            {/* Feature pills */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {["Encrypted", "Instant", "No Spam", "10,000+ Readings"].map(
                (label) => (
                  <span
                    key={label}
                    className="px-4 py-1.5 rounded-full border border-border/60 bg-background/40 text-[10px] uppercase tracking-[0.25em] text-muted-foreground"
                  >
                    {label}
                  </span>
                ),
              )}
            </div>

            {/* Bottom Info Text (From Image) */}
            <div className="mt-6 grid sm:grid-cols-2 md:grid-cols-3 gap-6 pt-6 border-t border-border/10 text-[10px] sm:text-[11px] leading-relaxed text-muted-foreground/80">
              <div className="flex flex-col gap-2">
                <p>
                  Take photos in good natural light, palm facing up, fingers
                  slightly spread
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <p>
                  Your images are encrypted end-to-end - never shared or stored
                  beyond your reading
                </p>
              </div>
              <div className="flex flex-col gap-2 sm:col-span-2 md:col-span-1">
                <p>
                  Results in seconds - no waiting, no email, no sign-up required
                </p>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="results-view"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="glass-strong rounded-3xl p-8 sm:p-14 max-w-4xl mx-auto"
          >
            <div className="text-center mb-10 text-scan-reveal">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 text-[11px] uppercase tracking-[0.25em] text-primary mb-4">
                <span className="text-primary">✦</span> READING COMPLETE
              </span>
              <p className="text-muted-foreground uppercase tracking-[0.2em] text-sm mb-6">
                Your Reading, {name || "Seeker"}
              </p>
              <div className="relative">
                <h3 className="font-display italic text-4xl sm:text-5xl lg:text-6xl text-gold-gradient leading-tight max-w-3xl mx-auto pb-2">
                  A journey from inherited wisdom to self-made destiny.
                </h3>
                <h3 className="absolute inset-0 font-display italic text-4xl sm:text-5xl lg:text-6xl text-transparent leading-tight max-w-3xl mx-auto pb-2 animate-text-scan pointer-events-none" aria-hidden="true">
                  A journey from inherited wisdom to self-made destiny.
                </h3>
              </div>
            </div>

            <p className="text-muted-foreground/90 leading-relaxed text-sm sm:text-base max-w-3xl mx-auto text-center mb-12">
              Your dual palm analysis reveals a personality deeply rooted in independence and creative
              intelligence. Your left palm shows a strong foundation of intuition and inherited emotional
              wisdom, while your right palm reveals a decisive, results-driven nature that has been consciously
              shaped over time. Together, they paint a portrait of someone who combines inner depth with
              outward capability in a rare and powerful way. There is a quiet confidence here - one that does
              not need validation to move forward. Your full palm analysis reveals deeper insights about your
              personality, career direction, money patterns, and emotional style.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 max-w-3xl mx-auto">
              {[
                "Independent and self-directed thinker",
                "High emotional intelligence beneath a calm exterior",
                "Driven by purpose, not just routine",
                "Quietly ambitious with strong follow-through",
                "Values depth in relationships over breadth"
              ].map((trait, i) => (
                <motion.span
                  key={trait}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: i * 0.05 + 0.3 }}
                  className="px-5 py-2.5 rounded-full border border-primary/30 bg-background/50 text-xs sm:text-sm text-foreground/90 text-center"
                >
                  {trait}
                </motion.span>
              ))}
            </div>

            <div className="mt-12 text-center">
              <button
                onClick={() => setIsComplete(false)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border/60 hover:border-primary/40 text-xs uppercase tracking-widest text-muted-foreground hover:text-primary transition-all"
              >
                Start New Reading
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default UploadSection;
