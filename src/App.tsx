import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { content } from './content';

// Import all chapters (we will create these next)
import Chapter01Mystery from './components/Chapter01Mystery';
import Chapter02Delay from './components/Chapter02Delay';
import Chapter03FirstSurprise from './components/Chapter03FirstSurprise';
import Chapter04MemoryReveal from './components/Chapter04MemoryReveal';
import Chapter05Fun from './components/Chapter05Fun';
import Chapter06UnexpectedTurn from './components/Chapter06UnexpectedTurn';
import Chapter07ThingsINeverSay from './components/Chapter07ThingsINeverSay';
import Chapter08Distance from './components/Chapter08Distance';
import Chapter09TimeMachine from './components/Chapter09TimeMachine';
import Chapter10BigBuildUp from './components/Chapter10BigBuildUp';
import Chapter11RealMessage from './components/Chapter11RealMessage';
import Chapter12FinalSurprise from './components/Chapter12FinalSurprise';
import FinalScreen from './components/FinalScreen';
import AudioController from './components/AudioController';

export default function App() {
  const [chapter, setChapter] = useState(0);

  const nextChapter = () => setChapter(prev => prev + 1);
  const restart = () => setChapter(0);

  const chapters = [
    <Chapter01Mystery onNext={nextChapter} />,
    <Chapter02Delay onNext={nextChapter} />,
    <Chapter03FirstSurprise onNext={nextChapter} />,
    <Chapter04MemoryReveal onNext={nextChapter} />,
    <Chapter05Fun onNext={nextChapter} />,
    <Chapter06UnexpectedTurn onNext={nextChapter} />,
    <Chapter07ThingsINeverSay onNext={nextChapter} />,
    <Chapter08Distance onNext={nextChapter} />,
    <Chapter09TimeMachine onNext={nextChapter} />,
    <Chapter10BigBuildUp onNext={nextChapter} />,
    <Chapter11RealMessage onNext={nextChapter} />,
    <Chapter12FinalSurprise onNext={nextChapter} />,
    <FinalScreen onRestart={restart} />
  ];

  return (
    <div className="bg-black text-white min-h-[100dvh] w-full overflow-hidden font-sans selection:bg-white/20">
      <AudioController />
      <AnimatePresence mode="wait">
        <motion.div
          key={chapter}
          initial={{ opacity: 0, filter: 'blur(10px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, filter: 'blur(10px)' }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="w-full h-full absolute top-0 left-0"
        >
          {chapters[chapter]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
