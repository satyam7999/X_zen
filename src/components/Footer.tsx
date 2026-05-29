"use client";

import React from "react";
import { Shield, MessageSquare, HelpCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-brand-dark border-t border-brand-border py-16 z-20 overflow-hidden">
      {/* Subtle bottom glows */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-[600px] h-[150px] bg-brand-yellow/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-6 border-b border-brand-border/40 pb-12">
          
          {/* Logo & Desc */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-brand-yellow/10 border border-brand-yellow/30 flex items-center justify-center hud-clip">
                <Shield className="w-4 h-4 text-brand-yellow" />
              </div>
              <span className="font-oswald text-lg tracking-widest font-bold text-white">
                X<span className="text-brand-yellow font-light">_ZEN</span>
              </span>
            </div>
            <p className="text-xs text-gray-500 max-w-sm font-mono uppercase tracking-wider leading-relaxed">
              THIS LANDING PAGE IS DESIGNED AS AN EXTREMELY IMMERSIVE HIGH-END CONCEPT DEMONSTRATION INITIATED BY ANTIGRAVITY. ALL RIGHTS OF ORIGINAL RAINBOW SIX SIEGE MARKS BELONG TO UBISOFT ENTERTAINMENT.
            </p>
          </div>

          {/* Links 1 */}
          <div>
            <h4 className="font-oswald text-xs tracking-widest text-brand-yellow font-bold uppercase mb-4">
              TACTICAL INTEL
            </h4>
            <ul className="space-y-2 font-mono text-[10px] uppercase tracking-wider text-gray-400">
              <li>
                <a href="#home" className="hover:text-white transition-colors">SECURE COMMAND</a>
              </li>
              <li>
                <a href="#features" className="hover:text-white transition-colors">OPERATIONS OVERVIEW</a>
              </li>
              <li>
                <a href="#beta" className="hover:text-white transition-colors">BETA PROTOCOLS</a>
              </li>
              <li>
                <a href="#tournament" className="hover:text-white transition-colors">SIEGE TOURNAMENT</a>
              </li>
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h4 className="font-oswald text-xs tracking-widest text-brand-yellow font-bold uppercase mb-4">
              SYSTEM CHANNELS
            </h4>
            <div className="flex space-x-4 mb-4">
              {[
                { icon: <MessageSquare className="w-4 h-4" />, name: "Discord", link: "#" },
                {
                  icon: (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  ),
                  name: "Twitter",
                  link: "#",
                },
                {
                  icon: (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.518 3.5 12 3.5 12 3.5s-7.518 0-9.388.553a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11C4.482 20.5 12 20.5 12 20.5s7.518 0 9.388-.553a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  ),
                  name: "YouTube",
                  link: "#",
                },
                { icon: <HelpCircle className="w-4 h-4" />, name: "Support", link: "#" },
              ].map((item, idx) => (
                <a
                  key={idx}
                  href={item.link}
                  className="w-8 h-8 rounded-sm bg-brand-gray border border-brand-border flex items-center justify-center text-gray-400 hover:text-brand-yellow hover:border-brand-yellow/40 transition-all"
                  title={item.name}
                >
                  {item.icon}
                </a>
              ))}
            </div>
            <div className="font-mono text-[9px] text-gray-500 uppercase tracking-widest">
              STATUS: <span className="text-green-500 font-bold">ALL_SYSTEMS_GO</span>
            </div>
          </div>
        </div>

        {/* Bottom copyright details */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[10px] font-mono text-gray-500 tracking-wider">
          <div className="uppercase mb-4 sm:mb-0">
            © 2026 X_ZEN TACTICAL GROUP. ALL MARKS CLASSIFIED.
          </div>
          <div className="flex space-x-6 uppercase">
            <a href="#privacy" className="hover:text-gray-300 transition-colors">PRIVACY POLICY</a>
            <a href="#terms" className="hover:text-gray-300 transition-colors">TERMS OF USE</a>
            <a href="#cookies" className="hover:text-gray-300 transition-colors">COOKIE METRICS</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
