"use client";

import React from "react";
import { Gamepad2, Layers, Cpu, Compass, Activity, Disc } from "lucide-react";

export default function PartnerBar() {
  const partners = [
    { name: "UBISOFT CONNECT", icon: <Gamepad2 className="w-4 h-4" /> },
    { name: "STEAM", icon: <Disc className="w-4 h-4" /> },
    { name: "EPIC GAMES", icon: <Layers className="w-4 h-4" /> },
    { name: "PLAYSTATION 5", icon: <Cpu className="w-4 h-4" /> },
    { name: "XBOX SERIES X", icon: <Activity className="w-4 h-4" /> },
    { name: "AMAZON EXCLUSIVE", icon: <Compass className="w-4 h-4" /> },
  ];

  return (
    <section className="relative bg-brand-charcoal/90 border-y border-brand-border py-6 z-20 backdrop-blur-sm overflow-hidden select-none">
      {/* Outer wrapper to contain marquee */}
      <div className="max-w-7xl mx-auto px-4 overflow-hidden relative">
        {/* Soft edge masking for fading effect */}
        <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-brand-charcoal to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-brand-charcoal to-transparent z-10" />

        {/* Scrolling container */}
        <div className="flex overflow-hidden">
          {/* We repeat partners three times to ensure flawless continuous wrapping loop */}
          <div className="flex space-x-12 sm:space-x-20 animate-continuous-scroll pr-12">
            {[...partners, ...partners, ...partners].map((partner, idx) => (
              <div
                key={idx}
                className="flex items-center space-x-3 text-gray-400 hover:text-brand-yellow transition-colors duration-300 font-oswald tracking-widest text-xs sm:text-sm font-bold uppercase whitespace-nowrap cursor-pointer"
              >
                <span className="text-brand-yellow/50">{partner.icon}</span>
                <span>{partner.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
