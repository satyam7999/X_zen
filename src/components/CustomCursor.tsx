"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState<"pointer" | "crosshair" | "text" | null>(null);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 40, stiffness: 400, mass: 0.4 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  // Hook declarations MUST be at the top level of the component (not conditionally after early returns)
  const dotSpringX = useSpring(cursorX, { damping: 50, stiffness: 500, mass: 0.1 });
  const dotSpringY = useSpring(cursorY, { damping: 50, stiffness: 500, mass: 0.1 });

  useEffect(() => {
    // Disable on touch devices
    const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    // Avoid synchronous setState in effect by scheduling it
    const timer = setTimeout(() => {
      setVisible(true);
    }, 0);

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const parentLink = target.closest("a, button, input, select, textarea");
      const crosshairElement = target.closest('[data-cursor="crosshair"]');
      const pointerElement = target.closest('[data-cursor="pointer"]');

      if (parentLink || pointerElement) {
        setHovered("pointer");
      } else if (crosshairElement) {
        setHovered("crosshair");
      } else {
        setHovered(null);
      }
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [cursorX, cursorY]);

  if (!visible) return null;

  return (
    <>
      {/* 1. Main outer ring cursor */}
      <motion.div
        className={`fixed top-0 left-0 w-8 h-8 rounded-full border pointer-events-none z-50 transition-colors duration-300 ${
          hovered === "pointer"
            ? "border-brand-yellow bg-brand-yellow/10"
            : hovered === "crosshair"
            ? "border-red-500 w-10 h-10 -translate-x-1 -translate-y-1"
            : "border-white/40"
        }`}
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
      >
        {/* Custom inner marks for crosshair look */}
        {hovered === "crosshair" && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[2px] h-[6px] bg-red-500 absolute top-0" />
            <div className="w-[2px] h-[6px] bg-red-500 absolute bottom-0" />
            <div className="w-[6px] h-[2px] bg-red-500 absolute left-0" />
            <div className="w-[6px] h-[2px] bg-red-500 absolute right-0" />
          </div>
        )}
      </motion.div>

      {/* 2. Central dot cursor */}
      <motion.div
        className={`fixed top-0 left-0 w-1.5 h-1.5 rounded-full pointer-events-none z-50 transition-colors duration-300 ${
          hovered === "pointer"
            ? "bg-brand-yellow"
            : hovered === "crosshair"
            ? "bg-red-500 w-1 h-1 translate-x-1 translate-y-1"
            : "bg-white"
        }`}
        style={{
          x: dotSpringX,
          y: dotSpringY,
          marginLeft: "12px",
          marginTop: "12px",
        }}
      />
    </>
  );
}
