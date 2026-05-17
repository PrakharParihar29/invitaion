"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, MapPin } from "lucide-react";

export default function EventDetailsSection() {
  return (
    <section className="py-24 px-4 bg-navy text-ivory relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-playfair text-gold mb-4">Event Details</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="glass-card rounded-2xl p-8 md:p-12 border border-gold/20 text-center max-w-3xl mx-auto relative overflow-hidden"
        >
          {/* Floral Decorative Corners */}
          <div className="absolute top-0 left-0 w-32 h-32 opacity-20 pointer-events-none">
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 0C50 0 100 50 100 100H0V0Z" fill="var(--color-floral-blue)"/>
            </svg>
          </div>
          <div className="absolute bottom-0 right-0 w-32 h-32 opacity-20 pointer-events-none rotate-180">
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 0C50 0 100 50 100 100H0V0Z" fill="var(--color-floral-blue)"/>
            </svg>
          </div>

          <h3 className="text-3xl md:text-4xl font-playfair text-cream mb-6">
            Aashirwad Samaroh Evam Swadisht Bhoj
          </h3>

          <div className="space-y-8 mt-10">
            <div className="flex flex-col items-center space-y-2">
              <div className="p-3 rounded-full bg-gold/10 text-gold mb-2">
                <Calendar size={32} strokeWidth={1.5} />
              </div>
              <p className="text-xl font-cormorant text-ivory">Wednesday, 24 June 2026</p>
            </div>

            <div className="flex flex-col items-center space-y-2">
              <div className="p-3 rounded-full bg-gold/10 text-gold mb-2">
                <Clock size={32} strokeWidth={1.5} />
              </div>
              <p className="text-xl font-cormorant text-ivory">6:00 PM onwards</p>
            </div>

            <div className="flex flex-col items-center space-y-2">
              <div className="p-3 rounded-full bg-gold/10 text-gold mb-2">
                <MapPin size={32} strokeWidth={1.5} />
              </div>
              <p className="text-xl font-cormorant text-ivory max-w-sm">
                Guru Nanak Bhavan, Sindhi Colony, Viriya Khedi Road, Ratlam, Madhya Pradesh
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
