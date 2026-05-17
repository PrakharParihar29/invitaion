"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date("2026-06-24T18:00:00").getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      } else {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const timeBlocks = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Mins", value: timeLeft.minutes },
    { label: "Secs", value: timeLeft.seconds },
  ];

  return (
    <section className="py-16 px-4 bg-navy-light relative border-y border-gold/10">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="glass-card glow-gold rounded-2xl p-8 md:p-12 relative overflow-hidden"
        >
          {/* Decorative corners */}
          <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-gold/40"></div>
          <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-gold/40"></div>
          <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-gold/40"></div>
          <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-gold/40"></div>

          <h3 className="text-center font-cormorant text-2xl md:text-4xl text-cream italic mb-10">
            Awaiting the Big Day
          </h3>

          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            {timeBlocks.map((block, index) => (
              <div
                key={block.label}
                className="flex flex-col items-center justify-center w-20 h-24 md:w-28 md:h-32 bg-navy/50 rounded-lg border border-gold/20 shadow-inner"
              >
                <span className="text-3xl md:text-5xl font-playfair text-gold mb-1">
                  {block.value.toString().padStart(2, "0")}
                </span>
                <span className="text-xs md:text-sm font-poppins uppercase tracking-wider text-floral-blue">
                  {block.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
