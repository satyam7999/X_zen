"use client";

import React, { useEffect, useState, useRef } from "react";
import { Users, Flame, Trophy } from "lucide-react";
import { motion, useInView } from "framer-motion";

function Counter({ endValue, duration = 2 }: { endValue: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    const end = endValue;
    const totalFrames = duration * 60; // 60 FPS
    let frame = 0;

    const tick = () => {
      frame++;
      // Smooth easeOutQuad progress
      const progress = frame / totalFrames;
      const easeProgress = 1 - (1 - progress) * (1 - progress);
      
      const current = Math.floor(easeProgress * end);
      setCount(current);

      if (frame < totalFrames) {
        requestAnimationFrame(tick);
      } else {
        setCount(end);
      }
    };

    tick();
  }, [isInView, endValue, duration]);

  // Formatter for large stats (e.g. 1,894,204)
  const formatNumber = (num: number) => {
    return new Intl.NumberFormat().format(num);
  };

  return <span ref={ref}>{formatNumber(count)}</span>;
}

export default function StatsSection() {
  const stats = [
    {
      icon: <Users className="w-6 h-6 text-brand-yellow" />,
      label: "ACTIVE OPERATORS DEPLOYED",
      endValue: 1894204,
      suffix: "",
    },
    {
      icon: <Flame className="w-6 h-6 text-brand-yellow" />,
      label: "TOTAL BREACH OPERATIONS",
      endValue: 32491902,
      suffix: "+",
    },
    {
      icon: <Trophy className="w-6 h-6 text-brand-yellow" />,
      label: "CHAMPIONSHIP CUPS WON",
      endValue: 1450,
      suffix: "",
    },
  ];

  return (
    <section id="stats" className="relative z-10 py-20 bg-brand-charcoal border-y border-brand-border/60 noise-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-mono text-xs text-brand-yellow font-bold uppercase tracking-widest mb-2">
            OPERATIONAL DATA LOGS
          </h2>
          <h3 className="font-oswald text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
            GLOBAL COMBAT STATS
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ type: "spring", stiffness: 100, damping: 20, delay: idx * 0.1 }}
              className="bg-brand-gray/50 border border-brand-border/80 p-8 rounded-sm relative text-center group overflow-hidden"
            >
              {/* Backglow circle */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-brand-yellow/3 rounded-full blur-[80px] group-hover:bg-brand-yellow/5 transition-all duration-500" />
              
              {/* Corner brackets */}
              <div className="absolute top-2 left-2 w-1.5 h-1.5 border-t border-l border-white/10" />
              <div className="absolute bottom-2 right-2 w-1.5 h-1.5 border-b border-r border-white/10" />

              {/* Icon */}
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-brand-light-gray/40 border border-brand-border/60 rounded-sm group-hover:scale-105 transition-transform duration-300">
                  {stat.icon}
                </div>
              </div>

              {/* Ticking number */}
              <div className="font-oswald text-4xl sm:text-5xl font-black text-white leading-none tracking-wide mb-2 select-none">
                <Counter endValue={stat.endValue} />
                <span className="text-brand-yellow">{stat.suffix}</span>
              </div>

              {/* Label */}
              <div className="font-mono text-[9px] text-gray-400 font-bold uppercase tracking-widest border-t border-brand-border/40 pt-4 mt-2 max-w-[200px] mx-auto">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
