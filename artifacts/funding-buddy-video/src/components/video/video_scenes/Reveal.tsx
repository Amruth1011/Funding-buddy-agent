import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export function Reveal() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 400),
      setTimeout(() => setPhase(2), 1500),
      setTimeout(() => setPhase(3), 3000),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div 
      className="absolute inset-0 flex items-center justify-center"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 1.5, opacity: 0, filter: 'blur(20px)' }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="text-center z-10 flex flex-col items-center">
        <motion.div
          className="w-32 h-32 md:w-40 md:h-40 rounded-3xl bg-gradient-to-br from-[#00A8C8] to-[#38BDF8] flex items-center justify-center mb-8 shadow-[0_0_80px_rgba(0,168,200,0.4)]"
          initial={{ scale: 0, rotate: -45 }}
          animate={phase >= 1 ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -45 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        >
          <svg className="w-20 h-20 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </motion.div>

        <motion.h2 
          className="text-[4vw] font-display font-bold text-white mb-2"
          initial={{ opacity: 0, y: 20 }}
          animate={phase >= 2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          Meet your new agent.
        </motion.h2>

        <motion.h1 
          className="text-[8vw] font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-[#E2E8F0] leading-none"
          initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
          animate={phase >= 3 ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 30, filter: 'blur(10px)' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          Funding Buddy
        </motion.h1>
      </div>
    </motion.div>
  );
}