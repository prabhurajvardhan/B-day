import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { content } from '../content';
import BackgroundAtmosphere from './BackgroundAtmosphere';

export default function Chapter05Fun({ onNext }: { onNext: () => void }) {
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  
  const questions = content.quizQuestions;
  const currentQ = questions[qIndex];

  const handleSelect = (idx: number) => {
    if (showResult) return;
    setSelected(idx);
    setShowResult(true);
    
    setTimeout(() => {
      if (qIndex < questions.length - 1) {
        setQIndex(prev => prev + 1);
        setSelected(null);
        setShowResult(false);
      }
    }, 2000);
  };

  const isComplete = showResult && qIndex === questions.length - 1;

  return (
    <div className="relative flex flex-col items-center justify-center w-full min-h-[100dvh] px-6 py-12 overflow-hidden">
      <BackgroundAtmosphere variant="fun" />
      
      <div className="relative z-10 w-full max-w-md text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5 }}
          className="mb-12"
        >
          <h2 className="text-2xl md:text-3xl font-light text-white/90 mb-2 font-serif italic">Let's be honest.</h2>
          <p className="text-sm text-white/50 tracking-widest uppercase">How well do you remember us?</p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!isComplete ? (
            <motion.div
              key={qIndex}
              initial={{ opacity: 0, y: 20, filter: 'blur(5px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -20, filter: 'blur(5px)' }}
              transition={{ duration: 0.8 }}
              className="bg-black/20 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl"
            >
              <div className="text-white/40 text-xs font-medium mb-6 uppercase tracking-[0.2em]">
                0{qIndex + 1} / 0{questions.length}
              </div>
              <h3 className="text-xl md:text-2xl text-white font-light mb-10 leading-snug">
                {currentQ.question}
              </h3>
              
              <div className="space-y-3">
                {currentQ.options.map((opt, idx) => {
                  let btnClass = "border-white/10 text-white/70 hover:bg-white/5 hover:border-white/30";
                  if (showResult) {
                    if (idx === currentQ.correctAnswer) {
                      btnClass = "bg-white/10 border-white text-white";
                    } else if (idx === selected) {
                      btnClass = "border-red-500/50 text-red-300/50";
                    } else {
                      btnClass = "border-white/5 text-white/20";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelect(idx)}
                      disabled={showResult}
                      className={`w-full p-4 rounded-xl border transition-all duration-500 flex items-center font-light ${btnClass}`}
                    >
                      <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center mr-4 text-xs opacity-50">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      {opt}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="complete"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5 }}
              className="mt-12 space-y-12"
            >
              <h3 className="text-2xl text-white/80 font-light leading-relaxed">
                Okay...<br/>you actually remember more<br/>than I expected.
              </h3>
              <button
                onClick={onNext}
                className="px-8 py-3 rounded-full border border-white/20 text-white/70 hover:text-white hover:bg-white/5 transition-all tracking-widest uppercase text-xs"
              >
                Continue
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
