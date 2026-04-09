'use client';

import React from 'react';
import { motion } from 'framer-motion';

const techSpecs = [
  { label: "Engine Type", value: "V12, 60°, MPI" },
  { label: "Displacement", value: "6,498 cm³" },
  { label: "Max. Power", value: "770 CV (566 kW) @ 8,500 rpm" },
  { label: "Max. Torque", value: "720 Nm @ 6,750 rpm" },
  { label: "Top Speed", value: "> 350 km/h" },
  { label: "0-100 km/h", value: "2.8 s" },
  { label: "Transmission", value: "7-speed ISR" },
  { label: "Dry Weight", value: "1,525 kg" }
];

export default function SpecsPage() {
  return (
    <main className="min-h-screen bg-black pt-32 px-[5%]">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center mb-16 md:mb-24"
        >
          <p className="brand-text text-accent text-[8px] sm:text-xs mb-4 tracking-[0.5em] sm:tracking-[1em]">TECHNICAL FILES</p>
          <h1 className="brand-text text-4xl sm:text-7xl md:text-9xl text-metallic">DATA SHEET</h1>
        </motion.div>

        <div className="grid grid-cols-1 gap-[1px] bg-white/10 border border-white/10 rounded-3xl overflow-hidden">
          {techSpecs.map((spec, idx) => (
            <motion.div 
              key={spec.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-black/80 backdrop-blur-md p-8 flex flex-col md:flex-row md:items-center justify-between group hover:bg-white/5 transition-colors"
            >
              <span className="brand-text text-sm text-white/40 group-hover:text-white/60 transition-colors uppercase tracking-widest">
                {spec.label}
              </span>
              <span className="brand-text text-xl md:text-2xl mt-2 md:mt-0">
                {spec.value}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-32 p-12 border border-white/10 rounded-[40px] bg-gradient-to-b from-white/5 to-transparent"
        >
          <h3 className="brand-text text-2xl mb-6">TRANSMISSION & DRIVE</h3>
          <p className="font-inter text-white/60 leading-relaxed text-lg">
            The electronically controlled all-wheel drive system (Haldex gen. IV) with rear mechanical self-locking differential ensures every ounce of power is translated into pure velocity. Paired with the 4-wheel steering system (LRS), the Aventador defies physics in every corner.
          </p>
        </motion.div>
      </div>
    </main>
  );
}
