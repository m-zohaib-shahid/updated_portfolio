"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Sparkles, ArrowRight, Download, Terminal, Database, Cpu, BarChart3, Bot, Globe, ShieldCheck } from "lucide-react";
import { useSound } from "./SoundContext";

interface HeroProps {
  onOpenTerminal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenTerminal }) => {
  const { playHoverSound, playClickSound } = useSound();
  const [isMobile, setIsMobile] = useState(false);

  // Mouse Parallax & Magnetism Setup
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Parallax offsets for floating anti-gravity elements
  const floatNode1X = useTransform(smoothX, [-500, 500], [-25, 25]);
  const floatNode1Y = useTransform(smoothY, [-500, 500], [-25, 25]);

  const floatNode2X = useTransform(smoothX, [-500, 500], [30, -30]);
  const floatNode2Y = useTransform(smoothY, [-500, 500], [20, -20]);

  const floatNode3X = useTransform(smoothX, [-500, 500], [-35, 35]);
  const floatNode3Y = useTransform(smoothY, [-500, 500], [35, -35]);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);

    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = e.clientX - innerWidth / 2;
      const y = e.clientY - innerHeight / 2;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("resize", checkMobile);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseX, mouseY]);

  return (
    <section className="relative min-h-screen pt-28 sm:pt-36 pb-20 flex items-center justify-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTA */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6 text-left">
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan text-xs font-mono"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-cyan opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyber-cyan"></span>
              </span>
              <span>Available for Software Engineering & Data Analytics Roles</span>
            </motion.div>

            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-3"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
                Bridging Tech & Strategy with{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-magenta animate-pulse-glow">
                  Anti-Gravity Intelligence.
                </span>
              </h1>
              <p className="text-gray-300 text-base sm:text-lg max-w-2xl leading-relaxed">
                Hi, I&apos;m <span className="text-white font-semibold underline decoration-cyber-cyan/50">Zohaib Shahid</span>. Computer Science Student at Lahore Garrison University, former Data Analyst Intern at <span className="text-cyber-cyan font-medium">Deloitte</span>, and Founder at <span className="text-cyber-purple font-medium">Laizo Sync</span>.
              </p>
            </motion.div>

            {/* Quick Metrics Bar */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-3 gap-3 sm:gap-4 w-full max-w-xl py-3 border-y border-white/10"
            >
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-bold font-mono text-cyber-cyan">Deloitte</span>
                <span className="text-[11px] text-gray-400 font-mono">Data Analyst Intern</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-bold font-mono text-cyber-purple">Founder</span>
                <span className="text-[11px] text-gray-400 font-mono">Laizo Sync</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-bold font-mono text-cyber-magenta">BSCS</span>
                <span className="text-[11px] text-gray-400 font-mono">LGU &apos;27</span>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto"
            >
              <a
                href="#projects"
                onMouseEnter={playHoverSound}
                onClick={playClickSound}
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyber-cyan to-cyber-blue text-black font-bold text-sm shadow-lg shadow-cyber-cyan/25 hover:shadow-cyber-cyan/50 hover:scale-105 transition-all"
              >
                <span>View Featured Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                onMouseEnter={playHoverSound}
                onClick={playClickSound}
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl glass-panel text-white font-semibold text-sm hover:border-cyber-cyan/50 hover:bg-white/10 transition-all"
              >
                <span>Get In Touch</span>
              </a>

              <button
                onClick={() => {
                  playClickSound();
                  onOpenTerminal();
                }}
                onMouseEnter={playHoverSound}
                className="inline-flex items-center space-x-2 px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-cyber-cyan hover:bg-cyber-cyan/10 font-mono text-xs transition-all"
              >
                <Terminal className="w-4 h-4 text-cyber-cyan" />
                <span>Cmd Palette</span>
              </button>
            </motion.div>
          </div>

          {/* Right Column: Hero Image with Aura & Anti-Gravity Floating 3D Nodes */}
          <div className="lg:col-span-5 relative flex justify-center items-center mt-6 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, type: "spring", damping: 20 }}
              className="relative w-72 sm:w-80 lg:w-96 aspect-[3/4] max-w-full flex items-center justify-center"
            >
              {/* Outer Orbit Light Ring */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-cyber-cyan via-cyber-purple to-cyber-magenta opacity-30 blur-2xl animate-pulse-glow" />

              {/* Glowing Background Frame */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-cyber-cyan via-cyber-purple to-cyber-magenta p-0.5 opacity-80 shadow-2xl shadow-cyber-cyan/30">
                <div className="w-full h-full bg-[#050811] rounded-[23px]" />
              </div>

              {/* Main Photo Asset */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden glass-panel p-2 flex items-end justify-center">
                <Image
                  src="/me-photo.png"
                  alt="Zohaib Shahid - Senior Portfolio Hero Photo"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top rounded-2xl hero-image-aura hover:scale-105 transition-transform duration-700"
                />

                {/* Subtle Image Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050811] via-transparent to-transparent opacity-80" />

                {/* Bottom Overlay Badge on Photo */}
                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl glass-panel border border-white/20 flex items-center justify-between z-20">
                  <div className="flex items-center space-x-2">
                    <ShieldCheck className="w-4 h-4 text-cyber-cyan" />
                    <span className="text-xs font-mono font-medium text-white">Deloitte Certified</span>
                  </div>
                  <span className="text-[10px] font-mono text-cyber-cyan bg-cyber-cyan/10 px-2 py-0.5 rounded border border-cyber-cyan/30">
                    Verified
                  </span>
                </div>
              </div>

              {/* FLOATING 3D ANTI-GRAVITY NODES (React to Mouse Magnetism & Parallax) */}
              
              {/* Floating Node 1: Power BI & Data Analytics (Top-Right) */}
              <motion.div
                style={{ x: floatNode1X, y: floatNode1Y }}
                animate={{
                  y: isMobile ? 0 : [-8, 8, -8],
                  rotate: isMobile ? 0 : [-2, 2, -2],
                }}
                transition={{
                  y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                  rotate: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                }}
                className="absolute -top-6 -right-6 sm:-right-8 z-30 p-3 rounded-2xl glass-panel border border-cyber-cyan/40 shadow-xl shadow-cyber-cyan/20 flex items-center space-x-2 bg-[#090e1c]/90 hidden sm:flex"
              >
                <div className="p-2 rounded-xl bg-cyber-cyan/20 text-cyber-cyan">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <div className="flex flex-col pr-1">
                  <span className="text-xs font-bold text-white">Power BI & SQL</span>
                  <span className="text-[10px] font-mono text-cyber-cyan">Business Intelligence</span>
                </div>
              </motion.div>

              {/* Floating Node 2: Python & C++ Systems (Bottom-Left) */}
              <motion.div
                style={{ x: floatNode2X, y: floatNode2Y }}
                animate={{
                  y: isMobile ? 0 : [10, -10, 10],
                  rotate: isMobile ? 0 : [3, -3, 3],
                }}
                transition={{
                  y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                  rotate: { duration: 7, repeat: Infinity, ease: "easeInOut" },
                }}
                className="absolute -bottom-6 -left-6 sm:-left-8 z-30 p-3 rounded-2xl glass-panel border border-cyber-purple/40 shadow-xl shadow-cyber-purple/20 flex items-center space-x-2 bg-[#090e1c]/90 hidden sm:flex"
              >
                <div className="p-2 rounded-xl bg-cyber-purple/20 text-cyber-purple">
                  <Cpu className="w-5 h-5" />
                </div>
                <div className="flex flex-col pr-1">
                  <span className="text-xs font-bold text-white">Python & C++</span>
                  <span className="text-[10px] font-mono text-cyber-purple">Data Structures</span>
                </div>
              </motion.div>

              {/* Floating Node 3: AI & Botpress (Top-Left) */}
              <motion.div
                style={{ x: floatNode3X, y: floatNode3Y }}
                animate={{
                  y: isMobile ? 0 : [-12, 12, -12],
                  rotate: isMobile ? 0 : [-4, 4, -4],
                }}
                transition={{
                  y: { duration: 7, repeat: Infinity, ease: "easeInOut" },
                  rotate: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                }}
                className="absolute top-1/3 -left-10 sm:-left-12 z-30 p-2.5 rounded-2xl glass-panel border border-cyber-magenta/40 shadow-xl shadow-cyber-magenta/20 flex items-center space-x-2 bg-[#090e1c]/90 hidden md:flex"
              >
                <div className="p-1.5 rounded-xl bg-cyber-magenta/20 text-cyber-magenta">
                  <Bot className="w-4 h-4" />
                </div>
                <span className="text-xs font-mono text-white font-medium pr-1">Botpress & Automation</span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
