"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Crosshair, Target, ShieldAlert } from "lucide-react";

export default function GameModes() {
  const [activeTab, setActiveTab] = useState<"pvp" | "ranked" | "custom">("pvp");

  const tabData = {
    pvp: {
      title: "PvP BREACH OPERATIONS",
      desc: "INTENSE 5V5 SYMMETRICAL OFFENSE AND DEFENSE MISSIONS.",
      intel: "ASSAULT SQUADS BREACH DESTRUCTIBLE BARRIERS WHILE COMBAT DEFENDERS REINFORCE HATCHES AND WIRE TRAPS. RAPID REACTION SPECS APPLY.",
      specs: [
        { label: "TEAM SIZES", val: "5 v 5 TACTICAL" },
        { label: "ROUND LIMIT", val: "3 ROUNDS TO WIN" },
        { label: "BARRIER LEVEL", val: "100% DESTRUCTIBLE" },
      ],
      icon: <Crosshair className="w-8 h-8 text-brand-yellow" />,
    },
    ranked: {
      title: "TACTICAL RANKED LEAGUE",
      desc: "THE ULTIMATE ARENA FOR COORDINATED COMPETITIVE FIRE SQUADS.",
      intel: "EXPERIENCE COMPETITIVE BAN-PHASE PROTOCOLS. CHOOSE OPERATORS STRATEGICALLY AND BATTLE TO ASCEND PLATINUM AND CHAMPION DIVISION LEADERBOARDS.",
      specs: [
        { label: "TEAM SIZES", val: "5 v 5 LOCK-IN" },
        { label: "RANKING", val: "MATCHMAKING ELO" },
        { label: "BAN SYSTEMS", val: "2 OPERATORS BANNED" },
      ],
      icon: <Target className="w-8 h-8 text-brand-yellow" />,
    },
    custom: {
      title: "CUSTOM SKIRMISH OPS",
      desc: "PERSONALIZE MAP CONDITIONS AND COMBAT DEPLOYMENT SYSTEMS.",
      intel: "HOST PRIVATE PRACTICE SCENARIOS. ADJUST TIMERS, OPERATOR SPEEDS, LOADOUT LIMITS, AND BARRIER DENSITIES FOR OPTIMAL TEAM PREPARATION.",
      specs: [
        { label: "TEAM SIZES", val: "UP TO 10v10 SPECTATOR" },
        { label: "CONFIGS", val: "FULL DIRECTIVE SET" },
        { label: "TARGET MATCH", val: "PRIVATE SERVERS Only" },
      ],
      icon: <ShieldAlert className="w-8 h-8 text-brand-yellow" />,
    },
  };

  return (
    <section id="game-modes" className="relative z-10 py-24 sm:py-32 bg-transparent border-b border-brand-border/60 noise-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-mono text-xs text-brand-yellow font-bold uppercase tracking-widest mb-2">
            THE FIELD OF COMBAT
          </h2>
          <h3 className="font-oswald text-4xl sm:text-5xl font-black text-white uppercase tracking-tight">
            OPERATIONAL SECTORS
          </h3>
        </div>

        {/* Outer container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Column: Tab Selectors */}
          <div className="lg:col-span-4 flex flex-col justify-start space-y-4">
            {(["pvp", "ranked", "custom"] as const).map((tab) => {
              const isSelected = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`hud-clip-right w-full py-5 px-6 border text-left transition-all duration-300 group select-none relative overflow-hidden flex items-center justify-between cursor-pointer ${
                    isSelected
                      ? "bg-brand-yellow text-black border-brand-yellow shadow-[0_4px_20px_rgba(255,209,0,0.15)]"
                      : "bg-brand-gray/60 text-white border-brand-border/80 hover:border-brand-yellow/30 hover:bg-brand-gray"
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <span className={`font-mono text-xs font-bold ${isSelected ? "text-black/60" : "text-gray-500"}`}>
                      {tab === "pvp" ? "01" : tab === "ranked" ? "02" : "03"}
                    </span>
                    <span className="font-oswald font-black tracking-widest uppercase text-sm sm:text-base">
                      {tab === "pvp" ? "PvP BREACH" : tab === "ranked" ? "RANKED LEAGUE" : "CUSTOM SKIRMISH"}
                    </span>
                  </div>
                  
                  {/* Glowing active arrow */}
                  <span className={`w-2 h-2 rounded-full transition-transform duration-300 ${
                    isSelected ? "bg-black scale-125" : "bg-brand-yellow/40 group-hover:scale-125"
                  }`} />
                </button>
              );
            })}
          </div>

          {/* Right Column: Dynamic Content Panel */}
          <div className="lg:col-span-8 bg-brand-gray/80 border border-brand-border p-8 sm:p-12 rounded-sm relative flex flex-col justify-between overflow-hidden">
            {/* HUD scanner design details */}
            <div className="absolute top-2 right-4 font-mono text-[8px] text-gray-600 tracking-widest uppercase">
              DEPUTY_SPEC_SHEET // VER_9.1
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="h-full flex flex-col justify-between space-y-8"
              >
                <div>
                  {/* Large Icon + Stencil Title */}
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="p-3 bg-brand-light-gray border border-brand-border rounded-sm">
                      {tabData[activeTab].icon}
                    </div>
                    <div>
                      <h4 className="font-oswald text-2xl sm:text-3xl font-black text-white leading-none tracking-tight">
                        {tabData[activeTab].title}
                      </h4>
                      <p className="font-mono text-[10px] text-brand-yellow font-bold uppercase tracking-wider mt-1">
                        {tabData[activeTab].desc}
                      </p>
                    </div>
                  </div>

                  {/* Core Intel */}
                  <p className="text-gray-400 font-mono text-xs sm:text-sm uppercase tracking-wide leading-relaxed border-t border-brand-border/40 pt-6">
                    {tabData[activeTab].intel}
                  </p>
                </div>

                {/* Match Specifications grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-brand-border/40 pt-6">
                  {tabData[activeTab].specs.map((spec, idx) => (
                    <div key={idx} className="bg-brand-light-gray/60 p-4 border border-brand-border rounded-sm">
                      <div className="font-mono text-[9px] text-gray-500 font-bold uppercase tracking-wider">
                        {spec.label}
                      </div>
                      <div className="font-oswald text-md sm:text-lg font-black text-white uppercase tracking-widest mt-1">
                        {spec.val}
                      </div>
                    </div>
                  ))}
                </div>

              </motion.div>
            </AnimatePresence>

            {/* Bottom brackets detail */}
            <div className="absolute bottom-2 right-2 w-2 h-2 border-r border-b border-brand-yellow/30" />
            <div className="absolute top-2 left-2 w-2 h-2 border-l border-t border-brand-yellow/30" />
          </div>

        </div>

      </div>
    </section>
  );
}
