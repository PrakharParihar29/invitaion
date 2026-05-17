"use client";

import { motion } from "framer-motion";

export default function CoupleSection() {
  return (
    <section className="py-24 px-4 bg-ivory text-navy relative overflow-hidden">
      {/* Top Floral Border Pattern Placeholder */}
      <div className="absolute top-0 left-0 w-full h-16 bg-[url('https://www.transparenttextures.com/patterns/floral-motif.png')] opacity-10"></div>
      
      <div className="max-w-4xl mx-auto text-center space-y-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-4xl md:text-6xl font-playfair text-navy mb-6">
            The Couple
          </h2>
          <div className="flex items-center justify-center gap-4 text-2xl md:text-4xl font-cormorant text-navy-light">
            <span>Pranjal</span>
            <span className="text-red-500 text-xl animate-pulse">❤️</span>
            <span>Praveen</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="flex justify-center"
        >
          <div className="w-24 h-px bg-gold/50 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rotate-45 bg-gold/50"></div>
          </div>
        </motion.div>

        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-xl md:text-3xl font-cormorant italic text-navy/70 leading-relaxed max-w-2xl mx-auto"
        >
          "Two souls, one beautiful journey."
        </motion.blockquote>
      </div>

      {/* Bottom Floral Border Pattern Placeholder */}
      <div className="absolute bottom-0 left-0 w-full h-16 bg-[url('https://www.transparenttextures.com/patterns/floral-motif.png')] opacity-10 rotate-180"></div>
    </section>
  );
}
