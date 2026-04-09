'use client';

import React, { useRef, useEffect, useState } from 'react';
import { useScroll, useTransform, motion, useSpring } from 'framer-motion';

const FRAME_COUNT = 40;

export default function CarScroll() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);

  // Scroll logic
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Map scroll to frame index (1 to 80)
  const frameIndex = useTransform(scrollYProgress, [0, 1], [1, FRAME_COUNT], {
    clamp: true
  });
  
  const smoothFrameIndex = useSpring(frameIndex, {
    stiffness: 300,
    damping: 40,
    restDelta: 0.001
  });

  // Text Animations
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.3]);
  
  const v12Opacity = useTransform(scrollYProgress, [0.35, 0.45, 0.6, 0.7], [0, 1, 1, 0]);
  const v12X = useTransform(scrollYProgress, [0.35, 0.45], [-50, 0]);
  
  const impactOpacity = useTransform(scrollYProgress, [0.85, 0.95], [0, 1]);
  const impactScale = useTransform(scrollYProgress, [0.85, 0.95], [0.8, 1]);

  // Preload frames
  useEffect(() => {
    let loadedCount = 0;
    const loadedImages = [];

    const preload = () => {
      for (let i = 1; i <= FRAME_COUNT; i++) {
        const img = new Image();
        const formattedIndex = i.toString().padStart(3, '0');
        img.src = `/frames/ezgif-frame-${formattedIndex}.jpg`;
        img.onload = () => {
          loadedCount++;
          setLoadProgress((loadedCount / FRAME_COUNT) * 100);
          if (loadedCount === FRAME_COUNT) {
            setImages(loadedImages);
            setIsLoading(false);
          }
        };
        loadedImages[i] = img;
      }
    };

    preload();
  }, []);

  // Drive Canvas
  useEffect(() => {
    if (isLoading || images.length === 0) return;

    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');

    const render = () => {
      const idx = Math.round(smoothFrameIndex.get());
      const image = images[idx];
      
      if (image && context) {
        const { width: cw, height: ch } = canvas;
        const { naturalWidth: iw, naturalHeight: ih } = image;
        
        const ratio = Math.max(cw / iw, ch / ih);
        const nw = iw * ratio;
        const nh = ih * ratio;
        const x = (cw - nw) / 2;
        const y = (ch - nh) / 2;

        context.clearRect(0, 0, cw, ch);
        context.drawImage(image, x, y, nw, nh);
      }
      requestAnimationFrame(render);
    };

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    handleResize();
    const frameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(frameId);
    };
  }, [isLoading, images, smoothFrameIndex]);

  return (
    <div ref={containerRef} className="relative h-[500vh] bg-black">
      {/* Preloader */}
      {isLoading && (
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center"
          >
            <h2 className="brand-text text-sm mb-4">Calibrating Aventador V12</h2>
            <div className="w-48 h-[1px] bg-white/10 overflow-hidden">
              <motion.div 
                className="h-full bg-white"
                style={{ width: `${loadProgress}%` }}
              />
            </div>
          </motion.div>
        </div>
      )}

      {/* Sticky Canvas */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">
        <canvas ref={canvasRef} className="w-full h-full object-cover" />
      </div>

      {/* Overlay Content */}
      <div className="absolute top-0 left-0 w-full z-10 pointer-events-none">
        {/* Hero Section */}
        <section className="h-screen flex items-center justify-center">
          <motion.div style={{ opacity: heroOpacity, scale: heroScale }} className="text-center px-6">
            <h1 className="brand-text text-metallic text-4xl sm:text-6xl md:text-[8vw] leading-none">
              THE <br /> AVENTADOR
            </h1>
          </motion.div>
        </section>

        {/* Specs Section */}
        <section className="h-[200vh] flex flex-col justify-center px-[5%] sm:px-[10%]">
          <motion.div 
            style={{ opacity: v12Opacity, x: v12X }} 
            className="max-w-xl self-start"
          >
            <p className="brand-text text-accent text-[8px] sm:text-xs mb-4 tracking-[0.5em] sm:tracking-[0.8em]">Naturally Aspirated Fury</p>
            <h2 className="brand-text text-3xl sm:text-5xl md:text-[5vw] mb-6">6.5L V12 ENGINE</h2>
            <p className="font-inter text-white/60 text-lg leading-relaxed tracking-wider">
              The heartbeat of a legend. 770 CV of unbridled power. 
              0 to 100 in 2.8 seconds. Engineering at its absolute limit, 
              screaming to 8,500 RPM.
            </p>
          </motion.div>
        </section>

        {/* Final Impact */}
        <section className="h-[200vh] flex items-center justify-center">
          <motion.div style={{ opacity: impactOpacity, scale: impactScale }} className="text-center px-6">
            <h2 className="brand-text text-metallic text-4xl sm:text-6xl md:text-[8vw]">BEYOND GRAVITY</h2>
            <p className="brand-text text-[8px] sm:text-xs text-white/40 mt-8 tracking-[0.8em] sm:tracking-[1.5em]">
              THE APEX OF AUTOMOTIVE SOUL
            </p>
          </motion.div>
        </section>
      </div>
    </div>
  );
}
