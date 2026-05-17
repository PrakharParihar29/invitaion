"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-navy pt-20 pb-12 px-4">
      {/* Background Floral Overlay Placeholder */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-floral-blue via-navy to-navy pointer-events-none"></div>

      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-gold text-sm md:text-base uppercase tracking-[0.3em] font-poppins"
        >
          Together with their families
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.8 }}
          className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8"
        >
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-playfair text-ivory drop-shadow-lg">
            Pranjal
          </h1>
          <span className="text-4xl md:text-6xl font-cormorant text-gold italic">
            &
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-playfair text-ivory drop-shadow-lg">
            Praveen
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="flex items-center justify-center w-full max-w-xs mx-auto"
        >
          <div className="h-px bg-gradient-to-r from-transparent via-gold to-transparent flex-1"></div>
          <div className="px-4 text-gold">❖</div>
          <div className="h-px bg-gradient-to-l from-transparent via-gold to-transparent flex-1"></div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="text-lg md:text-2xl font-cormorant text-cream italic max-w-2xl leading-relaxed"
        >
          Invite you to celebrate their wedding blessings ceremony
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.1 }}
          className="pt-8 text-xl md:text-3xl font-playfair text-gold tracking-widest uppercase"
        >
          24 June 2026
        </motion.div>
      </div>

      {/* Floating Particles Animation */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-gold/20 blur-[1px]"
            style={{
              width: Math.random() * 8 + 4 + "px",
              height: Math.random() * 8 + 4 + "px",
              left: Math.random() * 100 + "%",
              top: Math.random() * 100 + "%",
            }}
            animate={{
              y: [0, -50, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </section>
  );
}
