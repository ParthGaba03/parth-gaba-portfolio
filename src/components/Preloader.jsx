import React from 'react';
import { motion } from 'framer-motion';

const Preloader = () => {
  return (
    <div className="fixed inset-0 z-[100] grid h-screen w-screen place-items-center bg-slate-900">
      <motion.div
        // This variant will make the text "breathe" in and out
        variants={{
          start: { scale: 0.8, opacity: 0 },
          end: { scale: 1, opacity: 1 },
        }}
        initial="start"
        animate="end"
        transition={{
          type: 'spring',
          stiffness: 100,
          damping: 10,
          repeat: Infinity,
          repeatType: 'reverse',
          duration: 1.5,
        }}
        className="text-4xl font-bold text-cyan-400 md:text-6xl"
      >
        PG
      </motion.div>
    </div>
  );
};

export default Preloader;