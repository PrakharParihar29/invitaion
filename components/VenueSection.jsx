"use client";

import { motion } from "framer-motion";
import { Navigation, Map } from "lucide-react";

export default function VenueSection() {
  const mapLink = "https://maps.app.goo.gl/c3eiXf5ohHPHkHDk9";

  return (
    <section className="py-24 px-4 bg-navy-light relative border-y border-gold/10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 items-center">
        
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="flex-1 w-full space-y-8"
        >
          <div className="text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-playfair text-gold mb-4">The Venue</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-gold to-transparent md:mx-0 mx-auto mb-6"></div>
            <p className="text-lg font-cormorant text-cream/80 max-w-md mx-auto md:mx-0">
              Join us at the elegant Guru Nanak Bhavan to celebrate our special day.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href={mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-8 py-3 bg-gold text-navy font-poppins font-medium rounded-full hover:bg-gold-light transition-colors duration-300 shadow-[0_0_15px_rgba(212,175,55,0.4)]"
            >
              <Navigation size={18} />
              Get Directions
            </a>
            <a
              href={mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-8 py-3 bg-transparent border border-gold text-gold font-poppins font-medium rounded-full hover:bg-gold/10 transition-colors duration-300"
            >
              <Map size={18} />
              Open in Maps
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="flex-1 w-full"
        >
          <div className="relative w-full aspect-square md:aspect-video rounded-2xl overflow-hidden border-4 border-gold/20 shadow-2xl group">
            {/* Overlay */}
            <div className="absolute inset-0 bg-navy/20 group-hover:bg-transparent transition-colors duration-500 pointer-events-none z-10"></div>
            
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3664.214876798226!2d75.0441094!3d23.3242544!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3963fd2f8833446f%3A0xc540f2f01f4c718b!2sGuru%20Nanak%20Bhavan!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale-[30%] contrast-[110%] sepia-[20%]"
            ></iframe>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
