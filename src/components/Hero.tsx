"use client";

import React, { useState, useEffect, useRef } from "react";
import { ArrowRight, Trophy, ShieldAlert, ChevronDown } from "lucide-react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function Hero() {
  const [timeLeft, setTimeLeft] = useState({
    days: 147,
    hours: 8,
    minutes: 42,
    seconds: 19,
  });

  // Ticking countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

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
    
    // Magnetic pull (max 15px)
    primaryX.set(x * 0.35);
    primaryY.set(y * 0.35);
  };

  const handleMouseLeave = () => {
    primaryX.set(0);
    primaryY.set(0);
  };

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden pt-20"
    >
      {/* 1. Cinematic Soldier Background - Upgraded with slow ambient zoom */}
      <motion.div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/hero_soldier.png')",
        }}
        initial={{ scale: 1.15, filter: "brightness(0.3) contrast(1.2)" }}
        animate={{ scale: 1.05, filter: "brightness(0.4) contrast(1.1)" }}
        transition={{ duration: 12, ease: "easeOut" }}
      />

      {/* Heavy gradients and overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/75 to-transparent z-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/50 to-transparent z-10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0)_20%,rgba(5,5,5,0.92)_100%)] z-10" />

      {/* Dynamic Grid Mesh Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,209,0,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(255,209,0,0.012)_1px,transparent_1px)] bg-[size:40px_40px] z-10 opacity-40" />

      {/* Floating Dust Particle Grid (Canvas background handles particle physics, so we keep this clean) */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-left flex flex-col justify-center h-full pt-16 pb-24">
        
        {/* Top Mission Directive Badge */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center space-x-2 bg-brand-yellow/15 border-l-4 border-brand-yellow px-4 py-2 w-fit mb-6 backdrop-blur-sm"
        >
          <ShieldAlert className="w-4 h-4 text-brand-yellow animate-pulse" />
          <span className="font-mono text-xs text-brand-yellow tracking-widest font-bold">
            TACTICAL PROTOCOL // COMMAND UPDATE DETECTED
          </span>
        </motion.div>

        {/* Big Cinematic Stencil Titles */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="space-y-1"
        >
          <h1 className="font-oswald text-5xl sm:text-7xl lg:text-9xl font-black text-white leading-none tracking-tighter drop-shadow-[0_15px_30px_rgba(0,0,0,0.85)]">
            RAINBOW SIX
          </h1>
          <h2 className="font-oswald text-6xl sm:text-8xl lg:text-9xl font-black leading-none tracking-tighter drop-shadow-2xl">
            <span className="stroke-text-yellow">PRE-ORDER</span>
          </h2>
        </motion.div>

        {/* Small subtitle release description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="text-sm sm:text-base lg:text-lg font-mono text-gray-300 max-w-2xl mt-6 tracking-wider uppercase leading-relaxed"
        >
          DEPLOY IN COMBAT OPERATIONS WITH IMMEDIATE COVERT ACCESS TO CLOSED NETWORK TESTING. CLAIM LIMITED-EDITION STENCIL ACCENTS AND SPECIALIST OPERATOR SKIN REWARDS.
        </motion.p>

        {/* Ticking countdown grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-8 grid grid-cols-4 gap-2 sm:gap-4 max-w-sm bg-brand-gray/80 border border-brand-border p-4 rounded-sm backdrop-blur-md relative"
        >
          <div className="absolute top-0 right-4 transform -translate-y-1/2 bg-brand-yellow text-black font-mono font-bold text-[8px] px-2 py-0.5 tracking-widest uppercase">
            EST. LAUNCH // OCT 2026
          </div>
          {[
            { label: "DAYS", value: timeLeft.days },
            { label: "HRS", value: timeLeft.hours },
            { label: "MINS", value: timeLeft.minutes },
            { label: "SECS", value: timeLeft.seconds },
          ].map((item, idx) => (
            <div key={idx} className="text-center">
              <div className="font-oswald text-xl sm:text-2xl font-black text-brand-yellow leading-tight">
                {String(item.value).padStart(2, "0")}
              </div>
              <div className="font-mono text-[8px] text-gray-500 tracking-widest font-bold">
                {item.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Interactive upgraded buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-5 mt-8 z-30"
        >
          {/* Main Yellow Pre-order with MAGENTIC HOVER */}
          <motion.a
            ref={primaryBtnRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              x: primarySpringX,
              y: primarySpringY,
            }}
            id="preorder"
            href="#preorder-panel"
            className="group relative px-8 py-4 bg-brand-yellow text-black font-oswald font-black tracking-widest text-md uppercase flex items-center justify-center space-x-3 rounded-sm border-2 border-brand-yellow hover:shadow-[0_0_30px_rgba(255,209,0,0.55)] transition-shadow duration-300 select-none cursor-pointer"
          >
            <span className="absolute inset-0 bg-white/20 transform -translate-x-full skew-x-12 group-hover:translate-x-full transition-transform duration-1000" />
            <span>PRE-ORDER NOW</span>
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1.5 duration-300" />
          </motion.a>

          {/* Secondary Outline Beta Key Button */}
          <a
            href="#beta"
            className="group px-8 py-4 bg-brand-gray/40 hover:bg-brand-light-gray/60 border border-brand-border text-white font-oswald font-bold tracking-widest text-md uppercase flex items-center justify-center space-x-2 rounded-sm transition-all duration-300 hover:border-brand-yellow/30"
          >
            <Trophy className="w-4 h-4 text-brand-yellow group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300" />
            <span>SECURE CLOSED BETA KEY</span>
          </a>
        </motion.div>
      </div>

      {/* Down arrow hud scroll detail */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center">
        <span className="font-mono text-[8px] text-gray-500 tracking-widest uppercase mb-1 font-bold">
          INTEL DISPATCH // SCROLL
        </span>
        <ChevronDown className="w-4 h-4 text-brand-yellow animate-bounce" />
      </div>
    </section>
  );
}
