"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX, MessageCircle, CalendarPlus } from "lucide-react";

export default function Footer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    // Beautiful soft classical track from local public folder
    audioRef.current = new Audio("/wedding-music.mp3");
    audioRef.current.loop = true;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
      }
    };
  }, []);

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.error("Audio playback failed:", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const whatsappMessage = encodeURIComponent("Looking forward to the wedding of Pranjal & Praveen on 24 June 2026!");
  const whatsappUrl = `https://wa.me/?text=${whatsappMessage}`;

  return (
    <footer className="relative py-12 px-4 bg-navy text-ivory border-t border-gold/20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>

      <div className="max-w-4xl mx-auto flex flex-col items-center justify-center space-y-8 relative z-10">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-4xl text-gold"
        >
          ❖
        </motion.div>

        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-5xl font-playfair text-cream">
            Pranjal & Praveen
          </h2>
          <p className="font-cormorant text-xl text-gold italic">
            24 June 2026
          </p>
        </div>

        <div className="flex gap-4">
          <button
            onClick={toggleAudio}
            className="w-12 h-12 rounded-full border border-gold/50 flex items-center justify-center text-gold hover:bg-gold/10 transition-colors"
            title="Toggle Music"
          >
            {isPlaying ? <Volume2 size={20} /> : <VolumeX size={20} />}
          </button>
          
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-green-600 flex items-center justify-center text-white hover:bg-green-700 transition-colors shadow-lg"
            title="Share on WhatsApp"
          >
            <MessageCircle size={20} />
          </a>
        </div>

        <p className="font-poppins text-sm text-ivory/50 pt-8 border-t border-gold/10 w-full text-center">
          Made with love for Pranjal & Praveen
        </p>
      </div>
    </footer>
  );
}
