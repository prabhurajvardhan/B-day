import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import BackgroundAtmosphere from './BackgroundAtmosphere';

export default function Chapter10BigBuildUp({ onNext }: { onNext: () => void }) {
  const [step, setStep] = useState(0);
  const [candlesLit, setCandlesLit] = useState(3);

  useEffect(() => {
    const sequence = [
      setTimeout(() => setStep(1), 2500),
      setTimeout(() => setStep(2), 5500),
      setTimeout(() => setStep(3), 8500),
      setTimeout(() => setStep(4), 12000),
      setTimeout(() => setStep(5), 15000),
    ];
    return () => sequence.forEach(clearTimeout);
  }, []);

  const handleBlowCandle = () => {
    if (candlesLit > 0) {
      const newCount = candlesLit - 1;
      setCandlesLit(newCount);
      if (newCount === 0) {
        // Trigger cinematic light burst and confetti
        setStep(6);
        
        setTimeout(() => {
          const duration = 4 * 1000;
          const animationEnd = Date.now() + duration;
          const defaults = { startVelocity: 20, spread: 360, ticks: 100, zIndex: 0, colors: ['#ffffff', '#fde047', '#fef08a'] };

          const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

          const interval: any = setInterval(function() {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
              return clearInterval(interval);
            }

            const particleCount = 40 * (timeLeft / duration);
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
          }, 250);
        }, 500); // slight delay after darkness
        
        setTimeout(() => {
          setStep(7); // show continue button
        }, 5000);
      }
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center w-full min-h-[100dvh] px-6 text-center overflow-hidden">
      <BackgroundAtmosphere variant={step === 6 ? 'finale' : 'birthday'} />

      <AnimatePresence mode="wait">
        {step < 4 && (
          <motion.div
            key="text"
            exit={{ opacity: 0, filter: 'blur(10px)' }}
            transition={{ duration: 1.5 }}
            className="space-y-16 max-w-sm z-10"
          >
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: step >= 1 ? 1 : 0, y: step >= 1 ? 0 : 10 }}
              transition={{ duration: 1.5 }}
              className="text-xl md:text-2xl text-white/70 font-light"
            >
              So...
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: step >= 2 ? 1 : 0, y: step >= 2 ? 0 : 10 }}
              transition={{ duration: 1.5 }}
              className="text-xl md:text-2xl text-white/70 font-light"
            >
              After all of that...
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: step >= 3 ? 1 : 0, y: step >= 3 ? 0 : 10 }}
              transition={{ duration: 1.5 }}
              className="text-xl md:text-2xl text-white/70 font-light"
            >
              There's still one thing left.
            </motion.p>
          </motion.div>
        )}

        {step >= 4 && (
          <motion.div
            key="cake"
            initial={{ opacity: 0 }}
            animate={{ opacity: step === 6 ? 0 : 1 }} // Fade to black when candles go out
            transition={{ duration: step === 6 ? 0.3 : 2 }} // Quick fade out, slow fade in
            className="flex flex-col items-center justify-center w-full z-10"
          >
            <motion.h2 
              initial={{ opacity: 0, y: -10, filter: 'blur(5px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: 1, duration: 2 }}
              className="text-4xl md:text-6xl font-serif italic text-white/90 mb-20 tracking-wide font-light"
            >
              Your birthday.
            </motion.h2>

            <div className="relative cursor-pointer select-none mb-12" onClick={handleBlowCandle}>
              {/* Minimalist Premium Cake */}
              <div className="flex justify-center gap-8 mb-2">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="relative w-2 h-20 bg-white/20 rounded-sm">
                    {/* Flame */}
                    <AnimatePresence>
                      {candlesLit > i && (
                        <motion.div 
                          exit={{ opacity: 0, scale: 0, y: -10 }}
                          className="absolute -top-8 left-1/2 -translate-x-1/2 w-3 h-8 bg-white rounded-full blur-[2px] origin-bottom"
                          animate={{ 
                            scale: [1, 1.1, 1, 1.05, 1],
                            rotate: [0, -3, 3, -1, 0]
                          }}
                          transition={{ repeat: Infinity, duration: 0.5 + Math.random() * 0.5 }}
                        >
                          <div className="absolute inset-0 bg-yellow-200 blur-md rounded-full opacity-60 scale-150" />
                          <div className="absolute inset-0 bg-orange-400 blur-xl rounded-full opacity-40 scale-300" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>

              {/* Minimal Base */}
              <div className="w-64 h-2 bg-white/20 rounded-full mx-auto shadow-[0_0_30px_rgba(255,255,255,0.1)] relative">
                <div className="absolute inset-0 blur-sm bg-white/30 rounded-full" />
              </div>
            </div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: step >= 5 ? (candlesLit > 0 ? 1 : 0) : 0 }}
              className="text-white/40 text-[10px] tracking-[0.3em] uppercase mt-12 animate-pulse"
            >
              Make a wish. Tap to blow.
            </motion.div>
          </motion.div>
        )}

        {step >= 6 && (
          <motion.div
            key="celebration"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 2 }}
            className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none"
          >
             <div className="absolute inset-0 bg-white/5 backdrop-blur-sm transition-opacity duration-[3000ms]" />
          </motion.div>
        )}
      </AnimatePresence>

      {step >= 7 && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5 }}
          onClick={onNext}
          className="absolute bottom-16 px-10 py-3 rounded-full border border-white/20 text-white/80 hover:text-white hover:bg-white/5 transition-all tracking-[0.2em] text-xs uppercase z-30 backdrop-blur-md"
        >
          Continue
        </motion.button>
      )}
    </div>
  );
}
