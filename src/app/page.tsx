'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Navbar from '@/components/Navbar';
import SpiralBackground from '@/components/SpiralBackground';
import PerfumeModel from '@/components/PerfumeModel';
import PerfumeCard from '@/components/PerfumeCard';
import OlfactoryPyramid from '@/components/OlfactoryPyramid';

const brands = [
  { name: 'Dior', logo: 'D' },
  { name: 'Chanel', logo: 'C' },
  { name: 'YSL', logo: 'Y' },
  { name: 'Tom Ford', logo: 'T' },
  { name: 'Gucci', logo: 'G' },
  { name: 'Versace', logo: 'V' },
  { name: 'Prada', logo: 'P' },
  { name: 'Lancome', logo: 'L' },
];

const featuredFragrances = [
  {
    name: 'Rose Absolue',
    brand: 'Maison Dior',
    price: '285',
    color: '#c47a7a',
    topNotes: ['Bergamot', 'Pink Pepper', 'Lemon'],
    heartNotes: ['Centifolia Rose', 'Peony', 'Jasmine'],
    baseNotes: ['White Musk', 'Sandalwood', 'Amber'],
  },
  {
    name: 'Noir Extreme',
    brand: 'Tom Ford',
    price: '320',
    color: '#4a3728',
    topNotes: ['Cardamom', 'Nutmeg', 'Saffron'],
    heartNotes: [' Bulgarian Rose', 'Orris', 'Jasmine'],
    baseNotes: ['Amber', 'Vanilla', 'Sandalwood'],
  },
  {
    name: 'Coco Mademoiselle',
    brand: 'Chanel',
    price: '195',
    color: '#8b7355',
    topNotes: ['Orange', 'Bergamot', 'Grapefruit'],
    heartNotes: ['Rose', 'Jasmine', 'Ylang-Ylang'],
    baseNotes: ['Vetiver', 'White Musk', 'Cedarwood'],
  },
  {
    name: 'La Vie Est Belle',
    brand: 'Lancome',
    price: '155',
    color: '#9b7bb8',
    topNotes: ['Pear', 'Bergamot', 'Red Berries'],
    heartNotes: ['Iris', 'Jasmine', 'Orange Blossom'],
    baseNotes: ['Praline', 'Sandalwood', 'Musk'],
  },
];

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const bottleRotate = useTransform(scrollYProgress, [0, 0.5], [0, 30]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden">
      <Navbar />
      <SpiralBackground />

      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Spotlight effects */}
        <motion.div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px]"
          style={{
            background: 'radial-gradient(ellipse, rgba(212,175,55,0.15) 0%, transparent 60%)',
            filter: 'blur(60px)',
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />

        <motion.div
          className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-[400px] h-[400px]"
          style={{
            background: 'radial-gradient(ellipse, rgba(230,57,70,0.1) 0%, transparent 60%)',
            filter: 'blur(40px)',
          }}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 5, repeat: Infinity }}
        />

        <motion.div
          className="relative z-10 flex flex-col items-center justify-center w-full max-w-7xl mx-auto px-4"
          style={{ opacity: heroOpacity, scale: heroScale }}
        >
          {/* Title */}
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <motion.span
              className="inline-block font-cormorant text-[#d4af37] text-lg tracking-[8px] uppercase mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Discover Luxury
            </motion.span>
            <motion.h1
              className="font-playfair text-6xl md:text-8xl font-bold mb-6 gold-gradient"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              THE ART OF FRAGRANCE
            </motion.h1>
            <motion.p
              className="font-cormorant text-xl md:text-2xl text-[#888] max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              Where timeless elegance meets olfactory excellence.
              <br />
              A journey through the world's most exquisite scents.
            </motion.p>
          </motion.div>

          {/* 3D Perfume Bottle */}
          <motion.div
            style={{ rotateY: bottleRotate }}
            className="relative"
          >
            <PerfumeModel />
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
          >
            <span className="text-[#555] text-xs tracking-[4px] uppercase">Scroll to explore</span>
            <motion.div
              className="w-[1px] h-[40px] bg-gradient-to-b from-[#d4af37] to-transparent"
              animate={{ height: [40, 60, 40], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Brand Section */}
      <section id="brands" className="relative py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-cormorant text-[#d4af37] text-sm tracking-[6px] uppercase">
              Prestigious Maisons
            </span>
            <h2 className="font-playfair text-5xl md:text-6xl mt-4 text-white">
              MAISON DE PARFUM
            </h2>
            <p className="font-cormorant text-[#888] mt-4 max-w-xl mx-auto">
              Explore our curated collection from the world's most prestigious perfume houses
            </p>
          </motion.div>

          {/* Brand Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {brands.map((brand, index) => (
              <motion.div
                key={brand.name}
                className="group relative glass rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{
                  scale: 1.05,
                  boxShadow: '0 0 40px rgba(212, 175, 55, 0.3)',
                  borderColor: 'rgba(212, 175, 55, 0.5)',
                }}
              >
                {/* Brand Logo Circle */}
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center mb-4 relative"
                  style={{
                    background: 'linear-gradient(135deg, rgba(212,175,55,0.2) 0%, rgba(212,175,55,0.05) 100%)',
                    border: '2px solid rgba(212,175,55,0.3)',
                  }}
                >
                  <span className="font-playfair text-3xl text-[#d4af37]">{brand.logo}</span>

                  {/* Hover glow ring */}
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-[#d4af37]"
                    initial={{ scale: 1, opacity: 0 }}
                    whileHover={{ scale: 1.3, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ boxShadow: '0 0 20px rgba(212,175,55,0.5)' }}
                  />
                </div>

                {/* Brand Name */}
                <span className="font-cormorant text-lg text-white tracking-wider">
                  {brand.name}
                </span>

                {/* Gold corner accent */}
                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#d4af37]/30 rounded-tr-xl opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Fragrances Section */}
      <section id="collections" className="relative py-32 px-4">
        {/* Background accent */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0d0d0d] to-transparent" />

        <div className="max-w-7xl mx-auto relative">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-cormorant text-[#d4af37] text-sm tracking-[6px] uppercase">
              Signature Collection
            </span>
            <h2 className="font-playfair text-5xl md:text-6xl mt-4 text-white">
              SIGNATURE SCENTS
            </h2>
            <p className="font-cormorant text-[#888] mt-4 max-w-xl mx-auto">
              Each fragrance tells a unique story, crafted with the finest ingredients from around the world
            </p>
          </motion.div>

          {/* Perfume Cards */}
          <div className="flex flex-wrap justify-center gap-8">
            {featuredFragrances.map((fragrance, index) => (
              <PerfumeCard
                key={fragrance.name}
                name={fragrance.name}
                brand={fragrance.brand}
                price={fragrance.price}
                topNotes={fragrance.topNotes}
                heartNotes={fragrance.heartNotes}
                baseNotes={fragrance.baseNotes}
                color={fragrance.color}
                image={index === 0 ? '/images/parfum.jpeg' : undefined}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Olfactory Pyramid Section */}
      <section id="notes" className="relative py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-cormorant text-[#d4af37] text-sm tracking-[6px] uppercase">
              Fragrance Architecture
            </span>
            <h2 className="font-playfair text-5xl md:text-6xl mt-4 text-white">
              THE OLFACTORY PYRAMID
            </h2>
            <p className="font-cormorant text-[#888] mt-4 max-w-xl mx-auto">
              Discover how each fragrance note unfolds, creating a symphony of scent that evolves over time
            </p>
          </motion.div>

          <OlfactoryPyramid />
        </div>
      </section>

      {/* Story Section */}
      <section id="story" className="relative py-32 px-4 overflow-hidden">
        {/* Gold pattern background */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 10px,
              rgba(212,175,55,0.3) 10px,
              rgba(212,175,55,0.3) 11px
            )`,
          }}
        />

        <div className="max-w-7xl mx-auto relative">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="font-cormorant text-[#d4af37] text-sm tracking-[6px] uppercase">
                Our Heritage
              </span>
              <h2 className="font-playfair text-5xl md:text-6xl mt-4 text-white mb-8">
                A LEGACY OF EXCELLENCE
              </h2>
              <div className="space-y-6">
                <p className="font-cormorant text-lg text-[#888] leading-relaxed">
                  Since 1895, Parfum Essence has been the custodians of fine fragrance,
                  curating the world's most exquisite scents from the legendary maisons
                  of Paris, Grasse, and beyond.
                </p>
                <p className="font-cormorant text-lg text-[#888] leading-relaxed">
                  Each perfume in our collection represents the pinnacle of olfactory art,
                  crafted by master perfumers using only the finest natural ingredients
                  sourced from across the globe.
                </p>
                <p className="font-cormorant text-lg text-[#888] leading-relaxed">
                  Our commitment to excellence has made us the trusted destination for
                  discerning collectors and connoisseurs who appreciate the art of
                  fine perfumery.
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 mt-12">
                <div className="text-center">
                  <span className="font-playfair text-4xl text-[#d4af37]">128</span>
                  <p className="font-cormorant text-[#888] mt-2">Years of Excellence</p>
                </div>
                <div className="text-center">
                  <span className="font-playfair text-4xl text-[#d4af37]">500+</span>
                  <p className="font-cormorant text-[#888] mt-2">Exclusive Fragrances</p>
                </div>
                <div className="text-center">
                  <span className="font-playfair text-4xl text-[#d4af37]">50+</span>
                  <p className="font-cormorant text-[#888] mt-2">Prestigious Brands</p>
                </div>
              </div>
            </motion.div>

            {/* Decorative element */}
            <motion.div
              className="relative flex items-center justify-center"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {/* Decorative circles */}
              <div className="absolute w-[400px] h-[400px] rounded-full border border-[#d4af37]/20" />
              <div className="absolute w-[350px] h-[350px] rounded-full border border-[#d4af37]/30" />
              <div className="absolute w-[300px] h-[300px] rounded-full border border-[#d4af37]/40" />

              {/* Center emblem */}
              <motion.div
                className="relative w-[200px] h-[200px] rounded-full glass flex items-center justify-center"
                style={{
                  background: 'radial-gradient(circle, rgba(212,175,55,0.15) 0%, rgba(212,175,55,0.05) 100%)',
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              >
                <div className="text-center">
                  <span className="font-playfair text-5xl gold-gradient">PE</span>
                  <p className="font-cormorant text-[#d4af37] text-xs tracking-[4px] mt-2">EST. 1895</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact / Newsletter Section */}
      <section id="contact" className="relative py-32 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-cormorant text-[#d4af37] text-sm tracking-[6px] uppercase">
              Stay Connected
            </span>
            <h2 className="font-playfair text-5xl md:text-6xl mt-4 text-white mb-6">
              JOIN OUR WORLD
            </h2>
            <p className="font-cormorant text-lg text-[#888] mb-12">
              Subscribe to receive exclusive previews, limited editions, and invitations to private fragrance events.
            </p>

            {/* Newsletter form */}
            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 bg-[#1a1a1a] border border-[#333] rounded-lg text-white placeholder-[#555] focus:outline-none focus:border-[#d4af37] transition-colors"
              />
              <motion.button
                type="submit"
                className="px-8 py-4 bg-[#d4af37] text-[#0a0a0a] font-cormorant text-lg tracking-wider rounded-lg hover:bg-[#e8c969] transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Subscribe
              </motion.button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-16 px-4 border-t border-[#1a1a1a]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div>
              <span className="font-playfair text-xl gold-gradient tracking-wider">PARFUM ESSENCE</span>
              <p className="font-cormorant text-[#888] mt-4 text-sm">
                The world's premier destination for luxury fragrances since 1895.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-playfair text-white mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {['Collections', 'New Arrivals', 'Best Sellers', 'Gift Sets'].map((link) => (
                  <li key={link}>
                    <a href="#" className="font-cormorant text-[#888] hover:text-[#d4af37] transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Customer Care */}
            <div>
              <h4 className="font-playfair text-white mb-4">Customer Care</h4>
              <ul className="space-y-2">
                {['Contact Us', 'Shipping Info', 'Returns', 'FAQ'].map((link) => (
                  <li key={link}>
                    <a href="#" className="font-cormorant text-[#888] hover:text-[#d4af37] transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social */}
            <div>
              <h4 className="font-playfair text-white mb-4">Follow Us</h4>
              <div className="flex gap-4">
                {['IG', 'FB', 'TW', 'PT'].map((social) => (
                  <motion.a
                    key={social}
                    href="#"
                    className="w-10 h-10 rounded-full glass flex items-center justify-center text-[#d4af37] text-xs font-cormorant hover:bg-[#d4af37] hover:text-[#0a0a0a] transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {social}
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="pt-8 border-t border-[#1a1a1a] flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-cormorant text-[#555] text-sm">
              2026 Parfum Essence. All rights reserved.
            </p>
            <div className="flex gap-6">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((link) => (
                <a key={link} href="#" className="font-cormorant text-[#555] text-sm hover:text-[#d4af37] transition-colors">
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
