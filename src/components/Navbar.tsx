"use client";

import React, { useState, useEffect } from "react";
import { Shield, Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [ping, setPing] = useState(14);

  // Monitor scrolling to add background color
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);

    // Dynamic ping simulation for tactical feel
    const interval = setInterval(() => {
      setPing((prev) => Math.max(8, Math.min(28, prev + Math.floor(Math.random() * 5) - 2)));
    }, 4000);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearInterval(interval);
    };
  }, []);

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-brand-dark/95 border-b border-brand-border/80 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.8)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <div className="relative flex items-center justify-center w-10 h-10 bg-brand-yellow/10 border border-brand-yellow/30 hud-clip">
            <Shield className="w-5 h-5 text-brand-yellow" />
            <div className="absolute inset-0 border border-brand-yellow/20 animate-pulse" />
          </div>
          <div>
            <div className="font-oswald text-xl tracking-widest font-bold flex items-center text-white">
              X<span className="text-brand-yellow font-light">_ZEN</span>
            </div>
            <div className="text-[9px] font-mono tracking-widest text-brand-yellow/60 uppercase">
              Tactical Ops Unit
            </div>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {["HOME", "FEATURES", "BETA", "TOURNAMENT", "REWARDS"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-oswald tracking-widest text-gray-300 hover:text-brand-yellow transition-colors relative py-2 group"
            >
              {item}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-brand-yellow transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* System HUD Status & CTA */}
        <div className="hidden lg:flex items-center space-x-6">
          {/* Live Ping HUD Element */}
          <div className="flex items-center space-x-2 bg-brand-gray border border-brand-border px-3 py-1.5 rounded-sm font-mono text-[10px] tracking-wider text-gray-400">
            <div className="relative w-2 h-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
            </div>
            <span>LIVE:</span>
            <span className="text-brand-yellow font-bold uppercase">SIEGE_NET</span>
            <span className="border-l border-brand-border pl-2 text-white">{ping}MS</span>
          </div>

          {/* Yellow CTA Button */}
          <a
            href="#preorder"
            className="relative px-6 py-2.5 bg-brand-yellow text-black font-oswald font-bold tracking-widest text-sm uppercase flex items-center space-x-2 rounded-sm overflow-hidden group border border-brand-yellow transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,209,0,0.4)]"
          >
            <span className="absolute inset-0 bg-white/20 transform -translate-x-full skew-x-12 group-hover:translate-x-full transition-transform duration-1000" />
            <span>PRE-ORDER</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 duration-300" />
          </a>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center space-x-4 md:hidden">
          <a
            href="#preorder"
            className="px-4 py-1.5 bg-brand-yellow text-black font-oswald font-bold tracking-widest text-xs uppercase rounded-sm"
          >
            PRE-ORDER
          </a>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-300 hover:text-white p-1"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-brand-charcoal border-b border-brand-border"
          >
            <div className="px-4 pt-2 pb-6 space-y-3 font-oswald tracking-widest text-center">
              {["HOME", "FEATURES", "BETA", "TOURNAMENT", "REWARDS"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className="block py-2 text-md text-gray-300 hover:text-brand-yellow hover:bg-brand-gray transition-all border-b border-brand-border/30 last:border-0"
                >
                  {item}
                </a>
              ))}
              
              <div className="pt-4 flex justify-center">
                <div className="flex items-center space-x-2 bg-brand-gray border border-brand-border px-4 py-2 font-mono text-xs text-gray-400">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span>SERVER STATUS:</span>
                  <span className="text-brand-yellow font-bold">ONLINE</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
