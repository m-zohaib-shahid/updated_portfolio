"use client";

import React, { useState, useEffect } from "react";
import { Cpu, Terminal, ArrowUp, Linkedin, Mail } from "lucide-react";
import { useSound } from "./SoundContext";

export const Footer: React.FC = () => {
  const [time, setTime] = useState("");
  const { playHoverSound, playClickSound } = useSound();

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTime(now.toUTCString().split(" ")[4] + " UTC");
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const scrollToTop = () => {
    playClickSound();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#030509] border-t border-white/10 pt-12 pb-8 overflow-hidden z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/10">
          
          {/* Brand */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyber-cyan via-cyber-purple to-cyber-magenta p-0.5">
              <div className="w-full h-full bg-[#070b14] rounded-[10px] flex items-center justify-center">
                <Cpu className="w-4 h-4 text-cyber-cyan" />
              </div>
            </div>
            <div>
              <span className="font-bold text-sm text-white tracking-wider">ZOHAIB SHAHID</span>
              <span className="text-[10px] font-mono text-gray-400 block">Founder @ Laizo Sync</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-gray-400">
            <a href="#about" onMouseEnter={playHoverSound} className="hover:text-cyber-cyan transition-colors">About</a>
            <a href="#skills" onMouseEnter={playHoverSound} className="hover:text-cyber-cyan transition-colors">Skills</a>
            <a href="#experience" onMouseEnter={playHoverSound} className="hover:text-cyber-cyan transition-colors">Experience</a>
            <a href="#projects" onMouseEnter={playHoverSound} className="hover:text-cyber-cyan transition-colors">Projects</a>
            <a href="#education" onMouseEnter={playHoverSound} className="hover:text-cyber-cyan transition-colors">Academics</a>
            <a href="#contact" onMouseEnter={playHoverSound} className="hover:text-cyber-cyan transition-colors">Contact</a>
          </div>

          {/* Live UTC Clock & Back to Top */}
          <div className="flex items-center space-x-4">
            <span className="text-[11px] font-mono text-cyber-cyan bg-cyber-cyan/10 px-3 py-1 rounded-full border border-cyber-cyan/30">
              {time || "00:00:00 UTC"}
            </span>

            <button
              onClick={scrollToTop}
              onMouseEnter={playHoverSound}
              className="p-2 rounded-xl bg-white/5 border border-white/10 hover:border-cyber-cyan/40 text-gray-400 hover:text-white transition-all"
              title="Scroll to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Sub Footer */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-gray-400 gap-2">
          <span>&copy; {new Date().getFullYear()} Zohaib Shahid. All rights reserved.</span>
          <span className="flex items-center gap-1 text-gray-400">
            Anti-Gravity AI Cyber Architecture // Built with Next.js & Framer Motion
          </span>
        </div>
      </div>
    </footer>
  );
};
