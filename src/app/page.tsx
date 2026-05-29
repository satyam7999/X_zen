import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturesStrip from "@/components/FeaturesStrip";
import PartnerBar from "@/components/PartnerBar";
import GridContent from "@/components/GridContent";
import CinematicVideo from "@/components/CinematicVideo";
import GameModes from "@/components/GameModes";
import StatsSection from "@/components/StatsSection";
import CommunitySection from "@/components/CommunitySection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import SmokeBackground from "@/components/SmokeBackground";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-brand-dark overflow-x-hidden">
      {/* 1. Real-time HTML5 smoke & warm gold embers canvas physics simulation */}
      <SmokeBackground />

      {/* 2. Tactical Head-Up Display Navigation */}
      <Navbar />

      {/* Main Content Flow */}
      <main className="relative w-full">
        {/* 3. Cinematic Soldier Hero Section with Countdown & Magnetic CTA */}
        <Hero />

        {/* 4. Horizontal dark tactical feature cards strip (NEW MODULE) */}
        <FeaturesStrip />

        {/* 5. Partner networks continuous loop marquee */}
        <PartnerBar />

        {/* 6. Alternating grids with scroll triggers & overlapping highlight cards */}
        <GridContent />

        {/* 7. Parallax action screen with glowing play trigger modal (NEW MODULE) */}
        <CinematicVideo />

        {/* 8. Interactive tab switcher showing PvPs & Rankings (NEW MODULE) */}
        <GameModes />

        {/* 9. Operational count-up stats tracker (NEW MODULE) */}
        <StatsSection />

        {/* 10. Social communication unit dispatch boards (NEW MODULE) */}
        <CommunitySection />

        {/* 11. Centered glow-backed upgrade final CTA panel (NEW MODULE) */}
        <FinalCTA />
      </main>

      {/* 12. Dark military themed footer */}
      <Footer />
    </div>
  );
}
