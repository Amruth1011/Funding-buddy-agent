import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const ECOSYSTEMS = ['Microsoft', 'AWS', 'Google Cloud', 'Snowflake', 'Databricks'];

export function Scale() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 500),
      setTimeout(() => setPhase(2), 2500),
      setTimeout(() => setPhase(3), 4500),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div 
      className="absolute inset-0 flex items-center justify-center px-[10vw]"
      initial={{ x: '100%', opacity: 0 }}
      animate={{ x: '0%', opacity: 1 }}
      exit={{ x: '-100%', opacity: 0 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="w-full flex justify-between items-center">
        <div className="w-1/2">
          <motion.h2 
            className="text-[6vw] font-display font-black text-white leading-tight"
            initial={{ opacity: 0, x: -50 }}
            animate={phase >= 1 ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="text-[#38BDF8]">5</span> Ecosystems.
          </motion.h2>
          
          <motion.h2 
            className="text-[6vw] font-display font-black text-white leading-tight"
            initial={{ opacity: 0, x: -50 }}
            animate={phase >= 2 ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="text-[#00A8C8]">15+</span> Programs.
          </motion.h2>

          <motion.h2 
            className="text-[4vw] font-display font-bold text-[#E2E8F0] mt-6"
            initial={{ opacity: 0, y: 20 }}
            animate={phase >= 3 ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            1 AI Agent to unlock them.
          </motion.h2>
        </div>

        <div className="w-1/3 flex flex-col gap-6">
          {ECOSYSTEMS.map((partner, index) => (
            <motion.div 
              key={partner}
              className="py-4 px-6 rounded-xl border border-[#00A8C8]/30 bg-[#0B1D3E]/80 backdrop-blur-sm"
              initial={{ opacity: 0, x: 50 }}
              animate={phase >= 1 ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ duration: 0.5, delay: phase >= 1 ? index * 0.15 : 0, ease: 'easeOut' }}
            >
              <h3 className="text-[1.8vw] font-display font-bold text-white text-right">{partner}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}