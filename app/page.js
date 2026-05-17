"use client";

import { useState } from "react";
import OpeningAnimation from "@/components/OpeningAnimation";
import HeroSection from "@/components/HeroSection";
import CountdownSection from "@/components/CountdownSection";
import CoupleSection from "@/components/CoupleSection";
import EventDetailsSection from "@/components/EventDetailsSection";
import VenueSection from "@/components/VenueSection";
import FamilySection from "@/components/FamilySection";
import TimelineSection from "@/components/TimelineSection";
import GallerySection from "@/components/GallerySection";
import Footer from "@/components/Footer";

export default function Home() {
  const [showMain, setShowMain] = useState(false);

  return (
    <main className="min-h-screen bg-navy selection:bg-gold/30 selection:text-gold-light">
      {!showMain ? (
        <OpeningAnimation onComplete={() => setShowMain(true)} />
      ) : (
        <div className="animate-in duration-1000 fade-in">
          <HeroSection />
          <CountdownSection />
          <CoupleSection />
          <EventDetailsSection />
          <VenueSection />
          <FamilySection />
          <TimelineSection />
          <GallerySection />
          <Footer />
        </div>
      )}
    </main>
  );
}
