"use client";

import { motion } from "framer-motion";

const timelineEvents = [
  {
    time: "6:00 PM",
    title: "Aashirwad Ceremony",
    description: "The main blessing ceremony.",
  },
  {
    time: "8:00 PM",
    title: "Swadisht Bhoj (Dinner)",
    description: "A grand feast to celebrate the union.",
  },
  {
    time: "10:00 PM",
    title: "Family Celebration",
    description: "Music, dance, and joyous moments together.",
  },
];

export default function TimelineSection() {
  return (
    <section className="py-24 px-4 bg-navy text-ivory relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-playfair text-gold mb-4">Event Timeline</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto"></div>
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gold/30 md:-translate-x-1/2"></div>

          <div className="space-y-12 relative">
            {timelineEvents.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`flex flex-col md:flex-row items-start md:items-center ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-gold shadow-[0_0_10px_rgba(212,175,55,0.8)] -translate-x-[7px] md:-translate-x-1/2 mt-6 md:mt-0 z-10"></div>

                <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-12 flex flex-col pt-4 md:pt-0">
                  <div
                    className={`glass-card p-6 rounded-xl border border-gold/20 ${
                      index % 2 === 0 ? "md:text-left" : "md:text-right text-left"
                    }`}
                  >
                    <span className="inline-block px-3 py-1 bg-gold/10 text-gold font-poppins text-sm rounded-full mb-3">
                      {event.time}
                    </span>
                    <h3 className="text-2xl font-playfair text-cream mb-2">{event.title}</h3>
                    <p className="font-cormorant text-lg text-ivory/70">{event.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
