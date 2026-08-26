import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { content } from '../content';
import BackgroundAtmosphere from './BackgroundAtmosphere';

export default function Chapter11RealMessage({ onNext }: { onNext: () => void }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const sequence = [
      setTimeout(() => setStep(1), 2000),
      setTimeout(() => setStep(2), 5000),
      setTimeout(() => setStep(3), 8000),
      setTimeout(() => setStep(4), 11000),
      setTimeout(() => setStep(5), 14000),
    ];
    return () => sequence.forEach(clearTimeout);
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center w-full min-h-[100dvh] px-6 py-12 overflow-hidden">
      <BackgroundAtmosphere variant="message" />

      <div className="z-10 w-full max-w-2xl mx-auto flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, filter: 'blur(10px)', y: 20 }}
          animate={{ opacity: step >= 1 ? 1 : 0, filter: step >= 1 ? 'blur(0px)' : 'blur(10px)', y: step >= 1 ? 0 : 20 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="mb-16"
        >
          <h1 className="text-3xl md:text-4xl font-light tracking-wide text-white/90 mb-4 font-serif">
            HAPPY BELATED BIRTHDAY,
          </h1>
          <h1 className="text-4xl md:text-5xl font-serif italic text-white font-light tracking-wider">
            {content.friendName.toUpperCase()}
          </h1>
        </motion.div>

        <div className="space-y-6 mb-20">
          <motion.p 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: step >= 2 ? 1 : 0, y: step >= 2 ? 0 : 10 }} 
            transition={{ duration: 1.5 }}
            className="text-white/60 font-light"
          >
            Yes. I'm one day late.
          </motion.p>
          <motion.p 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: step >= 3 ? 1 : 0, y: step >= 3 ? 0 : 10 }} 
            transition={{ duration: 1.5 }}
            className="text-white/60 font-light"
          >
            But...
          </motion.p>
          <motion.p 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: step >= 4 ? 1 : 0, y: step >= 4 ? 0 : 10 }} 
            transition={{ duration: 1.5 }}
            className="text-white/60 font-light"
          >
            I hope I made the wait worth it.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: step >= 5 ? 1 : 0, y: step >= 5 ? 0 : 20 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="relative w-full max-w-lg"
        >
          <div className="absolute -left-4 -top-4 text-4xl text-white/10 font-serif">"</div>
          <p className="text-lg md:text-xl text-white/90 leading-loose font-serif italic px-6 text-center">
            {content.mainMessage}
          </p>
          <div className="absolute -right-4 -bottom-8 text-4xl text-white/10 font-serif">"</div>
        </motion.div>
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: step >= 5 ? 1 : 0 }}
        transition={{ delay: 3, duration: 1.5 }}
        onClick={onNext}
        disabled={step < 5}
        className="absolute bottom-12 px-10 py-3 rounded-full border border-white/20 text-white/80 hover:text-white hover:bg-white/5 transition-all tracking-[0.2em] text-xs uppercase z-20"
      >
        Continue
      </motion.button>
    </div>
  );
}
