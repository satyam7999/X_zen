"use client";

import React from "react";
import { Shield, Users, Trophy, Calendar } from "lucide-react";
import { motion } from "framer-motion";

export default function FeaturesStrip() {
  const features = [
    {
      icon: <Shield className="w-8 h-8 text-brand-yellow" />,
      title: "TACTICAL GAMEPLAY",
      desc: "EXPERIENCE INTENSE CLOSE-QUARTERS COMBAT WITH STENCIL DESTRUCTION SYSTEM.",
      code: "MODULE // DESTR_v4",
    },
    {
      icon: <Users className="w-8 h-8 text-brand-yellow" />,
      title: "TEAM STRATEGY",
      desc: "COORDINATE Breaches WITH SPECIALLY BALANCED OPERATOR CLASSIFICATIONS.",
      code: "MODULE // STRAT_v9",
    },
    {
      icon: <Trophy className="w-8 h-8 text-brand-yellow" />,
      title: "COMPETITIVE MODES",
      desc: "CLIMB THE TACTICAL RANKED FEED AND SECURE LEADERBOARD PRIZES.",
      code: "MODULE // COMP_v2",
    },
    {
      icon: <Calendar className="w-8 h-8 text-brand-yellow" />,
      title: "LIVE EVENTS",
      desc: "PARTICIPATE IN GLOBAL WEEKLIES WITH REWARD XP MULTIPLIERS.",
      code: "MODULE // LIVE_v7",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring" as const, stiffness: 120, damping: 18 }
    },
  };

  return (
    <section id="features-strip" className="relative z-10 py-16 bg-brand-charcoal/50 border-y border-brand-border/60 noise-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-oswald text-xs tracking-widest text-brand-yellow font-bold uppercase mb-2">
            MISSION DIRECTIVES
          </h2>
          <h3 className="font-oswald text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
            CORE OPERATION MODULES
          </h3>
        </div>

        {/* Feature Cards Grid with Stagger */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -6, borderColor: "rgba(255, 209, 0, 0.3)" }}
              className="bg-brand-gray/60 border border-brand-border/80 p-6 flex flex-col justify-between rounded-sm relative group select-none overflow-hidden hover:shadow-[0_10px_25px_rgba(255,209,0,0.03)] transition-all duration-300"
            >
              {/* Corner brackets */}
              <div className="absolute top-2 left-2 w-1.5 h-1.5 border-t border-l border-white/10 group-hover:border-brand-yellow/30" />
              <div className="absolute bottom-2 right-2 w-1.5 h-1.5 border-b border-r border-white/10 group-hover:border-brand-yellow/30" />

              <div>
                <div className="mb-6 p-3 bg-brand-light-gray/40 border border-brand-border/60 w-fit rounded-sm group-hover:bg-brand-yellow/5 group-hover:border-brand-yellow/20 transition-all duration-300">
                  {feature.icon}
                </div>
                
                <h4 className="font-oswald text-lg font-bold text-white mb-2 uppercase tracking-wide">
                  {feature.title}
                </h4>
                
                <p className="text-xs text-gray-400 font-mono tracking-wide leading-relaxed uppercase">
                  {feature.desc}
                </p>
              </div>

              <div className="mt-6 border-t border-brand-border/40 pt-3 flex items-center justify-between font-mono text-[9px] text-gray-500 font-bold uppercase">
                <span>{feature.code}</span>
                <span className="text-brand-yellow/0 group-hover:text-brand-yellow/60 transition-colors duration-300">ACTIVE</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
