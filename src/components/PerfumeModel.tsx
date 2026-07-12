'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function PerfumeModel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const rotate = useTransform(scrollYProgress, [0, 0.5], [0, 20]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);

  return (
    <motion.div
      ref={containerRef}
      className="relative h-[500px] flex items-center justify-center"
      style={{ y }}
    >
      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background: 'radial-gradient(circle at center, rgba(212,175,55,0.3) 0%, transparent 60%)',
          filter: 'blur(60px)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      {/* Rotating perfume bottle */}
      <motion.div
        className="relative z-10"
        style={{ perspective: 1000 }}
        animate={{
          rotateY: [0, 20, 0, -15, 0],
          rotateX: [0, 8, 0, -8, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <motion.img
          src="/images/parfum.jpeg"
          alt="Luxury Perfume Bottle"
          className="w-[350px] h-[450px] object-contain drop-shadow-2xl"
          style={{ rotate, scale }}
        />
      </motion.div>

      {/* Reflection */}
      <motion.div
        className="absolute -bottom-24 opacity-10"
        animate={{
          scaleY: [1, 1.05, 1],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <img
          src="/images/parfum.jpeg"
          alt=""
          className="w-[280px] h-[360px] object-contain flip-vertical"
          style={{ filter: 'blur(12px)' }}
        />
      </motion.div>

      {/* Floating particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full"
          style={{
            background: i % 2 === 0 ? '#d4af37' : '#e63946',
            left: `${15 + i * 7}%`,
            top: `${20 + (i % 4) * 15}%`,
          }}
          animate={{
            y: [0, -40, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 4 + i * 0.3,
            repeat: Infinity,
            delay: i * 0.15,
          }}
        />
      ))}

      {/* Sparkle effects */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          className="absolute w-1 h-1 bg-white rounded-full"
          style={{
            left: `${25 + i * 12}%`,
            top: `${30 + (i % 3) * 20}%`,
          }}
          animate={{
            scale: [0, 1.5, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.4,
          }}
        />
      ))}
    </motion.div>
  );
}
