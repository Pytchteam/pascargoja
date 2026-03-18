import React from 'react';
import { motion } from 'motion/react';
import { Ship } from 'lucide-react';

export const PageLoader: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[100] bg-secondary flex flex-col items-center justify-center"
    >
      <div className="relative">
        {/* Pulsing Background */}
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.3, 0.1]
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute inset-0 bg-primary rounded-full blur-3xl"
        />
        
        {/* Logo Icon */}
        <motion.div
          animate={{ 
            y: [0, -10, 0],
            rotate: [0, 5, -5, 0]
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="relative z-10 w-24 h-24 bg-primary rounded-3xl flex items-center justify-center shadow-2xl shadow-primary/20"
        >
          <Ship className="text-white w-12 h-12" />
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-12 text-center"
      >
        <h2 className="text-2xl font-display font-bold text-white tracking-tight">
          PAS<span className="text-primary">CARGO</span>
        </h2>
        <div className="mt-4 flex items-center gap-2">
          <div className="h-1 w-12 bg-white/10 rounded-full overflow-hidden">
            <motion.div 
              animate={{ x: [-48, 48] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              className="h-full w-full bg-primary"
            />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
            Jamaica's Shipping Expert
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
};
