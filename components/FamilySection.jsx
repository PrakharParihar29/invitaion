"use client";

import { motion } from "framer-motion";

export default function FamilySection() {
  return (
    <section className="py-24 px-4 bg-ivory text-navy relative overflow-hidden">
      {/* Decorative center line for larger screens */}
      <div className="hidden md:block absolute left-1/2 top-32 bottom-24 w-px bg-gold/30 -translate-x-1/2"></div>
      
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-playfair text-navy mb-4">With Blessings From</h2>
          <div className="w-24 h-1 bg-gold mx-auto opacity-50"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-8 relative z-10">
          {/* Bride's Family */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-center space-y-6"
          >
            <h3 className="text-2xl font-playfair text-gold mb-8 uppercase tracking-widest">
              Bride's Family
            </h3>
            <div className="space-y-4 font-cormorant text-xl text-navy/80">
              <p className="font-semibold text-2xl text-navy">Bhanwarlal & Pushpa Parihar</p>
              <p>Sandeep & Sangeeta Parihar</p>
            </div>
            <div className="pt-6">
              <div className="w-12 h-px bg-floral-blue mx-auto"></div>
            </div>
          </motion.div>

          {/* Groom's Family */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-center space-y-6"
          >
            <h3 className="text-2xl font-playfair text-gold mb-8 uppercase tracking-widest">
              Groom's Family
            </h3>
            <div className="space-y-4 font-cormorant text-xl text-navy/80">
              <p className="font-semibold text-2xl text-navy">Late Surajmalji & Laxmibai Solanki</p>
              <p>Vishnuji & Shobhaji Solanki</p>
            </div>
            <div className="pt-6">
              <div className="w-12 h-px bg-floral-blue mx-auto"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
