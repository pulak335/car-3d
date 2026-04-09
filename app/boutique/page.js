'use client';

import React from 'react';
import { motion } from 'framer-motion';

const items = [
  { name: "V12 CHRONOGRAPH", price: "$4,200", category: "TIMEPIECES" },
  { name: "CARBON FIBER CASE", price: "$850", category: "ACCESSORIES" },
  { name: "SANT'AGATA HOODIE", price: "$290", category: "APPAREL" },
  { name: "ULTIMAE 1:18 MODEL", price: "$650", category: "COLLECTIBLES" }
];

export default function BoutiquePage() {
  return (
    <main className="min-h-screen bg-black pt-32 px-[5%] pb-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 md:mb-24 gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-center md:text-left"
          >
            <p className="brand-text text-accent text-[8px] sm:text-xs mb-4 tracking-[0.5em] sm:tracking-[1em]">ACCESSORIES & STYLE</p>
            <h1 className="brand-text text-5xl sm:text-7xl md:text-8xl">BOUTIQUE</h1>
          </motion.div>
          
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {['ALL', 'WATCHES', 'APPAREL', 'MODELS'].map(cat => (
              <button key={cat} className="brand-text text-[8px] sm:text-[9px] border border-white/20 px-4 sm:px-6 py-2 rounded-full hover:bg-white hover:text-black transition-all tracking-[0.2em] sm:tracking-[0.3em]">
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, idx) => (
            <motion.div 
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.15 }}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/5] bg-white/5 border border-white/10 rounded-3xl mb-6 relative overflow-hidden">
                {/* Visual placeholder */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[80%] opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
                  <button className="w-full bg-white text-black brand-text text-[9px] py-3 rounded-xl tracking-widest">
                    ADD TO CART
                  </button>
                </div>
              </div>
              
              <p className="brand-text text-[9px] text-white/40 mb-2 tracking-widest">{item.category}</p>
              <h3 className="brand-text text-sm mb-2">{item.name}</h3>
              <p className="brand-text text-xs text-accent">{item.price}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
