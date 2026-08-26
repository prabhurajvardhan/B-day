import React, { useState, useEffect, useRef } from 'react';
import { content } from '../content';
import { Volume2, VolumeX } from 'lucide-react';

export default function AudioController() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (content.optionalMusic) {
      audioRef.current = new Audio(content.optionalMusic);
      audioRef.current.loop = true;
      audioRef.current.volume = 0.5;
    }
    
    const handleFirstInteraction = () => {
      if (!hasInteracted) {
        setHasInteracted(true);
        if (audioRef.current && content.optionalMusic) {
          audioRef.current.play().then(() => {
            setIsPlaying(true);
          }).catch(err => console.log('Audio autoplay prevented', err));
        }
      }
    };

    window.addEventListener('click', handleFirstInteraction, { once: true });
    window.addEventListener('touchstart', handleFirstInteraction, { once: true });

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
    };
  }, []);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  if (!content.optionalMusic) return null;

  return (
    <button 
      onClick={toggleMute}
      className="fixed top-6 right-6 z-50 p-3 rounded-full bg-black/40 border border-white/10 backdrop-blur-md text-white/50 hover:text-white transition-colors"
      aria-label="Toggle Audio"
    >
      {isPlaying ? <Volume2 size={20} /> : <VolumeX size={20} />}
    </button>
  );
}
