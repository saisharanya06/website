import { motion, AnimatePresence } from "framer-motion";
import { RefreshCw, ChevronLeft } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const CameraModal = ({ isOpen, onClose, onCapture, label }) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [facingMode, setFacingMode] = useState("environment"); // default to back camera
  const [error, setError] = useState("");

  const startCamera = async () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
    }
    try {
      const newStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: facingMode,
          width: { ideal: 1920 },
          height: { ideal: 1080 },
        },
      });
      setStream(newStream);
      setError("");
      if (videoRef.current) {
        videoRef.current.srcObject = newStream;
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      setError("Could not access camera. Please check permissions or try using a secure (HTTPS) connection.");
    }
  };

  useEffect(() => {
    if (isOpen) {
      startCamera();
    } else {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
        setStream(null);
      }
    }
    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [isOpen, facingMode]);

  const handleCapture = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    
    // Set canvas dimensions to match video
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    const context = canvas.getContext("2d");
    
    // Draw the current video frame to the canvas
    if (facingMode === "user") {
      // Mirror the image if using front camera
      context.translate(canvas.width, 0);
      context.scale(-1, 1);
    }
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    // Convert canvas to blob/file
    canvas.toBlob((blob) => {
      if (!blob) return;
      const file = new File([blob], "palm-capture.jpg", { type: "image/jpeg" });
      onCapture(file);
      onClose();
    }, "image/jpeg", 0.95);
  };

  const toggleCamera = () => {
    setFacingMode((prev) => (prev === "environment" ? "user" : "environment"));
  };

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed inset-0 z-[9999] flex flex-col bg-background text-foreground"
          style={{
            backgroundImage: `
              radial-gradient(ellipse 80% 50% at 50% -10%, hsl(252 50% 18% / 0.5), transparent),
              radial-gradient(ellipse 60% 40% at 80% 110%, hsl(46 50% 20% / 0.25), transparent)
            `
          }}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 pt-10">
            <button
              onClick={onClose}
              className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
              BACK
            </button>
            <h3 className="font-display text-2xl text-primary/90">{label}</h3>
            <button
              onClick={toggleCamera}
              className="p-2.5 rounded-full border border-primary/20 text-primary hover:bg-primary/10 transition-all"
              aria-label="Switch Camera"
            >
              <RefreshCw className="w-5 h-5" />
            </button>
          </div>

          {/* Video Feed */}
          <div className="relative flex-1 flex flex-col items-center justify-center p-4 sm:p-6 overflow-hidden">
            <div className="relative w-full max-w-md aspect-[3/4] sm:aspect-[4/5] rounded-[2rem] overflow-hidden border border-primary/20 shadow-2xl shadow-primary/10 bg-black/60">
              {error ? (
                <div className="absolute inset-0 flex items-center justify-center text-center p-6 text-red-400">
                  {error}
                </div>
              ) : (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className={`w-full h-full object-cover ${facingMode === "user" ? "-scale-x-100" : ""}`}
                />
              )}
              
              {/* Alignment guide */}
              <div className="pointer-events-none absolute inset-0 border-[1.5px] border-primary/15 rounded-[2rem] m-6" />
            </div>

            <div className="mt-8 text-center flex flex-col items-center">
              <p className="text-xs text-primary/70 uppercase tracking-[0.2em] mb-2 font-medium">
                Hold palm flat · fingers spread · good light
              </p>
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest">
                Tap the gold circle to capture
              </p>
            </div>
          </div>

          {/* Footer / Controls */}
          <div className="p-8 pb-16 flex justify-center items-center">
            <button
              onClick={handleCapture}
              className="relative group w-20 h-20 rounded-full border-[2.5px] border-primary/60 flex items-center justify-center hover:scale-[1.03] active:scale-95 transition-all"
            >
              <span className="absolute inset-2.5 rounded-full bg-[#d0a354] shadow-[0_0_20px_hsl(46_75%_55%/0.4)] group-hover:shadow-[0_0_30px_hsl(46_75%_55%/0.6)] transition-all" />
            </button>
          </div>

          {/* Hidden canvas for taking the photo */}
          <canvas ref={canvasRef} className="hidden" />
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default CameraModal;
