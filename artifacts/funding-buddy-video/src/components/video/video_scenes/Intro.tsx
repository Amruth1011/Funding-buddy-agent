import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export function Intro() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 500),
      setTimeout(() => setPhase(2), 4000),
      setTimeout(() => setPhase(3), 4500),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div 
      className="absolute inset-0 flex flex-col justify-center px-[10vw]"
      initial={{ opacity: 0, clipPath: 'polygon(0 0, 0 0, 0 100%, 0% 100%)' }}
      animate={{ opacity: 1, clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
      exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="overflow-hidden">
        <motion.p 
          className="text-[#38BDF8] font-mono text-[1.5vw] uppercase tracking-widest mb-4"
          initial={{ y: '100%' }}
          animate={phase >= 1 ? { y: '0%' } : { y: '100%' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          HCLS Engagements
        </motion.p>
      </div>

      <div className="relative">
        <motion.h1 
          className="text-white font-display font-black text-[6vw] leading-[1.1] tracking-tight max-w-[70vw]"
          initial={{ opacity: 0, y: 40 }}
          animate={phase >= 1 && phase < 3 ? { opacity: 1, y: 0 } : { opacity: 0, y: -40 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          Securing partner funding is <span className="text-gradient">complex</span>.
        </motion.h1>

        <motion.h1 
          className="absolute top-0 left-0 text-white font-display font-black text-[6vw] leading-[1.1] tracking-tight max-w-[70vw]"
          initial={{ opacity: 0, y: 40 }}
          animate={phase >= 3 ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          But the capital is <span className="text-gradient">waiting</span>.
        </motion.h1>
      </div>
    </motion.div>
  );
}