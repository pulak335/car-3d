'use client';

import React from 'react';
import { motion } from 'framer-motion';

const models = [
  {
    name: "AVENTADOR S",
    tagline: "The New Icon",
    image: "/models/s.png", // I'll need to generate these or use placeholders for now, but I'll generate them!
    specs: ["740 CV", "350 KM/H", "2.9S 0-100"]
  },
  {
    name: "AVENTADOR SVJ",
    tagline: "Real Emotions Shape The Future",
    image: "/models/svj.png",
    specs: ["770 CV", "350+ KM/H", "2.8S 0-100"]
  },
  {
    name: "ULTIMAE",
    tagline: "The Absolute Masterpiece",
    image: "/models/ultimae.png",
    specs: ["780 CV", "355 KM/H", "2.8S 0-100"]
  }
];

export default function ModelsPage() {
  return (
    <main className="min-h-screen bg-black pt-32 px-[5%]">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-20"
      >
        <h1 className="brand-text text-4xl sm:text-6xl md:text-8xl text-metallic mb-4">THE RANGE</h1>
        <p className="brand-text text-[8px] sm:text-xs text-white/40 tracking-[0.5em] sm:tracking-[1em]">CHOOSE YOUR LEGACY</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {models.map((model, idx) => (
          <motion.div 
            key={model.name}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.2 }}
            className="group relative bg-white/5 border border-white/10 rounded-3xl p-8 overflow-hidden hover:border-white/30 transition-all duration-500"
          >
            <div className="relative z-10">
              <h2 className="brand-text text-3xl mb-2">{model.name}</h2>
              <p className="font-inter text-white/40 text-sm mb-8 italic">{model.tagline}</p>
              
              <div className="flex flex-col gap-4">
                {model.specs.map(spec => (
                  <div key={spec} className="flex items-center gap-4">
                    <div className="w-1 h-1 bg-white rounded-full" />
                    <span className="brand-text text-[10px] tracking-widest">{spec}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Glowing background effect */}
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-white/5 blur-[100px] group-hover:bg-white/10 transition-all" />
            
            <button className="mt-12 w-full py-4 border border-white/20 rounded-full brand-text text-[10px] hover:bg-white hover:text-black transition-all">
              EXPLORE
            </button>
          </motion.div>
        ))}
      </div>
    </main>
  );
}
