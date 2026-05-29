"use client";

import React, { useRef } from "react";
import { ArrowRight, Trophy, ShieldAlert } from "lucide-react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function FinalCTA() {
  // Magnetic Button Effect setup
  const primaryBtnRef = useRef<HTMLAnchorElement>(null);
  const primaryX = useMotionValue(0);
  const primaryY = useMotionValue(0);
  const primarySpringX = useSpring(primaryX, { stiffness: 150, damping: 15 });
  const primarySpringY = useSpring(primaryY, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const btn = primaryBtnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    // Magnetic pull (max 12px)
    primaryX.set(x * 0.35);
    primaryY.set(y * 0.35);
  };

  const handleMouseLeave = () => {
    primaryX.set(0);
    primaryY.set(0);
  };

  return (
    <section id="preorder-panel" className="relative z-10 py-32 bg-brand-dark overflow-hidden border-b border-brand-border/60">
      
      {/* 1. Heavy backing glowing radial gradient circle */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-yellow/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Outer wrapper with slow ambient floating animation */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="max-w-4xl mx-auto px-4 text-center space-y-10 relative z-10"
      >
        {/* Shield Alert Badge */}
        <div className="flex justify-center">
          <div className="flex items-center space-x-2 bg-brand-yellow/15 border border-brand-yellow/30 px-4 py-2 rounded-sm w-fit backdrop-blur-sm">
            <ShieldAlert className="w-4 h-4 text-brand-yellow animate-pulse" />
            <span className="font-mono text-xs text-brand-yellow tracking-widest font-bold">
              FINAL CALL FOR COVERT OPERATIONS ENTRY
            </span>
          </div>
        </div>

        {/* Massive Stencil Headline */}
        <div className="space-y-2">
          <h2 className="font-oswald text-4xl sm:text-6xl lg:text-7xl font-black text-white uppercase tracking-tight">
            JOIN THE FIGHT TODAY
          </h2>
          <p className="font-mono text-xs sm:text-sm text-gray-400 uppercase tracking-widest max-w-2xl mx-auto leading-relaxed">
            PRE-ORDER NOW TO INSTANTLY LOCK IN CLOSED NETWORK ACCESS PROTOCOLS, DEPLOY EXTRA XP BOOSTERS, AND STAND ALONG ELITE TACTICAL TEAMS.
          </p>
        </div>

        {/* Buttons Grid */}
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-5 max-w-md mx-auto">
          {/* Main yellow button with magnetic pull */}
          <motion.a
            ref={primaryBtnRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              x: primarySpringX,
              y: primarySpringY,
            }}
            href="#preorder"
            className="w-full sm:w-auto group relative px-8 py-4 bg-brand-yellow text-black font-oswald font-black tracking-widest text-sm uppercase flex items-center justify-center space-x-3 rounded-sm border-2 border-brand-yellow hover:shadow-[0_0_30px_rgba(255,209,0,0.5)] transition-shadow duration-300 cursor-pointer"
          >
            <span className="absolute inset-0 bg-white/20 transform -translate-x-full skew-x-12 group-hover:translate-x-full transition-transform duration-1000" />
            <span>PRE-ORDER NOW</span>
            <ArrowRight className="w-4.5 h-4.5 transition-transform group-hover:translate-x-1 duration-300" />
          </motion.a>

          {/* Secondary outline trigger */}
          <a
            href="#beta"
            className="w-full sm:w-auto group px-8 py-4 bg-brand-gray/40 hover:bg-brand-light-gray/60 border border-brand-border text-white font-oswald font-bold tracking-widest text-sm uppercase flex items-center justify-center space-x-2 rounded-sm transition-all duration-300 hover:border-brand-yellow/30"
          >
            <Trophy className="w-4 h-4 text-brand-yellow" />
            <span>OPERATOR SKIN REWARDS</span>
          </a>
        </div>

      </motion.div>
    </section>
  );
}
