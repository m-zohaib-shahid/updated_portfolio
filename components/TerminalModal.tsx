"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal as TerminalIcon, X, CornerDownLeft, Sparkles } from "lucide-react";
import { useSound } from "./SoundContext";

interface TerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TerminalModal: React.FC<TerminalModalProps> = ({ isOpen, onClose }) => {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<Array<{ command?: string; text: string; type?: "input" | "output" | "system" }>>([
    { text: "=== ZOHAIB SHAHID AI TERMINAL v2.6.0 ===", type: "system" },
    { text: "Type 'help' for a list of available commands, or 'skills' / 'experience' to inspect resume data.", type: "output" },
  ]);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const { playTerminalSound, playHoverSound, playClickSound } = useSound();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    playTerminalSound();

    const newHistory = [...history, { text: `> ${input}`, type: "input" as const }];

    switch (cmd) {
      case "help":
        newHistory.push({
          text: `AVAILABLE COMMANDS:
  - bio          : Quick summary & background about Zohaib Shahid
  - skills       : List technical stack (Data Analytics, Python, Power BI, C++)
  - experience   : Career history (Laizo Sync, Coding Samurai, Deloitte, SS Solutions)
  - deloitte     : Inspect Deloitte Australia Data Analytics internship details
  - laizo        : Founder role @ Laizo Sync
  - contact      : Phone, email, LinkedIn & portfolio links
  - clear        : Clear terminal output screen
  - exit         : Close terminal drawer`,
          type: "output",
        });
        break;

      case "bio":
        newHistory.push({
          text: `[ZOHAIB SHAHID]
Software Engineer | Data Analytics & BI | Founder @ Laizo Sync
Location: Lahore, Punjab, Pakistan
Education: BSCS @ Lahore Garrison University (2023 - 2027)
Summary: Specializing in transforming raw data into business intelligence, building automation software, and delivering actionable insights.`,
          type: "output",
        });
        break;

      case "skills":
        newHistory.push({
          text: `TECHNICAL STACK & COMPETENCIES:
• Programming & Data: Python, C++, SQL, Data Structures & Algorithms
• Data BI & Analytics: Power BI, Tableau, Excel, KPI Tracking, Reporting
• AI & Automation: Botpress, Chatbots, Digital Automation Systems
• Business & CRM: Social Media Strategy, Content Creation, CRM Management`,
          type: "output",
        });
        break;

      case "experience":
        newHistory.push({
          text: `CAREER TIMELINE:
1. Founder & Software Engineer @ Laizo Sync (Current)
2. Python Developer @ Coding Samurai (Sep 2025 - Oct 2025)
3. Data Analyst Intern @ Deloitte Australia (Jun 2025 - Aug 2025)
4. Salesperson @ SS Solutions (Oct 2024 - Jan 2025)`,
          type: "output",
        });
        break;

      case "deloitte":
        newHistory.push({
          text: `DELOITTE AUSTRALIA - DATA ANALYST INTERN:
• Conducted data cleaning, transformation, and analysis to derive actionable insights.
• Developed interactive dashboards & business intelligence reports with Power BI & Tableau.
• Certified in Deloitte Australia Data Analytics Simulation via Forage.`,
          type: "output",
        });
        break;

      case "laizo":
        newHistory.push({
          text: `LAIZO SYNC:
Founder & Tech Lead building digital automation tools, AI systems, and modern software solutions for scaling digital growth.`,
          type: "output",
        });
        break;

      case "contact":
        newHistory.push({
          text: `CONTACT & DIRECT LINKS:
• Email    : shahidzohaib901@gmail.com
• Phone    : +92 309 2235979
• LinkedIn : linkedin.com/in/zohaib-shahid-8a2982327
• Address  : House E-702/c block street no 5 ali park bedian road lahore cantt`,
          type: "output",
        });
        break;

      case "clear":
        setHistory([]);
        setInput("");
        return;

      case "exit":
        onClose();
        setInput("");
        return;

      default:
        newHistory.push({
          text: `Command not recognized: '${input}'. Type 'help' for available commands.`,
          type: "output",
        });
        break;
    }

    setHistory(newHistory);
    setInput("");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-md">
          {/* Backdrop click close */}
          <div className="absolute inset-0" onClick={onClose} />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-3xl rounded-xl border border-cyber-cyan/30 bg-[#070b14]/95 shadow-2xl shadow-cyber-cyan/10 overflow-hidden z-10"
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#0d1527] border-b border-cyber-cyan/20">
              <div className="flex items-center space-x-2">
                <div className="flex space-x-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80 cursor-pointer" onClick={onClose} />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <span className="text-xs font-mono text-cyber-cyan/80 flex items-center gap-1.5 pl-2">
                  <TerminalIcon className="w-3.5 h-3.5" />
                  zohaib@anti-gravity-shell:~
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-gray-400 bg-white/5 px-2 py-0.5 rounded border border-white/10 hidden sm:inline">
                  ESC to exit
                </span>
                <button
                  onClick={() => {
                    playClickSound();
                    onClose();
                  }}
                  onMouseEnter={playHoverSound}
                  className="text-gray-400 hover:text-white p-1 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Terminal Body */}
            <div className="p-4 sm:p-6 font-mono text-xs sm:text-sm h-80 sm:h-96 overflow-y-auto space-y-3 bg-[#050811]/90">
              {history.map((item, idx) => (
                <div
                  key={idx}
                  className={`${
                    item.type === "input"
                      ? "text-cyber-cyan font-semibold"
                      : item.type === "system"
                      ? "text-cyber-purple font-bold"
                      : "text-gray-300 whitespace-pre-wrap leading-relaxed"
                  }`}
                >
                  {item.text}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Terminal Input Bar */}
            <form onSubmit={handleCommand} className="flex items-center px-4 py-3 bg-[#0a1120] border-t border-cyber-cyan/20">
              <span className="text-cyber-cyan font-mono mr-2 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-cyber-magenta animate-pulse" />
                &gt;
              </span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type command ('help', 'skills', 'experience', 'deloitte')..."
                className="w-full bg-transparent text-gray-100 font-mono text-xs sm:text-sm focus:outline-none placeholder-gray-500"
              />
              <button
                type="submit"
                className="ml-2 text-cyber-cyan hover:text-white p-1 transition-colors"
              >
                <CornerDownLeft className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
