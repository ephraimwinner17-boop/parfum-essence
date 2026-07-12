'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

interface Note {
  name: string;
  description: string;
  examples: string[];
}

interface NoteTier {
  name: string;
  color: string;
  notes: Note[];
}

export default function OlfactoryPyramid() {
  const [activeNote, setActiveNote] = useState<string | null>(null);

  const tiers: NoteTier[] = [
    {
      name: 'Top Notes',
      color: '#e8c969',
      notes: [
        { name: 'Bergamot', description: 'Fresh, citrusy, slightly bitter', examples: ['Italian Bergamot', 'Pink Pepper'] },
        { name: 'Lemon', description: 'Bright, zesty, refreshing', examples: ['Sicilian Lemon', 'Yuzu'] },
        { name: 'Mint', description: 'Cool, refreshing, invigorating', examples: ['Spearmint', 'Peppermint'] },
      ],
    },
    {
      name: 'Heart Notes',
      color: '#d4af37',
      notes: [
        { name: 'Rose', description: 'Romantic, floral, elegant', examples: ['Damascus Rose', 'Centifolia Rose'] },
        { name: 'Jasmine', description: 'Sensual, exotic, sweet', examples: ['Indian Jasmine', 'Arabian Jasmine'] },
        { name: 'Iris', description: 'Powdery, violet, sophisticated', examples: ['Florentine Iris', 'Orris Root'] },
      ],
    },
    {
      name: 'Base Notes',
      color: '#b8960c',
      notes: [
        { name: 'Oud', description: 'Luxurious, woody, complex', examples: ['Thai Oud', 'Cambodian Oud'] },
        { name: 'Sandalwood', description: 'Creamy, warm, woody', examples: ['Mysore Sandalwood', 'Australian Sandalwood'] },
        { name: 'Musk', description: 'Soft, sensual, lingering', examples: ['White Musk', 'Skin Musk'] },
      ],
    },
  ];

  return (
    <div className="relative w-full py-20">
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(212,175,55,0.1) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      {/* Pyramid structure */}
      <div className="relative flex flex-col items-center gap-8">
        {/* Top Notes - Tier 1 */}
        <motion.div
          className="flex flex-wrap justify-center gap-4"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {tiers[0].notes.map((note, index) => (
            <motion.div
              key={note.name}
              className="relative cursor-pointer"
              onMouseEnter={() => setActiveNote(note.name)}
              onMouseLeave={() => setActiveNote(null)}
              whileHover={{ scale: 1.1 }}
            >
              <motion.div
                className="w-20 h-20 rounded-full flex items-center justify-center border-2"
                style={{
                  background: `radial-gradient(circle, ${tiers[0].color}33 0%, transparent 70%)`,
                  borderColor: activeNote === note.name ? tiers[0].color : `${tiers[0].color}66`,
                  boxShadow: activeNote === note.name ? `0 0 30px ${tiers[0].color}66` : 'none',
                }}
                animate={{
                  scale: activeNote === note.name ? 1.2 : 1,
                }}
              >
                <span className="text-[10px] font-cormorant text-white text-center leading-tight px-1">
                  {note.name}
                </span>
              </motion.div>

              {/* Rising animation */}
              <motion.div
                className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-[2px] h-[40px]"
                style={{
                  background: `linear-gradient(180deg, ${tiers[0].color} 0%, transparent 100%)`,
                }}
                animate={{
                  height: [40, 60, 40],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Connecting line */}
        <motion.div
          className="w-[2px] h-16"
          style={{
            background: 'linear-gradient(180deg, #e8c969 0%, #d4af37 100%)',
          }}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        />

        {/* Heart Notes - Tier 2 */}
        <motion.div
          className="flex flex-wrap justify-center gap-6"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {tiers[1].notes.map((note, index) => (
            <motion.div
              key={note.name}
              className="relative cursor-pointer"
              onMouseEnter={() => setActiveNote(note.name)}
              onMouseLeave={() => setActiveNote(null)}
              whileHover={{ scale: 1.1 }}
            >
              <motion.div
                className="w-24 h-24 rounded-full flex items-center justify-center border-2"
                style={{
                  background: `radial-gradient(circle, ${tiers[1].color}33 0%, transparent 70%)`,
                  borderColor: activeNote === note.name ? tiers[1].color : `${tiers[1].color}66`,
                  boxShadow: activeNote === note.name ? `0 0 30px ${tiers[1].color}66` : 'none',
                }}
                animate={{
                  scale: activeNote === note.name ? 1.15 : 1,
                }}
              >
                <span className="text-xs font-cormorant text-white text-center leading-tight px-1">
                  {note.name}
                </span>
              </motion.div>

              <motion.div
                className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-[2px] h-[30px]"
                style={{
                  background: `linear-gradient(180deg, ${tiers[1].color} 0%, transparent 100%)`,
                }}
                animate={{
                  height: [30, 50, 30],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Connecting line */}
        <motion.div
          className="w-[2px] h-16"
          style={{
            background: 'linear-gradient(180deg, #d4af37 0%, #b8960c 100%)',
          }}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        />

        {/* Base Notes - Tier 3 */}
        <motion.div
          className="flex flex-wrap justify-center gap-6"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {tiers[2].notes.map((note, index) => (
            <motion.div
              key={note.name}
              className="relative cursor-pointer"
              onMouseEnter={() => setActiveNote(note.name)}
              onMouseLeave={() => setActiveNote(null)}
              whileHover={{ scale: 1.1 }}
            >
              <motion.div
                className="w-28 h-28 rounded-full flex items-center justify-center border-2"
                style={{
                  background: `radial-gradient(circle, ${tiers[2].color}33 0%, transparent 70%)`,
                  borderColor: activeNote === note.name ? tiers[2].color : `${tiers[2].color}66`,
                  boxShadow: activeNote === note.name ? `0 0 30px ${tiers[2].color}66` : 'none',
                }}
                animate={{
                  scale: activeNote === note.name ? 1.1 : 1,
                }}
              >
                <span className="text-sm font-cormorant text-white text-center leading-tight px-1">
                  {note.name}
                </span>
              </motion.div>

              {/* Ground effect */}
              <motion.div
                className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[80px] h-[4px] rounded-full"
                style={{
                  background: `radial-gradient(ellipse, ${tiers[2].color}66 0%, transparent 70%)`,
                  filter: 'blur(3px)',
                }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Note details tooltip */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 mt-[250px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: activeNote ? 1 : 0 }}
      >
        {activeNote && (
          <div className="glass rounded-xl p-4 min-w-[200px] text-center">
            {tiers.flatMap(t => t.notes).find(n => n.name === activeNote) && (
              <>
                <h5 className="font-playfair text-[#d4af37] text-sm mb-2">
                  {activeNote}
                </h5>
                <p className="text-[#888] text-xs mb-2">
                  {tiers.flatMap(t => t.notes).find(n => n.name === activeNote)?.description}
                </p>
                <div className="flex flex-wrap justify-center gap-1">
                  {tiers.flatMap(t => t.notes).find(n => n.name === activeNote)?.examples.map(ex => (
                    <span key={ex} className="text-[10px] text-white px-2 py-0.5 rounded-full bg-white/10">
                      {ex}
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
}
