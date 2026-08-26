import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { content } from '../content';
import BackgroundAtmosphere from './BackgroundAtmosphere';

export default function Chapter08Distance({ onNext }: { onNext: () => void }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const sequence = [
      setTimeout(() => setStep(1), 2500),
      setTimeout(() => setStep(2), 5500),
      setTimeout(() => setStep(3), 9000),
      setTimeout(() => setStep(4), 12500),
    ];
    return () => sequence.forEach(clearTimeout);
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center w-full min-h-[100dvh] px-6 text-center overflow-hidden">
      <BackgroundAtmosphere variant="distance" />

      {/* Sophisticated Map Lines */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.15] pointer-events-none z-0">
        <svg viewBox="0 0 1000 500" className="w-full h-full max-w-5xl">
          <path d="M50,250 Q250,100 500,250 T950,250" fill="none" stroke="white" strokeWidth="1" strokeDasharray="4 8"/>
          <path d="M100,300 Q300,400 600,200 T900,100" fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="2 4"/>
          <circle cx="250" cy="250" r="150" fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="1 6" opacity="0.5" />
          <circle cx="750" cy="250" r="200" fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="1 6" opacity="0.5" />
        </svg>
      </div>

      <div className="relative z-10 w-full max-w-2xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, filter: 'blur(5px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="mb-20"
        >
          <h2 className="text-xl text-white/60 font-light mb-2 tracking-wide">Different places.</h2>
          <h2 className="text-xl text-white/60 font-light tracking-wide">Same friendship.</h2>
        </motion.div>

        <div className="relative w-full h-32 mb-20 flex items-center justify-center">
          {/* Connection Arc */}
          <svg className="absolute inset-0 w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 400 100">
            <motion.path
              d="M 50 80 Q 200 -20 350 80"
              fill="none"
              stroke="rgba(255,255,255,0.4)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: step >= 1 ? 1 : 0 }}
              transition={{ duration: 2.5, ease: "easeInOut" }}
            />
          </svg>

          {/* Points */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: step >= 1 ? 1 : 0, opacity: step >= 1 ? 1 : 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="absolute left-[10%] sm:left-[20%] top-20 flex flex-col items-center"
          >
            <div className="relative w-3 h-3">
              <div className="absolute inset-0 rounded-full bg-white opacity-80" />
              <div className="absolute inset-0 rounded-full bg-white animate-ping opacity-20" />
            </div>
            <span className="text-white/40 text-[10px] mt-4 uppercase tracking-[0.2em]">{content.distanceLocations.point1}</span>
          </motion.div>

          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: step >= 1 ? 1 : 0, opacity: step >= 1 ? 1 : 0 }}
            transition={{ duration: 1, delay: 2.2 }}
            className="absolute right-[10%] sm:right-[20%] top-20 flex flex-col items-center"
          >
            <div className="relative w-3 h-3">
              <div className="absolute inset-0 rounded-full bg-white opacity-80" />
              <div className="absolute inset-0 rounded-full bg-white animate-ping opacity-20" />
            </div>
            <span className="text-white/40 text-[10px] mt-4 uppercase tracking-[0.2em]">{content.distanceLocations.point2}</span>
          </motion.div>
        </div>

        <div className="space-y-8 h-32 mt-8">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: step >= 2 ? 1 : 0, y: step >= 2 ? 0 : 15 }}
            transition={{ duration: 1.5 }}
            className="text-lg md:text-xl text-white/80 font-light"
          >
            Distance changed where we are.
          </motion.p>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: step >= 3 ? 1 : 0, y: step >= 3 ? 0 : 15 }}
            transition={{ duration: 1.5 }}
            className="text-lg md:text-xl text-white/80 font-light"
          >
            But it didn't change the friendship.
          </motion.p>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: step >= 4 ? 1 : 0, y: step >= 4 ? 0 : 15 }}
            transition={{ duration: 1.5 }}
            className="text-xl md:text-2xl text-white/90 font-serif italic"
          >
            That's why I still wanted to celebrate you.
          </motion.p>
        </div>
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: step >= 4 ? 1 : 0 }}
        transition={{ duration: 1.5, delay: 1 }}
        onClick={onNext}
        disabled={step < 4}
        className="absolute bottom-12 px-6 py-3 rounded-full text-white/40 hover:text-white transition-colors z-20"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>
      </motion.button>
    </div>
  );
}
