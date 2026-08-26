import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { content } from '../content';
import BackgroundAtmosphere from './BackgroundAtmosphere';

export default function Chapter12FinalSurprise({ onNext }: { onNext: () => void }) {
  const [step, setStep] = useState(0);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);

  useEffect(() => {
    const sequence = [
      setTimeout(() => setStep(1), 2000),
      setTimeout(() => setStep(2), 4500),
      setTimeout(() => setStep(3), 7000),
    ];
    return () => sequence.forEach(clearTimeout);
  }, []);

  const openEnvelope = () => {
    setEnvelopeOpen(true);
  };

  return (
    <div className="relative flex flex-col items-center justify-center w-full min-h-[100dvh] px-6 py-12 overflow-hidden">
      <BackgroundAtmosphere variant={envelopeOpen ? 'quiet' : 'mystery'} />
      
      <AnimatePresence mode="wait">
        {!envelopeOpen ? (
          <motion.div
            key="pre"
            exit={{ opacity: 0, filter: 'blur(10px)' }}
            transition={{ duration: 1.5 }}
            className="flex flex-col items-center max-w-sm text-center z-10"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: step >= 0 ? 1 : 0 }}
              transition={{ duration: 1.5 }}
              className="text-white/50 text-sm tracking-[0.2em] uppercase mb-8"
            >
              Wait.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: step >= 1 ? 1 : 0, y: step >= 1 ? 0 : 10 }}
              transition={{ duration: 1.5 }}
              className="text-xl md:text-2xl text-white/90 font-light mb-16"
            >
              You thought that was everything?
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: step >= 2 ? 1 : 0, y: step >= 2 ? 0 : 20 }}
              transition={{ duration: 1.5 }}
              className="relative"
            >
              <button
                onClick={step >= 2 ? openEnvelope : undefined}
                className="px-10 py-4 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 hover:border-white/40 text-white/90 transition-all tracking-[0.15em] text-xs font-medium backdrop-blur-md"
              >
                ONE LAST THING
              </button>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="post"
            initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 2, delay: 0.5, ease: "easeOut" }}
            className="w-full max-w-xl mx-auto flex flex-col items-center text-center z-10"
          >
            <div className="space-y-8 text-lg md:text-xl text-white/80 font-serif italic leading-loose whitespace-pre-line px-4">
              {content.finalMessage}
            </div>

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3, duration: 1.5 }}
              onClick={onNext}
              className="mt-20 px-10 py-3 rounded-full border border-white/10 text-white/50 hover:text-white hover:bg-white/5 transition-all tracking-[0.2em] text-xs uppercase"
            >
              Finish
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
