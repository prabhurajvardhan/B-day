import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { content } from '../content';
import BackgroundAtmosphere from './BackgroundAtmosphere';

export default function Chapter06UnexpectedTurn({ onNext }: { onNext: () => void }) {
  const [step, setStep] = useState(0);
  const messages = content.friendshipMessages;

  useEffect(() => {
    if (step === 0) {
      setTimeout(() => setStep(1), 4000);
    } else if (step === 1) {
      setTimeout(() => setStep(2), 3500);
    } else if (step === 2) {
      let delay = 0;
      messages.forEach((_, i) => {
        delay += 3000;
        setTimeout(() => setStep(3 + i), delay);
      });
      setTimeout(() => setStep(100), delay + 4000); // 100 means complete
    }
  }, [step, messages.length]);

  return (
    <div className="relative flex flex-col items-center justify-center w-full min-h-[100dvh] px-6 py-12 overflow-hidden">
      <BackgroundAtmosphere variant="quiet" />
      
      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.p
            key="0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="text-white/40 text-sm tracking-[0.2em] uppercase absolute"
          >
            Okay.
          </motion.p>
        )}
        
        {step === 1 && (
          <motion.p
            key="1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="text-white/80 text-xl font-light absolute text-center leading-relaxed"
          >
            Enough messing around.<br/>
            <span className="text-white/50 text-base mt-4 inline-block">There's something I actually wanted to say.</span>
          </motion.p>
        )}
      </AnimatePresence>

      {step >= 2 && (
        <div className="max-w-md w-full space-y-10 z-10">
          <div className="space-y-8">
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15, filter: 'blur(5px)' }}
                animate={{ 
                  opacity: step >= 3 + i ? 1 : 0, 
                  y: step >= 3 + i ? 0 : 15,
                  filter: step >= 3 + i ? 'blur(0px)' : 'blur(5px)'
                }}
                transition={{ duration: 2, ease: "easeOut" }}
                className="text-center"
              >
                <p className="text-xl md:text-2xl text-white/90 font-serif italic">{msg}</p>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: step === 100 ? 1 : 0 }}
        transition={{ duration: 2 }}
        onClick={onNext}
        disabled={step !== 100}
        className="absolute bottom-16 px-10 py-3 rounded-full border border-white/10 text-white/60 hover:text-white hover:bg-white/5 hover:border-white/30 transition-all tracking-[0.2em] text-xs uppercase z-20"
      >
        Continue
      </motion.button>
    </div>
  );
}
