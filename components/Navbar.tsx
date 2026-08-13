"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Volume2, VolumeX, Menu, X, Sparkles, Cpu, Award } from "lucide-react";
import { useSound } from "./SoundContext";

interface NavbarProps {
  onOpenTerminal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenTerminal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isMuted, toggleMute, playHoverSound, playClickSound } = useSound();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 pt-4 transition-all duration-300">
      <div
        className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 ${
          isScrolled
            ? "glass-panel py-3 px-5 border border-white/10 shadow-2xl shadow-cyber-cyan/5"
            : "bg-transparent py-4 px-4"
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#"
            onMouseEnter={playHoverSound}
            onClick={playClickSound}
            className="flex items-center space-x-3 group"
          >
            <div className="relative w-9 h-9 rounded-xl bg-gradient-to-tr from-cyber-cyan via-cyber-purple to-cyber-magenta p-0.5 shadow-lg shadow-cyber-cyan/30 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#070b14] rounded-[10px] flex items-center justify-center">
                <Cpu className="w-5 h-5 text-cyber-cyan group-hover:rotate-180 transition-transform duration-700" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-sm sm:text-base tracking-wider text-white flex items-center gap-1.5">
                ZOHAIB SHAHID
                <span className="text-[10px] font-mono text-cyber-cyan bg-cyber-cyan/10 px-1.5 py-0.5 rounded border border-cyber-cyan/30">
                  v2.6
                </span>
              </span>
              <span className="text-[10px] font-mono text-gray-400 tracking-widest uppercase">
                Founder @ Laizo Sync
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2 bg-white/5 p-1.5 rounded-full border border-white/10">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onMouseEnter={playHoverSound}
                onClick={playClickSound}
                className="px-4 py-1.5 text-xs font-medium text-gray-300 hover:text-white rounded-full hover:bg-white/10 transition-all hover:shadow-sm"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Actions: Terminal Trigger & Audio Mute Toggle */}
          <div className="hidden sm:flex items-center space-x-3">
            {/* Terminal Palette Button */}
            <button
              onClick={() => {
                playClickSound();
                onOpenTerminal();
              }}
              onMouseEnter={playHoverSound}
              className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-cyber-cyan/10 border border-white/10 hover:border-cyber-cyan/40 text-xs font-mono text-gray-300 hover:text-cyber-cyan transition-all"
              title="Launch Terminal Palette (Ctrl+K)"
            >
              <Terminal className="w-3.5 h-3.5 text-cyber-cyan" />
              <span className="hidden lg:inline">Terminal</span>
              <span className="bg-white/10 text-[10px] px-1.5 py-0.5 rounded text-gray-400">Ctrl+K</span>
            </button>

            {/* Audio Toggle Button */}
            <button
              onClick={() => {
                playClickSound();
                toggleMute();
              }}
              onMouseEnter={playHoverSound}
              className={`p-2 rounded-xl border transition-all ${
                isMuted
                  ? "bg-white/5 border-white/10 text-gray-400 hover:text-white"
                  : "bg-cyber-cyan/10 border-cyber-cyan/30 text-cyber-cyan shadow-sm shadow-cyber-cyan/20"
              }`}
              title={isMuted ? "Unmute Cyber Audio" : "Mute Cyber Audio"}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>

          {/* Mobile Actions & Menu Toggle */}
          <div className="flex sm:hidden items-center space-x-2">
            <button
              onClick={() => {
                playClickSound();
                onOpenTerminal();
              }}
              className="p-2 rounded-xl bg-white/5 border border-white/10 text-cyber-cyan"
            >
              <Terminal className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                playClickSound();
                toggleMute();
              }}
              className="p-2 rounded-xl bg-white/5 border border-white/10 text-gray-300"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <button
              onClick={() => {
                playClickSound();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="p-2 rounded-xl bg-white/5 border border-white/10 text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Glass Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="sm:hidden max-w-7xl mx-auto mt-2 rounded-2xl glass-panel border border-white/10 overflow-hidden"
          >
            <div className="p-4 flex flex-col space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => {
                    playClickSound();
                    setMobileMenuOpen(false);
                  }}
                  className="px-4 py-2.5 rounded-xl text-sm text-gray-200 hover:text-white hover:bg-white/10 transition-colors flex items-center justify-between"
                >
                  {item.label}
                  <Sparkles className="w-3.5 h-3.5 text-cyber-cyan opacity-60" />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
