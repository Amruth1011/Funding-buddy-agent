import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const STEPS = [
  "Describe your engagement",
  "Match to partner programs",
  "Check eligibility",
  "Assemble the request",
  "Submit & track"
];

export function Workflow() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 500),
      setTimeout(() => setPhase(2), 2000),
      setTimeout(() => setPhase(3), 3500),
      setTimeout(() => setPhase(4), 5000),
      setTimeout(() => setPhase(5), 6500),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div 
      className="absolute inset-0 flex flex-col justify-center px-[10vw]"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, y: -100 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.p 
        className="text-[#38BDF8] font-mono text-[1.5vw] uppercase tracking-widest mb-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        Automated Workflow
      </motion.p>

      <div className="flex flex-col gap-6">
        {STEPS.map((step, index) => {
          const isActive = phase > index;
          return (
            <motion.div 
              key={step}
              className="flex items-center gap-8"
              initial={{ opacity: 0, x: -30 }}
              animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            >
              <div className="relative">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center font-display font-bold text-2xl transition-colors duration-500 ${isActive ? 'bg-[#00A8C8] text-white' : 'bg-transparent border-2 border-[#00A8C8]/30 text-[#00A8C8]/50'}`}>
                  {index + 1}
                </div>
                {index < STEPS.length - 1 && (
                  <motion.div 
                    className="absolute top-16 left-1/2 w-[2px] -translate-x-1/2 bg-[#00A8C8]/30"
                    initial={{ height: 0 }}
                    animate={isActive ? { height: 24 } : { height: 0 }}
                    transition={{ duration: 0.4 }}
                  />
                )}
              </div>
              <h3 className={`text-[3vw] font-display font-bold transition-colors duration-500 ${isActive ? 'text-white' : 'text-white/30'}`}>
                {step}
              </h3>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}