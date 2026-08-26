import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { content } from '../content';
import BackgroundAtmosphere from './BackgroundAtmosphere';

export default function Chapter04MemoryReveal({ onNext }: { onNext: () => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const memories = content.memories;

  const handleNext = () => {
    if (currentIndex < memories.length - 1) {
      setRevealed(false);
      setTimeout(() => setCurrentIndex(prev => prev + 1), 800);
    } else {
      onNext();
    }
  };

  const currentMemory = memories[currentIndex];

  return (
    <div className="relative flex flex-col items-center justify-center w-full min-h-[100dvh] px-4 py-12 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={`bg-${currentIndex}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 w-full h-full"
        >
          <BackgroundAtmosphere variant="memory" imageUrl={currentMemory.image} />
        </motion.div>
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <motion.div
          key={`content-${currentIndex}`}
          initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative z-10 w-full max-w-sm md:max-w-md flex flex-col items-center"
        >
          <div className="text-center mb-8 h-16 flex flex-col justify-end">
            <h3 className="text-white/40 text-xs tracking-[0.2em] uppercase mb-3">
              Memory {currentIndex + 1} / {memories.length}
            </h3>
            <h2 className="text-xl md:text-2xl text-white/90 font-light font-serif">
              {revealed ? currentMemory.title : "Remember this?"}
            </h2>
          </div>

          <div 
            className="w-full aspect-[4/5] relative cursor-pointer group"
            onClick={() => setRevealed(true)}
          >
            <div className={`absolute inset-0 bg-white/5 rounded-sm backdrop-blur-sm transition-all duration-1000 ${revealed ? 'opacity-0' : 'opacity-100'}`} />
            
            <img 
              src={currentMemory.image} 
              alt={currentMemory.title} 
              className={`w-full h-full object-cover rounded-sm shadow-2xl transition-all duration-[2500ms] ease-out ${revealed ? 'opacity-100 blur-0 scale-100' : 'opacity-0 blur-xl scale-110'}`} 
            />
            
            {!revealed && (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="px-6 py-2 border border-white/20 rounded-full text-white/60 text-sm tracking-wider uppercase backdrop-blur-md bg-black/20 group-hover:bg-black/40 group-hover:border-white/40 transition-all">
                  Reveal
                </span>
              </div>
            )}
          </div>
          
          <div className={`mt-8 w-full transition-all duration-1000 delay-700 ${revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <p className="text-white/80 font-light text-center leading-relaxed">
              {currentMemory.story}
            </p>
            <div className="flex justify-between items-center mt-6 text-xs text-white/40 tracking-wider uppercase border-t border-white/10 pt-4">
              <span>{currentMemory.location}</span>
              <span>{currentMemory.date}</span>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: revealed ? 1 : 0 }}
        transition={{ delay: 2, duration: 1 }}
        onClick={handleNext}
        disabled={!revealed}
        className="absolute bottom-12 px-6 py-3 rounded-full border border-white/10 text-white/60 hover:text-white hover:border-white/30 hover:bg-white/5 backdrop-blur-md transition-all flex items-center gap-3 tracking-widest text-xs uppercase z-20"
      >
        {currentIndex < memories.length - 1 ? 'Next Memory' : 'Continue'}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
      </motion.button>
    </div>
  );
}
