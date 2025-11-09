import React from 'react';
import { motion } from 'framer-motion';
import profileImage from "../assets/parth-gaba-profile.jpeg";

// Note: Icon import removed as we are now using an <img> tag

// Framer Motion Variants for the section container
const containerVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.6, 
      ease: "easeOut",
      staggerChildren: 0.2
    }
  },
};

// Framer Motion Variants for text and image items
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const About = () => {
  return (
    // Section ID for Navbar link
    <section id="about" className="py-20 md:py-32">
      <motion.div 
        className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible" // Animation triggers when section is in view
        viewport={{ once: true, amount: 0.3 }}
      >
        
        {/* About Content */}
        <motion.div 
          className="md:w-3/5"
          variants={itemVariants}
        >
          <h2 className="text-4xl font-bold mb-6 text-cyan-400">
            About Me
          </h2>
          
          {/* UPDATED: Polished Biography */}
          <p className="text-lg text-slate-300 leading-relaxed space-y-4">
            <motion.span variants={itemVariants} className="block">
                Hello! I'm <span className="text-cyan-400 font-semibold">Parth Gaba</span>, a versatile builder at the intersection of data, design, and intelligence. I focus on translating complex insights into streamlined, functional software solutions.
            </motion.span>
            <motion.span variants={itemVariants} className="block">
                My foundation is in <span className="text-cyan-400 font-semibold">Data Analysis</span> and <span className="text-cyan-400 font-semibold">AI/ML</span>, where I leverage Python, Power BI, and predictive modeling to extract actionable intelligence. I then use my <span className="text-cyan-400 font-semibold">Web Development</span> skills to craft elegant front-ends and APIs, making those insights accessible and interactive for end-users.
            </motion.span>
            <motion.span variants={itemVariants} className="block">
                I thrive on full-cycle projects—from cleaning a raw dataset to building the final, deployable web application. I am driven by creating scalable tools that automate decisions and enhance user experience.
            </motion.span>
          </p>
        </motion.div>

        {/* Circular Image Block */}
        <motion.div 
          className="md:w-2/5 flex justify-center"
          variants={itemVariants}
        >
          <div className="relative p-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full group transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/50">
            {/* Inner Ring/Border */}
            <div className="w-64 h-64 bg-slate-900 rounded-full flex items-center justify-center p-2">
              
              {/* IMAGE INTEGRATION: Uses the file path based on the 'public' folder */}

<img
  src={profileImage}
  alt="Parth Gaba Profile"
  className="w-full h-full object-cover rounded-full transition-transform duration-300 group-hover:scale-105"
/>



            </div>
            
            {/* Subtle Glow Effect (only visible on hover) */}
            <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl bg-cyan-500/30"></span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default About;