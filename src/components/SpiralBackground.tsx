'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function SpiralBackground() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#0d0d0d] to-[#1a1a1a]" />

      {/* Spiral layers */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="absolute w-[800px] h-[800px] rounded-full"
          style={{
            background: `conic-gradient(from 0deg, transparent 0deg, rgba(212, 175, 55, 0.03) 30deg, transparent 60deg)`,
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute w-[700px] h-[700px] rounded-full"
          style={{
            background: `conic-gradient(from 180deg, transparent 0deg, rgba(212, 175, 55, 0.04) 45deg, transparent 90deg)`,
          }}
          animate={{ rotate: -360 }}
          transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full"
          style={{
            background: `conic-gradient(from 90deg, transparent 0deg, rgba(212, 175, 55, 0.03) 60deg, transparent 120deg)`,
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full"
          style={{
            background: `conic-gradient(from 270deg, transparent 0deg, rgba(230, 57, 70, 0.02) 40deg, transparent 80deg)`,
          }}
          animate={{ rotate: -360 }}
          transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute w-[400px] h-[400px] rounded-full"
          style={{
            background: `conic-gradient(from 45deg, transparent 0deg, rgba(212, 175, 55, 0.05) 50deg, transparent 100deg)`,
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-[2px] h-[2px] rounded-full bg-[#d4af37]"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 15, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Radial glow overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-[#0a0a0a]" />
    </div>
  );
}
