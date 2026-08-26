import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { content } from '../content';
import BackgroundAtmosphere from './BackgroundAtmosphere';

export default function Chapter07ThingsINeverSay({ onNext }: { onNext: () => void }) {
  const [index, setIndex] = useState(0);
  const cards = content.thingsINeverSay;

  const nextCard = () => {
    if (index < cards.length) {
      setIndex(prev => prev + 1);
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center w-full min-h-[100dvh] px-6 py-12 overflow-hidden">
      <BackgroundAtmosphere variant="cards" />
      
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute top-20 text-center z-10 w-full px-6"
      >
        <h2 className="text-xl md:text-2xl text-white/60 font-light tracking-wide">Things I probably</h2>
        <h2 className="text-xl md:text-2xl text-white/60 font-light tracking-wide">don't say enough.</h2>
      </motion.div>

      <div className="relative w-full max-w-sm aspect-[4/5] mt-10 z-20" onClick={nextCard}>
        <AnimatePresence mode="popLayout">
          {index < cards.length ? (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9, y: 20, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: index % 2 === 0 ? 1 : -1 }}
              exit={{ opacity: 0, scale: 1.05, y: -40, rotate: 5, filter: 'blur(10px)' }}
              transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
              className="absolute inset-0 bg-white/[0.03] backdrop-blur-2xl border border-white/10 rounded-2xl p-8 md:p-12 flex flex-col justify-center items-center text-center shadow-[0_0_50px_rgba(255,255,255,0.02)] cursor-pointer overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/5 to-transparent opacity-50" />
              
              <p className="text-xl md:text-2xl text-white/90 font-serif italic leading-relaxed relative z-10">
                "{cards[index]}"
              </p>
              
              <div className="absolute bottom-8 right-8 text-xs font-mono text-white/30 tracking-widest">
                0{index + 1} / 0{cards.length}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="done"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.5 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <button
                onClick={onNext}
                className="px-10 py-3 rounded-full border border-white/20 text-white/80 hover:text-white hover:bg-white/5 transition-all tracking-[0.2em] text-xs uppercase"
              >
                Continue
              </button>
            </motion.div>
          )}
        </AnimatePresence>
        
        {index < cards.length && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="absolute -bottom-16 left-0 right-0 text-center text-white/30 text-xs tracking-widest uppercase animate-pulse pointer-events-none"
          >
            Tap card to reveal next
          </motion.div>
        )}
      </div>
    </div>
  );
}
