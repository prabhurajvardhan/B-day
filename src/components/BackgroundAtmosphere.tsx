import React from 'react';
import { motion } from 'framer-motion';

export type AtmosphereVariant = 
  | 'mystery' 
  | 'time' 
  | 'archive' 
  | 'memory' 
  | 'fun' 
  | 'quiet' 
  | 'cards' 
  | 'distance' 
  | 'timeline' 
  | 'birthday' 
  | 'message' 
  | 'finale';

const NoiseOverlay = () => (
  <div 
    className="absolute inset-0 opacity-[0.04] mix-blend-screen pointer-events-none z-0" 
    style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22 opacity=%220.5%22/%3E%3C/svg%3E")' }} 
  />
);

export default function BackgroundAtmosphere({ variant, imageUrl }: { variant: AtmosphereVariant, imageUrl?: string }) {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none -z-10 bg-[#030303]">
      <NoiseOverlay />
      
      {variant === 'mystery' && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ duration: 4 }}
            className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-zinc-800/20 to-transparent blur-3xl"
          />
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-zinc-700/10 rounded-full blur-[100px]"
          />
        </>
      )}

      {variant === 'time' && (
        <>
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
            className="absolute -top-1/2 -right-1/2 w-[200vw] h-[200vw] bg-[conic-gradient(from_0deg,transparent_0deg,rgba(255,255,255,0.03)_90deg,transparent_180deg)] origin-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505]" />
        </>
      )}

      {variant === 'archive' && (
        <>
          <div className="absolute inset-0 bg-[#0a0a0a]" />
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            transition={{ duration: 2 }}
            className="absolute inset-0"
            style={{
              backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.05) 0%, transparent 60%)'
            }}
          />
          <div className="absolute -left-20 top-20 w-64 h-full bg-gradient-to-r from-black/80 to-transparent blur-xl" />
          <div className="absolute -right-20 top-20 w-64 h-full bg-gradient-to-l from-black/80 to-transparent blur-xl" />
        </>
      )}

      {variant === 'memory' && imageUrl && (
        <>
          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 0.3, scale: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <img src={imageUrl} alt="" className="w-full h-full object-cover blur-3xl" />
          </motion.div>
          <div className="absolute inset-0 bg-black/60" />
        </>
      )}

      {variant === 'fun' && (
        <>
          <div className="absolute inset-0 bg-[#0a0c10]" />
          <motion.div
            animate={{ opacity: [0.1, 0.2, 0.1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 left-0 w-full h-full"
            style={{
              backgroundImage: 'radial-gradient(circle at 20% 30%, rgba(59,130,246,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(139,92,246,0.08) 0%, transparent 50%)'
            }}
          />
        </>
      )}

      {variant === 'quiet' && (
        <div className="absolute inset-0 bg-[#010101]" />
      )}

      {variant === 'cards' && (
        <>
          <div className="absolute inset-0 bg-[#050508]" />
          <motion.div
            animate={{ x: [0, 20, 0], y: [0, -20, 0] }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[20%] right-[20%] w-[40vw] h-[40vw] bg-zinc-500/5 rounded-full blur-[120px]"
          />
        </>
      )}

      {variant === 'distance' && (
        <>
          <div className="absolute inset-0 bg-[#030508]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.02)_0%,transparent_70%)]" />
        </>
      )}

      {variant === 'timeline' && (
        <>
          <div className="absolute inset-0 bg-[#050403]" />
          <div className="absolute inset-y-0 left-1/2 w-px bg-gradient-to-b from-transparent via-white/5 to-transparent" />
        </>
      )}

      {variant === 'birthday' && (
        <>
          <div className="absolute inset-0 bg-[#020202]" />
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 3, delay: 1 }}
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80vw] h-[40vh] bg-[radial-gradient(ellipse_at_bottom,rgba(251,191,36,0.1)_0%,transparent_70%)]"
          />
        </>
      )}

      {variant === 'message' && (
        <>
          <div className="absolute inset-0 bg-[#050302]" />
          <motion.div
            animate={{ opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.05)_0%,transparent_60%)]"
          />
        </>
      )}

      {variant === 'finale' && (
        <>
          <div className="absolute inset-0 bg-[#030303]" />
          <motion.div 
            animate={{ scale: [1, 1.05, 1], opacity: [0.1, 0.2, 0.1] }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_0%,transparent_80%)]"
          />
        </>
      )}
    </div>
  );
}
