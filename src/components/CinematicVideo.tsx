"use client";

import React, { useState } from "react";
import { Play, X, ShieldAlert } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function CinematicVideo() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section id="cinematic" className="relative h-[65vh] w-full flex items-center justify-center overflow-hidden z-20 border-y border-brand-border/80">
      {/* Background Action Image with Cinematic Grading */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/tournament.png')",
        }}
        initial={{ scale: 1.05 }}
        whileInView={{ scale: 1.15 }}
        transition={{ duration: 1.8, ease: "easeOut" }}
      />

      {/* Extreme Dark Cinematic Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/40 to-brand-dark z-10" />
      <div className="absolute inset-0 bg-black/50 z-10" />
      
      {/* Glowing accent circle backing */}
      <div className="absolute w-[400px] h-[400px] bg-brand-yellow/5 rounded-full blur-[100px] z-10" />

      {/* Main Core HUD Play Trigger */}
      <div className="relative z-20 text-center px-4 space-y-6">
        <span className="font-mono text-xs text-brand-yellow tracking-widest font-bold uppercase block">
          COVERT DISPATCH // RECON FEED
        </span>
        
        <h2 className="font-oswald text-4xl sm:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight max-w-2xl leading-none">
          WITNESS THE BATTLEFIELD IN ACTION
        </h2>

        {/* Pulsing Play Button */}
        <div className="flex justify-center pt-4">
          <motion.button
            onClick={() => setIsPlaying(true)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="relative w-20 h-20 rounded-full bg-brand-yellow text-black flex items-center justify-center shadow-[0_0_30px_rgba(255,209,0,0.4)] cursor-pointer"
          >
            {/* Ambient Pulse Rings */}
            <span className="absolute inset-0 rounded-full bg-brand-yellow/30 animate-ping opacity-75" />
            <span className="absolute -inset-4 rounded-full border-2 border-brand-yellow/20 animate-pulse" />

            <Play className="w-8 h-8 fill-black text-black ml-1.5" />
          </motion.button>
        </div>
      </div>

      {/* Fullscreen Video Embed Modal (AnimatePresence) */}
      <AnimatePresence>
        {isPlaying && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 w-full h-full bg-black/95 z-50 flex items-center justify-center p-4 sm:p-10 backdrop-blur-md"
          >
            {/* Close Button */}
            <button
              onClick={() => setIsPlaying(false)}
              className="absolute top-6 right-6 w-12 h-12 bg-brand-gray border border-brand-border text-white hover:text-brand-yellow flex items-center justify-center rounded-sm hover:border-brand-yellow/40 transition-all z-50"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Video Wrapper */}
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
              className="w-full max-w-5xl aspect-video bg-black border-2 border-brand-yellow/30 shadow-[0_0_50px_rgba(255,209,0,0.25)] relative rounded-sm overflow-hidden"
            >
              {/* Embed Youtube / Ubisoft Rainbow Six Siege Trailer */}
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/K8SaeN6h6O4?autoplay=1&mute=0"
                title="Rainbow Six Siege Gameplay Trailer"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />

              {/* Cover HUD Detail */}
              <div className="absolute bottom-2 left-4 font-mono text-[8px] text-brand-yellow/60 tracking-widest uppercase pointer-events-none">
                <ShieldAlert className="w-3.5 h-3.5 inline mr-2" />
                RESTRICTED BROADCAST FEED // ENGAGEMENT ACTIVE
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
