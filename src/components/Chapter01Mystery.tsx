import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import BackgroundAtmosphere from './BackgroundAtmosphere';

export default function Chapter01Mystery({ onNext }: { onNext: () => void }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 3000);
    const t2 = setTimeout(() => setStep(2), 6000);
    const t3 = setTimeout(() => setStep(3), 8000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center w-full h-[100dvh] px-6 text-center">
      <BackgroundAtmosphere variant="mystery" />
      
      <div className="z-10 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="space-y-8"
        >
          <motion.h1 
            className="text-2xl md:text-3xl font-light text-white/60 tracking-wide"
          >
            Before you leave...
          </motion.h1>

          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: step >= 1 ? 1 : 0, y: step >= 1 ? 0 : 15 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="text-3xl md:text-4xl font-light text-white/90 tracking-wide"
          >
            I made something for you.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: step >= 2 ? 1 : 0 }}
            transition={{ duration: 2 }}
            className="text-xs text-white/40 tracking-[0.3em] uppercase mt-12 font-medium"
          >
            Don't rush.
          </motion.p>
        </motion.div>
      </div>

      <motion.button
        initial={{ opacity: 0, filter: 'blur(5px)' }}
        animate={{ opacity: step >= 3 ? 1 : 0, filter: step >= 3 ? 'blur(0px)' : 'blur(5px)' }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        onClick={onNext}
        disabled={step < 3}
        className="absolute bottom-20 px-10 py-3 rounded-full border border-white/10 hover:border-white/40 hover:bg-white/5 transition-all duration-700 tracking-[0.2em] text-xs text-white/70 backdrop-blur-sm z-20"
      >
        ENTER
      </motion.button>
    </div>
  );
}
