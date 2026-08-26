import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { content } from '../content';
import BackgroundAtmosphere from './BackgroundAtmosphere';

export default function Chapter09TimeMachine({ onNext }: { onNext: () => void }) {
  const [index, setIndex] = useState(0);
  const timeline = content.timeline;

  const nextPoint = () => {
    if (index < timeline.length - 1) setIndex(prev => prev + 1);
  };
  
  const prevPoint = () => {
    if (index > 0) setIndex(prev => prev - 1);
  };

  const currentItem = timeline[index];

  return (
    <div className="relative flex flex-col w-full min-h-[100dvh] px-4 py-12 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={`bg-${index}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 w-full h-full"
        >
          <BackgroundAtmosphere variant="memory" imageUrl={currentItem.image} />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-20 text-center mt-8 mb-12">
        <h2 className="text-sm md:text-base font-light text-white/50 tracking-[0.2em] uppercase">A few moments<br/>from our timeline.</h2>
      </div>

      {/* Timeline track */}
      <div className="relative w-full max-w-3xl mx-auto mb-8 z-20 px-8">
        <div className="absolute top-1/2 left-8 right-8 h-px bg-white/20 -translate-y-1/2" />
        
        <div className="flex justify-between relative">
          {timeline.map((item, i) => (
            <div 
              key={i}
              onClick={() => setIndex(i)}
              className="flex flex-col items-center cursor-pointer group"
            >
              <motion.div 
                className={`w-2 h-2 rounded-full mb-4 transition-all duration-500 ${i === index ? 'bg-white shadow-[0_0_15px_rgba(255,255,255,1)]' : i < index ? 'bg-white/50' : 'bg-transparent border border-white/30 group-hover:border-white/70'}`}
                animate={{ scale: i === index ? 1.5 : 1 }}
              />
              <span className={`text-[10px] md:text-xs font-mono transition-colors tracking-widest uppercase ${i === index ? 'text-white' : 'text-white/30 group-hover:text-white/60'}`}>
                {item.year}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Timeline Content */}
      <div className="flex-1 flex flex-col items-center justify-center relative z-20 w-full max-w-sm mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, filter: 'blur(10px)', scale: 0.95 }}
            animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
            exit={{ opacity: 0, filter: 'blur(10px)', scale: 1.05 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="w-full flex flex-col items-center"
          >
            {currentItem.image && (
              <div className="w-full aspect-square md:aspect-[4/3] mb-8 bg-white/5 p-2 rounded-sm backdrop-blur-sm border border-white/10 shadow-2xl">
                <img 
                  src={currentItem.image} 
                  alt={currentItem.title}
                  className="w-full h-full object-cover rounded-sm grayscale-[20%] contrast-110"
                />
              </div>
            )}
            
            <div className="text-center px-4">
              <h4 className="text-xl md:text-2xl font-serif italic text-white/90 mb-4">{currentItem.title}</h4>
              <p className="text-white/70 font-light leading-relaxed">
                {currentItem.description}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="relative z-20 flex justify-between items-center w-full max-w-md mx-auto mt-8 pb-8">
        <button 
          onClick={prevPoint} 
          className={`p-4 rounded-full transition-all ${index === 0 ? 'opacity-0 pointer-events-none' : 'opacity-100 text-white/50 hover:text-white'}`}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        
        {index === timeline.length - 1 ? (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={onNext}
            className="px-8 py-3 rounded-full border border-white/20 text-white/80 hover:text-white hover:bg-white/10 transition-all text-xs tracking-widest uppercase"
          >
            Continue
          </motion.button>
        ) : (
          <div className="text-white/30 text-xs tracking-[0.2em]">0{index + 1} / 0{timeline.length}</div>
        )}

        <button 
          onClick={nextPoint} 
          className={`p-4 rounded-full transition-all ${index === timeline.length - 1 ? 'opacity-0 pointer-events-none' : 'opacity-100 text-white/50 hover:text-white'}`}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
        </button>
      </div>
    </div>
  );
}
