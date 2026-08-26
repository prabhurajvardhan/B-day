import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import BackgroundAtmosphere from './BackgroundAtmosphere';

export default function Chapter02Delay({ onNext }: { onNext: () => void }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const sequence = [
      setTimeout(() => setStep(1), 3500),
      setTimeout(() => setStep(2), 6500),
      setTimeout(() => setStep(3), 9500),
      setTimeout(() => setStep(4), 13500),
    ];
    return () => sequence.forEach(clearTimeout);
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center w-full h-[100dvh] px-6 text-center">
      <BackgroundAtmosphere variant="time" />
      
      <div className="relative z-10 max-w-xl mx-auto space-y-14">
        <motion.p
          initial={{ opacity: 0, filter: 'blur(10px)' }}
          animate={{ opacity: step >= 0 ? 1 : 0, filter: step >= 0 ? 'blur(0px)' : 'blur(10px)' }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="text-xl md:text-2xl font-light text-white/70"
        >
          There's something I should probably admit.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: step >= 1 ? 1 : 0, y: step >= 1 ? 0 : 10 }}
          transition={{ duration: 1.5 }}
          className="text-xl md:text-2xl font-light text-white/70 leading-loose"
        >
          I was late. <br/>
          <span className="text-white/40 text-lg">Very late.</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: step >= 2 ? 1 : 0, scale: step >= 2 ? 1 : 0.98 }}
          transition={{ duration: 2 }}
          className="py-12"
        >
          <h2 className="text-3xl md:text-5xl font-serif italic text-white/90 font-light">
            Your birthday was yesterday.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: step >= 3 ? 1 : 0 }}
          transition={{ duration: 2 }}
          className="space-y-6"
        >
          <p className="text-sm text-white/40 italic font-serif">But...</p>
          <h3 className="text-xl md:text-3xl font-light text-white/80 leading-relaxed">
            I didn't want to send you<br/>just another message.
          </h3>
        </motion.div>
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: step >= 4 ? 1 : 0 }}
        transition={{ duration: 1.5 }}
        onClick={onNext}
        disabled={step < 4}
        className="absolute bottom-16 px-8 py-3 rounded-full border border-white/20 text-white/70 hover:text-white hover:bg-white/5 transition-all tracking-[0.15em] text-xs font-medium z-20 flex items-center gap-3 backdrop-blur-sm"
      >
        <span>KEEP GOING</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
      </motion.button>
    </div>
  );
}
