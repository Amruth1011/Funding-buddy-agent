import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export function Outro() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 1000),
      setTimeout(() => setPhase(2), 4000),
      setTimeout(() => setPhase(3), 6000),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div 
      className="absolute inset-0 flex flex-col items-center justify-center bg-[#0B1D3E]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.5, ease: 'easeInOut' }}
    >
      <motion.div 
        className="absolute inset-0 bg-gradient-to-t from-[#00A8C8]/20 to-transparent"
        initial={{ opacity: 0 }}
        animate={phase >= 2 ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 2 }}
      />

      <motion.h1 
        className="text-[6vw] font-display font-black text-white text-center leading-tight mb-16"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={phase >= 1 && phase < 2 ? { scale: 1, opacity: 1 } : phase >= 2 ? { scale: 1.1, opacity: 0 } : { scale: 0.9, opacity: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      >
        Unlock partner funding <span className="text-gradient">faster</span>.
      </motion.h1>

      <motion.div 
        className="absolute inset-0 flex flex-col items-center justify-center"
        initial={{ opacity: 0, y: 50 }}
        animate={phase >= 2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-[#00A8C8] to-[#38BDF8] flex items-center justify-center mb-8">
          <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <h2 className="text-[5vw] font-display font-black text-white mb-4">Funding Buddy</h2>
        
        <motion.div 
          className="mt-8 pt-8 border-t border-white/20"
          initial={{ opacity: 0 }}
          animate={phase >= 3 ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="text-[1.5vw] font-mono text-[#94A3B8] uppercase tracking-[0.2em]">A CitiusTech AI Agent</p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}