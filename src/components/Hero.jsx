import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import TypingText from './TypingText'; // <-- 1. TypingText component imported

// Staggered animation variants for the text block
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2, // Time delay between each child animation
    },
  },
};

// Child animation variant (fade-up)
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } },
};

const Hero = () => {
  return (
    // We give it an id of 'home' for the navbar link
    <section id="home" className="flex min-h-[calc(100vh-4rem)] items-center justify-center text-center py-20">
      <motion.div
        className="flex flex-col items-center gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Name */}
        <motion.h1
          className="text-5xl font-bold md:text-7xl lg:text-8xl"
          variants={itemVariants}
        >
          <span className="text-cyan-400">Parth</span> Gaba
        </motion.h1>

        {/* Subtitle - Now uses the TypingText component */}
        <motion.h2
          // 2. Added fixed height (h-8 md:h-10) to prevent layout shift during typing/deleting
          className="text-xl font-medium text-slate-300 md:text-2xl lg:text-3xl h-8 md:h-10" 
          variants={itemVariants}
        >
          <TypingText /> {/* <-- 3. Substituted static text with the typing component */}
        </motion.h2>

        {/* Tagline */}
        <motion.p
  className="text-lg text-slate-400 md:text-xl max-w-xl"
  variants={itemVariants}
>
  "I build <span className="text-cyan-400 font-semibold">intelligent web systems</span> by fusing data insights, machine learning, and clean code."
</motion.p>

        {/* CTA Button */}
        <motion.div variants={itemVariants}>
  <Link
    to="projects" // Scrolls to the projects section
    spy={true}
    smooth={true}
    offset={-70}
    duration={500}
    // Updated Tailwind Classes for Minimal, Glowing Effect
    className="mt-4 cursor-pointer px-8 py-3 text-lg font-semibold rounded-full bg-slate-800/50 backdrop-blur-sm border border-cyan-400/30 text-cyan-400 transition-all duration-300 hover:border-cyan-400 hover:bg-cyan-400/10 hover:shadow-[0_0_20px_rgba(52,211,255,0.4)]"
  >
      View Projects
  </Link>
</motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;