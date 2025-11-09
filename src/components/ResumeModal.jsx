import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiDownload } from 'react-icons/fi';

const ResumeModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  // --- UPDATED RESUME FILE PATHS ---
  // Ensure these files are placed in your /public folder!
  const resumePaths = {
    data: '/ParthGaba_Data.pdf', // Assumes file name is ParthGaba_Data.pdf
    web: '/ParthGaba_FullStack.pdf', // Assumes file name is ParthGaba_FullStack.pdf
  };
  // ----------------------------------

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 100 } },
    exit: { opacity: 0, scale: 0.8 },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-slate-900/80 backdrop-blur-sm">
          <motion.div
            className="w-full max-w-md p-6 bg-slate-800 rounded-xl shadow-2xl border border-slate-700/50"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-cyan-400">
                Select Resume to Download
              </h3>
              <button onClick={onClose} className="text-slate-400 hover:text-cyan-400">
                <FiX size={24} />
              </button>
            </div>

            <p className="text-slate-300 mb-6">
              Choose the version that best matches your opportunity.
            </p>

            <div className="space-y-4">
              {/* Data Analysis / AI/ML Resume */}
              <a
                href={resumePaths.data}
                download
                onClick={onClose}
                className="flex justify-between items-center w-full px-5 py-3 text-lg font-semibold rounded-lg bg-cyan-600/20 text-cyan-300 border border-cyan-500/50 transition-all duration-300 hover:bg-cyan-600 hover:text-slate-900"
              >
                <span>Data Analysis / AI/ML Focus</span>
                <FiDownload size={20} />
              </a>

              {/* Web Development / FullStack Resume */}
              <a
                href={resumePaths.web}
                download
                onClick={onClose}
                className="flex justify-between items-center w-full px-5 py-3 text-lg font-semibold rounded-lg bg-blue-600/20 text-blue-300 border border-blue-500/50 transition-all duration-300 hover:bg-blue-600 hover:text-slate-900"
              >
                <span>Full Stack / Web Development Focus</span>
                <FiDownload size={20} />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ResumeModal;