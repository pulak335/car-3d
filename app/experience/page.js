'use client';

import React from 'react';
import { motion } from 'framer-motion';

const experiences = [
  {
    title: "ACCADEMIA",
    desc: "Push your limits on the world's most iconic circuits under the guidance of professional Lamborghini pilots.",
    vibe: "Intense. Raw. Pure."
  },
  {
    title: "ESPERIENZA",
    desc: "Immerse yourself in the lifestyle. Curated tours and exclusive access to the heart of Sant'Agata Bolognese.",
    vibe: "Elegant. Exclusive. Italian."
  },
  {
    title: "CORSA",
    desc: "The ultimate track weapon experience. Master the aerodynamics and active suspension of the V12 legend.",
    vibe: "Technical. Driven. Beyond."
  }
];

export default function ExperiencePage() {
  return (
    <main className="min-h-screen bg-black pt-32 px-[5%] pb-20">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center mb-16 md:mb-32"
        >
          <h1 className="brand-text text-5xl sm:text-7xl md:text-[10vw] leading-none mb-8">EXPERIENCE</h1>
          <p className="brand-text text-[8px] sm:text-sm text-accent tracking-[0.8em] sm:tracking-[1.5em] opacity-60">UNLEASH THE SOUL</p>
        </motion.div>

        <div className="space-y-40">
          {experiences.map((exp, idx) => (
            <motion.div 
              key={exp.title}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -100 : 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "circOut" }}
              className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-20`}
            >
              <div className="flex-1 space-y-8">
                <span className="brand-text text-[10px] bg-white/10 px-4 py-2 rounded-full text-white/60">
                  {exp.vibe}
                </span>
                <h2 className="brand-text text-5xl md:text-7xl">{exp.title}</h2>
                <p className="font-inter text-white/60 text-lg max-w-lg leading-relaxed">
                  {exp.desc}
                </p>
                <button className="brand-text text-[10px] tracking-[0.5em] border-b border-white/30 pb-2 hover:border-white transition-all pt-4">
                  BOOK SESSION
                </button>
              </div>
              
              <div className="flex-1 w-full aspect-video bg-white/5 rounded-[40px] border border-white/10 relative overflow-hidden">
                {/* Visual placeholder for high-end photography */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-50" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full border border-white/20 flex items-center justify-center backdrop-blur-md">
                    <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[15px] border-l-white border-b-[10px] border-b-transparent ml-1" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
