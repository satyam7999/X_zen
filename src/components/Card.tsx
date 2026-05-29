"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

interface CardProps {
  variant: "yellow" | "dark";
  title: string;
  subtitle: string;
  ctaText?: string;
  ctaLink?: string;
  className?: string;
  icon?: React.ReactNode;
  children?: React.ReactNode;
}

export default function Card({
  variant,
  title,
  subtitle,
  ctaText,
  ctaLink = "#",
  className = "",
  icon,
  children,
}: CardProps) {
  const isYellow = variant === "yellow";

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 350, damping: 22 }}
      className={`relative p-6 sm:p-8 flex flex-col justify-between select-none hud-clip-right transition-shadow duration-300 noise-bg overflow-hidden ${
        isYellow
          ? "bg-brand-yellow text-black shadow-[0_10px_30px_rgba(255,209,0,0.15)] hover:shadow-[0_15px_45px_rgba(255,209,0,0.35)] border-2 border-brand-yellow"
          : "bg-brand-gray/95 text-white border border-brand-border/80 backdrop-blur-md shadow-[0_12px_35px_rgba(0,0,0,0.6)] hover:shadow-[0_15px_45px_rgba(255,209,0,0.08)] hover:border-brand-yellow/30"
      } ${className}`}
    >
      {/* Dynamic scanlines indicator overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none" />

      <div className="relative z-10">
        {/* Card Header */}
        <div className="flex items-center justify-between mb-4 border-b pb-3 border-current/10">
          <span className="font-mono text-[9px] tracking-widest uppercase opacity-65 font-bold">
            {isYellow ? "CLASSIFIED DIRECTIVE // SECURE" : "SYS_HUD_OPERATIONS_FEED"}
          </span>
          {icon && <span className="opacity-80">{icon}</span>}
        </div>

        {/* Stencil/Bold title */}
        <h3 className="font-oswald text-2xl sm:text-3xl font-black uppercase tracking-tight mb-2 leading-none">
          {title}
        </h3>
        <p className={`text-xs sm:text-sm mb-6 uppercase font-mono tracking-wide leading-relaxed ${isYellow ? "text-black/85 font-medium" : "text-gray-400"}`}>
          {subtitle}
        </p>

        {children && <div className="mb-6 relative z-10">{children}</div>}
      </div>

      {/* Upgraded CTA with animated bottom lines */}
      {ctaText && (
        <a
          href={ctaLink}
          className={`relative z-10 flex items-center space-x-2 w-fit font-oswald text-sm font-bold tracking-wider uppercase py-1.5 transition-all duration-300 group ${
            isYellow
              ? "text-black hover:translate-x-1"
              : "text-brand-yellow hover:text-white hover:translate-x-1"
          }`}
        >
          <span>{ctaText}</span>
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 duration-300" />
          
          {/* Animated line expanding from left to right */}
          <span className={`absolute bottom-0 left-0 w-0 h-[2px] transition-all duration-300 group-hover:w-full ${
            isYellow ? "bg-black" : "bg-brand-yellow"
          }`} />
        </a>
      )}

      {/* Sleek metal corner visual overlays */}
      <div
        className={`absolute bottom-2 right-2 w-2.5 h-2.5 border-r-2 border-b-2 transition-colors duration-300 ${
          isYellow ? "border-black/30" : "border-brand-yellow/30"
        }`}
      />
      <div
        className={`absolute top-2 left-2 w-2 h-2 border-t border-l transition-colors duration-300 ${
          isYellow ? "border-black/10" : "border-white/10"
        }`}
      />
    </motion.div>
  );
}
