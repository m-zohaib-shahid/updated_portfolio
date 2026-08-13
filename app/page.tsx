"use client";

import React, { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Education } from "@/components/Education";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { TerminalModal } from "@/components/TerminalModal";

export default function Home() {
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  // Global keydown listener for Ctrl+K / Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsTerminalOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setIsTerminalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <main className="relative min-h-screen bg-[#030509] text-gray-100 overflow-x-hidden selection:bg-cyber-cyan selection:text-black">
      {/* Navigation Header */}
      <Navbar onOpenTerminal={() => setIsTerminalOpen(true)} />

      {/* Hero Section */}
      <Hero onOpenTerminal={() => setIsTerminalOpen(true)} />

      {/* About Me Section */}
      <About />

      {/* Skills & Tech Matrix */}
      <Skills />

      {/* Experience Vertical Cyber Timeline */}
      <Experience />

      {/* Glassmorphism Projects Showcase */}
      <Projects />

      {/* Education & Industry Credentials */}
      <Education />

      {/* Interactive Cyber Contact Section */}
      <Contact />

      {/* Footer */}
      <Footer />

      {/* Terminal Palette Modal */}
      <TerminalModal
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
      />
    </main>
  );
}
