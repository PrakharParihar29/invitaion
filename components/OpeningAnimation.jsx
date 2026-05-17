"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function OpeningAnimation({ onComplete }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Hide animation after 2 seconds
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 800); // Allow fade out to finish before unmounting completely
    }, 2000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-navy text-gold"
          suppressHydrationWarning
        >
          {/* Decorative Border */}
          <div className="absolute inset-4 border-2 border-gold/30 rounded-lg pointer-events-none" suppressHydrationWarning />
          <div className="absolute inset-6 border border-gold/10 rounded-lg pointer-events-none" suppressHydrationWarning />

          {/* Ganesha / Om Symbol */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="mb-8 text-3xl sm:text-4xl md:text-6xl whitespace-nowrap text-gold drop-shadow-[0_0_15px_rgba(212,175,55,0.5)]"
            suppressHydrationWarning
          >
            ॥ श्री गणेशाय नमः ॥
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1 }}
            className="font-cormorant text-2xl md:text-3xl italic text-cream tracking-wider"
            suppressHydrationWarning
          >
            You are invited
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
