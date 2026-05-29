"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Mail, Send, Skull, Radio } from "lucide-react";
import Card from "./Card";

export default function GridContent() {
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [email, setEmail] = useState("");

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setEmailSubmitted(true);
      setTimeout(() => {
        setEmail("");
      }, 3000);
    }
  };

  return (
    <section id="features" className="relative z-10 py-24 sm:py-32 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-36 sm:space-y-48">
        
        {/* SECTION 1: Beta Registration (Image Right, Yellow Card Overlap Left) */}
        <div id="beta" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-center">
          {/* Card Column (Slide in left with spring bounce) */}
          <motion.div
            initial={{ opacity: 0, x: -80, rotate: -1 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ type: "spring", stiffness: 100, damping: 18, duration: 0.9 }}
            className="lg:col-span-5 lg:z-20 lg:translate-x-12"
          >
            <Card
              variant="yellow"
              title="BETA REGISTRATION"
              subtitle="SECURE YOUR COVERT COMMAND AND OPERATOR CLASSIFICATION AHEAD OF THE MASSES."
              icon={<Radio className="w-5 h-5 animate-pulse" />}
            >
              {emailSubmitted ? (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex items-center space-x-2 bg-black text-brand-yellow p-4 rounded-sm border border-brand-yellow"
                >
                  <ShieldCheck className="w-5 h-5 flex-shrink-0" />
                  <span className="font-mono text-xs uppercase font-bold tracking-widest">
                    ACCESS KEY DISPATCHED TO EMAIL.
                  </span>
                </motion.div>
              ) : (
                <form onSubmit={handleRegister} className="flex flex-col space-y-3">
                  <div className="relative">
                    <input
                      type="email"
                      required
                      placeholder="ENTER EMAIL ADDRESS..."
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-black/10 border-2 border-black/30 focus:border-black p-3 font-mono text-xs placeholder-black/60 outline-none text-black font-bold uppercase rounded-sm"
                    />
                    <Mail className="absolute right-3 top-3.5 w-4 h-4 text-black/50" />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 bg-black hover:bg-black/95 text-brand-yellow font-oswald font-black tracking-widest text-xs uppercase flex items-center justify-center space-x-2 rounded-sm transition-all duration-300"
                  >
                    <span>SECURE ACCESS KEY</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </Card>
          </motion.div>

          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: 80, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ type: "spring", stiffness: 90, damping: 18, duration: 0.9 }}
            className="lg:col-span-7 lg:z-10 group overflow-hidden relative border border-brand-border/60 aspect-[16/10] sm:aspect-[16/9] w-full"
            data-cursor="crosshair"
          >
            {/* Visual glow on hover */}
            <div className="absolute inset-0 bg-brand-yellow/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 pointer-events-none" />
            {/* Dark vignette fade */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 z-10 pointer-events-none transition-all duration-500 group-hover:from-black/90" />
            
            <img
              src="/beta_breach.png"
              alt="Tactical Breach Team"
              className="object-cover w-full h-full transform group-hover:scale-108 transition-transform duration-1000 filter brightness-90 contrast-110"
            />
            {/* Scanlines and coordinates info overlay */}
            <div className="absolute bottom-4 right-4 font-mono text-[9px] text-brand-yellow/80 tracking-widest z-20 uppercase bg-black/75 px-3 py-1.5 border border-brand-yellow/30">
              SECTOR_BREACH // CAM_FEED_01
            </div>
            <div className="absolute top-4 left-4 font-mono text-[8px] text-gray-500 tracking-widest z-20 uppercase">
              GRID: 35.89.AZ // LAT: 12.87N
            </div>
          </motion.div>
        </div>

        {/* SECTION 2: Stay in the Know (Image Left, Dark Card Overlap Right) */}
        <div id="rewards" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-center">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -80, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ type: "spring", stiffness: 90, damping: 18, duration: 0.9 }}
            className="lg:col-span-7 lg:z-10 order-2 lg:order-1 group overflow-hidden relative border border-brand-border/60 aspect-[16/10] sm:aspect-[16/9] w-full"
            data-cursor="crosshair"
          >
            <div className="absolute inset-0 bg-brand-yellow/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 z-10 pointer-events-none transition-all duration-500 group-hover:from-black/90" />
            
            <img
              src="/tactical_gear.png"
              alt="Tactical Weapons bench"
              className="object-cover w-full h-full transform group-hover:scale-108 transition-transform duration-1000 filter brightness-90 contrast-110"
            />
            <div className="absolute bottom-4 left-4 font-mono text-[9px] text-brand-yellow/80 tracking-widest z-20 uppercase bg-black/75 px-3 py-1.5 border border-brand-yellow/30">
              WEAPONS_BENCH // AMMO_LOCKER
            </div>
            <div className="absolute top-4 right-4 font-mono text-[8px] text-gray-500 tracking-widest z-20 uppercase">
              SECTOR: ARMORY // CAL_9MM
            </div>
          </motion.div>

          {/* Card Column (Slide in right) */}
          <motion.div
            initial={{ opacity: 0, x: 80, rotate: 1 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ type: "spring", stiffness: 100, damping: 18, duration: 0.9 }}
            className="lg:col-span-5 lg:z-20 lg:-translate-x-12 order-1 lg:order-2"
          >
            <Card
              variant="dark"
              title="STAY IN THE KNOW"
              subtitle="SUBSCRIBE TO ENCRYPTED BROADCASTS AND BE THE FIRST TO RECIEVE CRITICAL PATCH METRICS."
              ctaText="ACCESS PATCH LOGS"
              ctaLink="#intel"
              icon={<Skull className="w-5 h-5 text-brand-yellow/70 animate-pulse" />}
            >
              <div className="space-y-4">
                <div className="flex items-start space-x-3 bg-brand-light-gray/60 p-3 border-l-2 border-brand-yellow rounded-sm">
                  <div className="text-[10px] font-mono text-brand-yellow font-bold uppercase mt-0.5">INTEL_01:</div>
                  <p className="text-[11px] font-mono text-gray-400 uppercase tracking-wide">
                    New operator loadouts released for the tactical heavy-shield subclass.
                  </p>
                </div>
                <div className="flex items-start space-x-3 bg-brand-light-gray/60 p-3 border-l-2 border-gray-600 rounded-sm">
                  <div className="text-[10px] font-mono text-gray-500 font-bold uppercase mt-0.5">INTEL_02:</div>
                  <p className="text-[11px] font-mono text-gray-400 uppercase tracking-wide">
                    Server matchmaking queue optimization rollout complete.
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
