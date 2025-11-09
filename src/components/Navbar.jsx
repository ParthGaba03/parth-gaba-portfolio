import React, { useState } from "react";
import { Link } from "react-scroll";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";

// ACCEPT THE HANDLER PROP
const Navbar = ({ onDownloadClick }) => { 
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { id: "home", title: "Home" },
    { id: "about", title: "About" },
    { id: "skills", title: "Skills" },
    { id: "projects", title: "Projects" },
    { id: "contact", title: "Contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-slate-900/70 backdrop-blur-md shadow-lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <span className="text-2xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent cursor-pointer">
              PG
            </span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-6">
              {navLinks.map((link) => (
                <Link
                  key={link.id}
                  to={link.id}
                  spy={true}
                  hashSpy={true}
                  smooth={true}
                  
                  // --- FINAL OFFSET STRATEGY ---
                  offset={
                    link.id === 'contact' ? -250 : 
                    link.id === 'projects' ? -150 : 
                    -70
                  } 
                  
                  duration={600}
                  activeClass="text-cyan-400 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-cyan-400"
                  className="relative px-3 py-2 text-sm font-medium text-slate-300 cursor-pointer transition-colors hover:text-cyan-400"
                >
                  {link.title}
                </Link>
              ))}
              
              {/* --- NEW: Resume Download Button (Desktop) --- */}
              <button
                onClick={onDownloadClick} // <-- ATTACH HANDLER HERE
                className="px-4 py-1 text-sm font-semibold rounded-full bg-cyan-600 text-slate-900 transition-colors duration-300 hover:bg-cyan-500 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-cyan-400"
              >
                Download CV
              </button>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-slate-400 hover:bg-slate-800 hover:text-cyan-400 focus:ring-2 focus:ring-cyan-400"
            >
              {isOpen ? <HiX size={24} /> : <HiOutlineMenuAlt3 size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="md:hidden"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="space-y-1 px-2 pb-3 pt-2 sm:px-3">
              {navLinks.map((link) => (
                <Link
                  key={link.id}
                  to={link.id}
                  spy={true}
                  hashSpy={true}
                  smooth={true}
                  offset={-70}
                  duration={600}
                  activeClass="text-cyan-400 bg-slate-800"
                  onClick={() => setIsOpen(false)}
                  className="block rounded-md px-3 py-2 text-base font-medium text-slate-300 hover:text-cyan-400 hover:bg-slate-800"
                >
                  {link.title}
                </Link>
              ))}
              
              {/* --- NEW: Resume Download Button (Mobile) --- */}
              <button
                onClick={() => { setIsOpen(false); onDownloadClick(); }} // Close menu AND open modal
                className="block w-full text-center mt-3 px-4 py-2 text-base font-semibold rounded-md bg-cyan-600 text-slate-900 transition-colors duration-300 hover:bg-cyan-500"
              >
                Download CV
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;