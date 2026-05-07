import { useState } from "react";
import { motion } from "framer-motion";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import UploadSection from "@/components/UploadSection";
import PalmLines from "@/components/PalmLines";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import Intro from "@/components/Intro";

const Index = () => {
  const [showIntro, setShowIntro] = useState(true);
  const [isReady, setIsReady] = useState(false);

  return (
    <main className="min-h-screen bg-background text-foreground">
      {showIntro && (
        <Intro 
          onComplete={() => {
            setShowIntro(false);
            setIsReady(true);
          }} 
        />
      )}
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={!showIntro ? { opacity: 1 } : {}}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      >
        <Nav />
        <h1 className="sr-only">
          PalmRekha — AI Palm Reading: Ancient Wisdom, Modern Intelligence
        </h1>
        <Hero isReady={isReady} />
        <UploadSection />
        <PalmLines />
        <Process />
        <Testimonials />
        <FAQ />
        <FinalCTA />
        <Footer />
      </motion.div>
    </main>
  );
};

export default Index;
