'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

interface PerfumeCardProps {
  name: string;
  brand: string;
  price: string;
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
  color: string;
  image?: string;
  index: number;
}

export default function PerfumeCard({
  name,
  brand,
  price,
  topNotes,
  heartNotes,
  baseNotes,
  color,
  image,
  index,
}: PerfumeCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      className="relative h-[450px] w-[300px] perspective-1000"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <motion.div
        className="relative w-full h-full"
        style={{
          transformStyle: 'preserve-3d',
          rotateY: isFlipped ? 180 : 0,
        }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        {/* Front of card */}
        <div
          className="absolute inset-0 glass rounded-2xl p-6 flex flex-col items-center justify-center"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
        >
          {/* Bottle Visual */}
          <div className="relative w-[120px] h-[200px] mb-6">
            {image ? (
              <img src={image} alt={name} className="w-full h-full object-contain" />
            ) : (
              <>
                {/* Cap */}
                <div
                  className="absolute left-1/2 -translate-x-1/2 top-0"
                  style={{
                    width: '40px',
                    height: '50px',
                    background: `linear-gradient(180deg, ${color} 0%, ${color}dd 100%)`,
                    borderRadius: '5px 5px 0 0',
                    boxShadow: '0 -5px 20px rgba(0,0,0,0.3)',
                  }}
                />
                {/* Body */}
                <div
                  className="absolute left-1/2 -translate-x-1/2 top-[40px]"
                  style={{
                    width: '100px',
                    height: '150px',
                    background: `linear-gradient(135deg, rgba(255,255,255,0.2) 0%, ${color}33 50%, rgba(255,255,255,0.1) 100%)`,
                    borderRadius: '15px 15px 20px 20px',
                    boxShadow: `
                      0 15px 40px rgba(0,0,0,0.4),
                      inset 0 2px 15px rgba(255,255,255,0.2),
                      inset -10px 0 30px rgba(0,0,0,0.2)
                    `,
                    border: '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  {/* Liquid */}
                  <div
                    className="absolute bottom-0 left-0 right-0 rounded-[0 0 20px 20px] overflow-hidden"
                    style={{
                      height: '70%',
                      background: `linear-gradient(180deg, ${color}66 0%, ${color}99 100%)`,
                    }}
                  />
                  {/* Reflection */}
                  <div
                    className="absolute top-[15px] left-[10px] w-[15px] h-[100px] rounded-full"
                    style={{
                      background: 'linear-gradient(180deg, rgba(255,255,255,0.3) 0%, transparent 100%)',
                      filter: 'blur(1px)',
                      transform: 'rotate(-10deg)',
                    }}
                  />
                </div>
              </>
            )}
          </div>

          {/* Brand */}
          <span className="text-[#888] font-cormorant text-sm tracking-[3px] uppercase mb-2">
            {brand}
          </span>
          {/* Name */}
          <h3 className="font-playfair text-xl text-white mb-4">{name}</h3>
          {/* Price */}
          <span className="text-[#d4af37] font-cormorant text-lg">€{price}</span>

          {/* Flip hint */}
          <motion.div
            className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[#888] text-xs tracking-wider"
            animate={{ opacity: isFlipped ? 0 : 1 }}
          >
            HOVER TO EXPLORE
          </motion.div>
        </div>

        {/* Back of card */}
        <div
          className="absolute inset-0 glass rounded-2xl p-6 flex flex-col"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          <h4 className="font-playfair text-[#d4af37] text-lg mb-4 text-center">Notes Pyramid</h4>

          {/* Top Notes */}
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-[#e8c969]" />
              <span className="text-[#888] text-xs tracking-[2px] uppercase">Top Notes</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {topNotes.map((note) => (
                <span
                  key={note}
                  className="px-3 py-1 text-xs text-white rounded-full"
                  style={{
                    background: 'rgba(232, 201, 105, 0.2)',
                    border: '1px solid rgba(232, 201, 105, 0.3)',
                  }}
                >
                  {note}
                </span>
              ))}
            </div>
          </div>

          {/* Heart Notes */}
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-[#d4af37]" />
              <span className="text-[#888] text-xs tracking-[2px] uppercase">Heart Notes</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {heartNotes.map((note) => (
                <span
                  key={note}
                  className="px-3 py-1 text-xs text-white rounded-full"
                  style={{
                    background: 'rgba(212, 175, 55, 0.2)',
                    border: '1px solid rgba(212, 175, 55, 0.3)',
                  }}
                >
                  {note}
                </span>
              ))}
            </div>
          </div>

          {/* Base Notes */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-[#b8960c]" />
              <span className="text-[#888] text-xs tracking-[2px] uppercase">Base Notes</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {baseNotes.map((note) => (
                <span
                  key={note}
                  className="px-3 py-1 text-xs text-white rounded-full"
                  style={{
                    background: 'rgba(184, 150, 12, 0.2)',
                    border: '1px solid rgba(184, 150, 12, 0.3)',
                  }}
                >
                  {note}
                </span>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <motion.button
            className="mt-auto w-full py-3 bg-[#d4af37] text-[#0a0a0a] font-cormorant text-lg tracking-wider rounded-lg hover:bg-[#e8c969] transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Discover
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
