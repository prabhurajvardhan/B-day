import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import BackgroundAtmosphere from './BackgroundAtmosphere';

export default function Chapter03FirstSurprise({ onNext }: { onNext: () => void }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const sequence = [
      setTimeout(() => setStep(1), 2500),
      setTimeout(() => setStep(2), 5500),
      setTimeout(() => setStep(3), 8500),
      setTimeout(() => setStep(4), 11000),
    ];
    return () => sequence.forEach(clearTimeout);
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center w-full h-[100dvh] px-6 text-center">
      <BackgroundAtmosphere variant="archive" />

      <div className="relative z-10 max-w-xl mx-auto space-y-12">
        <motion.h2
          initial={{ opacity: 0, filter: 'blur(8px)', y: 10 }}
          animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="text-3xl md:text-5xl font-serif text-white/90 font-light"
        >
          So I made this.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: step >= 2 ? 1 : 0 }}
          transition={{ duration: 1.5 }}
          className="space-y-6"
        >
          <p className="text-lg md:text-xl text-white/60 font-light">There's a lot here.</p>
          <p className="text-lg md:text-xl text-white/60 font-light">Some of it you probably forgot.</p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: step >= 3 ? 1 : 0, y: step >= 3 ? 0 : 10 }}
          transition={{ duration: 2 }}
          className="text-xl md:text-3xl text-white/90 font-light font-serif italic"
        >
          Some of it... I definitely didn't.
        </motion.p>
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: step >= 4 ? 1 : 0 }}
        transition={{ duration: 1.5 }}
        onClick={onNext}
        disabled={step < 4}
        className="absolute bottom-16 px-8 py-4 rounded-full border border-white/20 hover:border-white/50 bg-black/40 text-white/80 hover:text-white backdrop-blur-md transition-all tracking-[0.15em] text-xs font-medium z-20 flex items-center gap-3"
      >
        <span>OPEN THE FIRST MEMORY</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
      </motion.button>
    </div>
  );
}
