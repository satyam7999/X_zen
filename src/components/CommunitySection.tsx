"use client";

import { MessageSquare, Radio, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export default function CommunitySection() {
  const networks = [
    {
      name: "DISCORD UNIT",
      icon: <MessageSquare className="w-8 h-8 text-brand-yellow" />,
      desc: "JOIN 45,000+ COVERT OPERATORS IN COORDINATED FIRE-TEAM VOICES.",
      metric: "12,481 DISCORD ONLINE",
      cta: "CONNECT DEPUTIES",
      color: "hover:border-[#5865F2]/40",
      iconColor: "text-[#5865F2]",
    },
    {
      name: "TWITTER/X RADAR",
      icon: (
        <svg className="w-8 h-8 text-brand-yellow" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
      desc: "RECEIVE HOURLY COMMAND UPDATES AND COMBAT LOADOUT LEAKS.",
      metric: "250K OPERATORS FOLLOWING",
      cta: "INTERCEPT FEED",
      color: "hover:border-white/30",
      iconColor: "text-white",
    },
    {
      name: "YOUTUBE INTEL",
      icon: (
        <svg className="w-8 h-8 text-brand-yellow" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.518 3.5 12 3.5 12 3.5s-7.518 0-9.388.553a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11C4.482 20.5 12 20.5 12 20.5s7.518 0 9.388-.553a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
      desc: "WATCH HIGH-OCTANE ESPORTS FINALS AND DETAILED MAP TUTORIALS.",
      metric: "820K SUBSCRIBED CHANNELS",
      cta: "INTERCEPT STREAM",
      color: "hover:border-red-500/40",
      iconColor: "text-red-500",
    },
  ];

  return (
    <section id="community" className="relative z-10 py-24 sm:py-32 bg-transparent noise-bg border-b border-brand-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-mono text-xs text-brand-yellow font-bold uppercase tracking-widest mb-2">
            COMMUNICATION MATRIX
          </h2>
          <h3 className="font-oswald text-4xl sm:text-5xl font-black text-white uppercase tracking-tight">
            JOIN THE UNIT BROADCASTS
          </h3>
        </div>

        {/* Networks Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {networks.map((net, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ type: "spring", stiffness: 100, damping: 20, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className={`bg-brand-gray/60 border border-brand-border/80 p-8 rounded-sm relative flex flex-col justify-between group overflow-hidden transition-all duration-300 ${net.color} hover:shadow-[0_12px_30px_rgba(0,0,0,0.45)]`}
            >
              {/* Corner brackets */}
              <div className="absolute top-2 left-2 w-1.5 h-1.5 border-t border-l border-white/10 group-hover:border-brand-yellow/30" />
              <div className="absolute bottom-2 right-2 w-1.5 h-1.5 border-b border-r border-white/10 group-hover:border-brand-yellow/30" />

              <div>
                {/* Header info */}
                <div className="flex items-center justify-between mb-6 border-b border-brand-border/40 pb-3 font-mono text-[9px] text-gray-500 font-bold uppercase tracking-wider">
                  <span>NETWORK CHANNEL // {idx + 1}</span>
                  <Radio className="w-3.5 h-3.5 text-brand-yellow/50 animate-pulse" />
                </div>

                {/* Network Icon & Title */}
                <div className="flex items-center space-x-4 mb-6">
                  <div className="p-3 bg-brand-light-gray border border-brand-border rounded-sm group-hover:bg-brand-yellow/5 transition-all">
                    {net.icon}
                  </div>
                  <div>
                    <h4 className="font-oswald text-xl font-black text-white uppercase tracking-wider">
                      {net.name}
                    </h4>
                    <span className="font-mono text-[9px] text-brand-yellow font-bold uppercase tracking-wider">
                      {net.metric}
                    </span>
                  </div>
                </div>

                {/* Network description */}
                <p className="text-xs text-gray-400 font-mono tracking-wide uppercase leading-relaxed mb-8">
                  {net.desc}
                </p>
              </div>

              {/* Link CTA */}
              <a
                href="#"
                className="flex items-center space-x-2 w-fit font-oswald text-xs font-bold tracking-widest text-brand-yellow uppercase border-b-2 border-brand-yellow hover:border-white hover:text-white py-1 transition-all duration-300 group-hover:translate-x-1"
              >
                <span>{net.cta}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
