'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FRAME_COUNT = 40;

export default function InquireModal({ isOpen, onClose }) {
  const [currentFrame, setCurrentFrame] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const lastX = useRef(0);

  // 360 Viewer logic
  const handleMouseDown = (e) => {
    setIsDragging(true);
    lastX.current = e.clientX;
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const deltaX = e.clientX - lastX.current;
    if (Math.abs(deltaX) > 10) {
      const direction = deltaX > 0 ? -1 : 1;
      setCurrentFrame((prev) => {
        let next = prev + direction;
        if (next > FRAME_COUNT) next = 1;
        if (next < 1) next = FRAME_COUNT;
        return next;
      });
      lastX.current = e.clientX;
    }
  };

  const handleMouseUp = () => setIsDragging(false);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    } else {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-10">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Content */}
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-6xl bg-zinc-950 border border-white/10 rounded-[40px] overflow-hidden flex flex-col md:flex-row shadow-2xl max-h-[95vh]"
          >
            {/* 3D Viewer Side */}
            <div className="flex-1 bg-black relative flex items-center justify-center min-h-[300px] cursor-grab active:cursor-grabbing select-none"
                 onMouseDown={handleMouseDown}
            >
              <img 
                src={`/frames/ezgif-frame-${currentFrame.toString().padStart(3, '0')}.jpg`}
                alt="3D View"
                className="w-full h-full object-contain pointer-events-none"
              />
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 brand-text text-[8px] tracking-[1em] text-white/40">
                DRAG TO ROTATE 360°
              </div>
              <div className="absolute top-8 left-8 brand-text text-xs">
                 AVENTADOR SVJ <span className="text-accent ml-2">3D CONFIGURATOR</span>
              </div>
            </div>

            {/* Form Side */}
            <div className="flex-[0.8] p-8 md:p-12 bg-zinc-900/50 backdrop-blur-xl border-l border-white/5 overflow-y-auto max-h-[80vh] md:max-h-[unset]">
              <button 
                onClick={onClose}
                className="absolute top-8 right-8 brand-text text-sm text-white/40 hover:text-white"
              >
                CLOSE
              </button>

              <h2 className="brand-text text-4xl mb-8">INQUIRE</h2>
              
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2">
                  <label className="brand-text text-[9px] text-white/40 tracking-widest">FULL NAME</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-white/30 transition-all font-inter" placeholder="Enzo Ferrari" />
                </div>

                <div className="space-y-2">
                  <label className="brand-text text-[9px] text-white/40 tracking-widest">EMAIL ADDRESS</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-white/30 transition-all font-inter" placeholder="enzo@ferrari.it" />
                </div>

                <div className="space-y-2">
                  <label className="brand-text text-[9px] text-white/40 tracking-widest">SELECT MODEL</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-white/30 transition-all font-inter appearance-none">
                    <option>AVENTADOR S</option>
                    <option>AVENTADOR SVJ</option>
                    <option>ULTIMAE</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="brand-text text-[9px] text-white/40 tracking-widest">MESSAGE</label>
                  <textarea rows="4" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-white/30 transition-all font-inter resize-none" placeholder="Special requirements or customization details..." />
                </div>

                <button className="w-full bg-white text-black brand-text text-[10px] py-4 rounded-full tracking-[1em] hover:bg-white/80 transition-all">
                  SEND INQUIRY
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
