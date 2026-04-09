'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import InquireModal from './InquireModal';

export default function Navbar() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "circOut" }}
        className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] w-[95%] sm:w-[90%] max-w-4xl"
      >
        <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-full px-6 sm:px-8 py-3 sm:py-4 flex items-center justify-between shadow-2xl">
          {/* Logo */}
          <a href="/" className="brand-text text-xs sm:text-sm tracking-[0.4em] text-white">
            VELOCITY
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-10">
            {['MODELS', 'EXPERIENCE', 'SPECS', 'BOUTIQUE'].map((item) => (
              <a 
                key={item} 
                href={`/${item.toLowerCase()}`}
                className="brand-text text-[10px] text-white/60 hover:text-white transition-colors tracking-widest"
              >
                {item}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            {/* CTA */}
            <button 
              onClick={() => setIsModalOpen(true)}
              className="brand-text text-[9px] sm:text-[10px] bg-white text-black px-4 sm:px-6 py-2 rounded-full hover:bg-white/80 transition-all tracking-widest"
            >
              INQUIRE
            </button>

            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden w-8 h-8 flex flex-col items-center justify-center gap-1 p-1"
            >
              <motion.div 
                animate={{ rotate: isMobileMenuOpen ? 45 : 0, y: isMobileMenuOpen ? 5 : 0 }}
                className="w-full h-[1px] bg-white" 
              />
              <motion.div 
                animate={{ opacity: isMobileMenuOpen ? 0 : 1 }}
                className="w-full h-[1px] bg-white" 
              />
              <motion.div 
                animate={{ rotate: isMobileMenuOpen ? -45 : 0, y: isMobileMenuOpen ? -5 : 0 }}
                className="w-full h-[1px] bg-white" 
              />
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mt-4 bg-black/80 backdrop-blur-2xl border border-white/10 rounded-[30px] overflow-hidden lg:hidden"
            >
              <div className="flex flex-col p-8 gap-6">
                {['MODELS', 'EXPERIENCE', 'SPECS', 'BOUTIQUE'].map((item) => (
                  <a 
                    key={item} 
                    href={`/${item.toLowerCase()}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="brand-text text-xs text-white/60 hover:text-white transition-colors tracking-[0.5em] text-center"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      <InquireModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
