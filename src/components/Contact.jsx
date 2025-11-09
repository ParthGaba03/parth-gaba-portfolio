import React from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiLinkedin, FiGithub } from 'react-icons/fi';

// --- Social Links ---
const socialLinks = [
  { 
    name: 'LinkedIn', 
    icon: FiLinkedin, 
    url: 'https://www.linkedin.com/in/impgaba03/',
    color: 'text-blue-400',
    hoverBg: 'hover:bg-blue-400/20 hover:shadow-[0_0_15px_rgba(59,130,246,0.5)]'
  },
  { 
    name: 'GitHub', 
    icon: FiGithub, 
    url: 'https://github.com/ParthGaba03', 
    color: 'text-slate-300',
    hoverBg: 'hover:bg-slate-300/20 hover:shadow-[0_0_15px_rgba(226,232,240,0.4)]'
  },
  { 
    name: 'Email', 
    icon: FiMail, 
    url: 'mailto:impgaba@gmail.com?subject=Let%27s%20Connect&body=Hi%20Parth%2C%20I%20came%20across%20your%20portfolio%20and%20wanted%20to%20connect!',
    color: 'text-red-400',
    hoverBg: 'hover:bg-red-400/20 hover:shadow-[0_0_15px_rgba(248,113,113,0.5)]'
  },
];

// --- Framer Motion Variants ---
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

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 100 } },
};

// --- Main Component ---
const Contact = () => {
  return (
    // Added pb-40 for better scroll detection (navbar highlight fix)
    <section id="contact" className="py-20 md:py-32 pb-40">
      <motion.div 
        className="max-w-3xl mx-auto text-center p-8 bg-slate-800/70 backdrop-blur-sm rounded-3xl shadow-2xl border border-slate-700/50"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.h2 
          className="text-4xl font-bold mb-4 text-cyan-400"
          variants={itemVariants}
        >
          Let’s Connect
        </motion.h2>
        
        <motion.p 
          className="text-xl text-slate-300 mb-10"
          variants={itemVariants}
        >
          I’m currently open to new opportunities and collaborations. Send a message my way!
        </motion.p>
        
        {/* Social Buttons */}
        <motion.div 
          className="flex flex-wrap justify-center gap-6"
          variants={containerVariants}
        >
          {socialLinks.map((link) => (
            <motion.a
              key={link.name}
              href={link.url}
              // ✅ Email opens in same tab, others open in new
              target={link.name === 'Email' ? '_self' : '_blank'}
              rel={link.name === 'Email' ? '' : 'noopener noreferrer'}
              className={`flex items-center gap-3 px-6 py-3 rounded-full text-lg font-medium border border-slate-600 transition-all duration-300 ${link.color} ${link.hoverBg} hover:border-cyan-400`}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <link.icon className="w-6 h-6" />
              {link.name}
            </motion.a>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Contact;
