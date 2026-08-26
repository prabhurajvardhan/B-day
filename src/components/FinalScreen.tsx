import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { content } from '../content';
import BackgroundAtmosphere from './BackgroundAtmosphere';

export default function FinalScreen({ onRestart }: { onRestart: () => void }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const sequence = [
      setTimeout(() => setStep(1), 3500),
      setTimeout(() => setStep(2), 7000),
      setTimeout(() => setStep(3), 10500),
    ];
    return () => sequence.forEach(clearTimeout);
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center w-full min-h-[100dvh] px-6 text-center overflow-hidden">
      <BackgroundAtmosphere variant="finale" />

      <div className="z-10 max-w-xl space-y-16 mb-24">
        <motion.p
          initial={{ opacity: 0, filter: 'blur(5px)' }}
          animate={{ opacity: step >= 0 ? 1 : 0, filter: step >= 0 ? 'blur(0px)' : 'blur(5px)' }}
          transition={{ duration: 2.5, ease: "easeOut" }}
          className="text-lg md:text-xl font-light text-white/60"
        >
          Yesterday was your birthday.
        </motion.p>
        
        <motion.p
          initial={{ opacity: 0, filter: 'blur(5px)' }}
          animate={{ opacity: step >= 1 ? 1 : 0, filter: step >= 1 ? 'blur(0px)' : 'blur(5px)' }}
          transition={{ duration: 2.5, ease: "easeOut" }}
          className="text-lg md:text-xl font-light text-white/60"
        >
          Today, I just wanted you to know...
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
          animate={{ 
            opacity: step >= 2 ? 1 : 0, 
            scale: step >= 2 ? 1 : 0.95,
            filter: step >= 2 ? 'blur(0px)' : 'blur(10px)'
          }}
          transition={{ duration: 3, ease: "easeOut" }}
          className="py-4"
        >
          <h2 className="text-3xl md:text-5xl font-serif italic text-white/90 font-light">
            You're appreciated.
          </h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: step >= 3 ? 1 : 0 }}
            transition={{ duration: 2, delay: 2 }}
            className="text-lg md:text-xl font-light text-white/60 mt-12"
          >
            Happy Birthday, {content.friendName}.
          </motion.p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: step >= 3 ? 1 : 0 }}
        transition={{ duration: 2.5, delay: 3 }}
        className="absolute bottom-12 flex flex-col items-center w-full px-6 z-20"
      >
        <p className="text-[10px] text-white/30 uppercase tracking-[0.3em] mb-10">
          Made specifically for {content.friendName}.
        </p>
        
        <button
          onClick={onRestart}
          className="px-8 py-3 rounded-full border border-white/10 text-white/40 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all flex items-center gap-3 text-xs tracking-[0.1em] uppercase backdrop-blur-sm"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
          Replay everything
        </button>
      </motion.div>
    </div>
  );
}
