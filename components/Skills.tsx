"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Cpu, BarChart3, Bot, Megaphone, CheckCircle2, Sparkles } from "lucide-react";
import { useSound } from "./SoundContext";

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<number>(0);
  const { playHoverSound, playClickSound } = useSound();

  const skillCategories = [
    {
      id: "data-bi",
      label: "Data & BI",
      icon: BarChart3,
      badgeColor: "border-cyber-cyan text-cyber-cyan bg-cyber-cyan/10",
      description: "Data visualization, dashboard design, transformations, and executive reporting.",
      skills: [
        { name: "Power BI", level: 92, tag: "Deloitte / Projects" },
        { name: "Tableau", level: 88, tag: "BI Dashboards" },
        { name: "SQL", level: 85, tag: "Database Analytics" },
        { name: "Excel (Advanced)", level: 95, tag: "Pivot Tables & Modeling" },
        { name: "Data Cleaning & Prep", level: 90, tag: "ETL & Transformation" },
        { name: "KPI Tracking", level: 88, tag: "Business Intelligence" },
      ],
    },
    {
      id: "programming",
      label: "Programming & CS",
      icon: Cpu,
      badgeColor: "border-cyber-purple text-cyber-purple bg-cyber-purple/10",
      description: "Core algorithms, data structures, backend scripts, and software logic.",
      skills: [
        { name: "Python", level: 90, tag: "Coding Samurai / Scripts" },
        { name: "C++", level: 85, tag: "LGU Core Systems" },
        { name: "Data Structures", level: 88, tag: "Algorithms & Optimization" },
        { name: "Logic & Algorithms", level: 86, tag: "Problem Solving" },
        { name: "JavaScript / Web", level: 80, tag: "Digital Interfaces" },
        { name: "Git & Version Control", level: 85, tag: "Code Repositories" },
      ],
    },
    {
      id: "ai-automation",
      label: "AI & Automation",
      icon: Bot,
      badgeColor: "border-cyber-magenta text-cyber-magenta bg-cyber-magenta/10",
      description: "AI botpress automation, intelligent workflows, and digital system integration.",
      skills: [
        { name: "Botpress", level: 92, tag: "Conversational AI" },
        { name: "AI Chatbots", level: 90, tag: "Automated Workflows" },
        { name: "Digital Systems", level: 88, tag: "Laizo Sync Architecture" },
        { name: "Process Automation", level: 85, tag: "System Efficiency" },
        { name: "Data Pipeline Automation", level: 82, tag: "Analytics Flow" },
      ],
    },
    {
      id: "strategy",
      label: "Digital Strategy & CRM",
      icon: Megaphone,
      badgeColor: "border-blue-400 text-blue-400 bg-blue-400/10",
      description: "Client CRM management, social media growth, and communication tactics.",
      skills: [
        { name: "CRM Tools", level: 90, tag: "SS Solutions" },
        { name: "Social Media Strategy", level: 88, tag: "Digital Growth" },
        { name: "Content Creation", level: 85, tag: "Brand Engagement" },
        { name: "Objection Handling", level: 92, tag: "Client Strategy" },
        { name: "Data Storytelling", level: 90, tag: "Executive Pitching" },
      ],
    },
  ];

  return (
    <section id="skills" className="relative py-24 bg-cyber-dark/40 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-cyber-purple/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan text-xs font-mono">
            <Cpu className="w-3.5 h-3.5" />
            <span>TECH STACK & COMPETENCIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Engineered for{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-magenta">
              High Performance.
            </span>
          </h2>
          <p className="text-gray-400 text-sm max-w-xl">
            A comprehensive matrix of technical skills, business intelligence tools, and automation frameworks extracted from verified work history.
          </p>
        </div>

        {/* Category Tabs Header */}
        <div className="flex justify-center mb-10 overflow-x-auto pb-2 scrollbar-none">
          <div className="inline-flex p-1.5 rounded-2xl glass-panel border border-white/10 space-x-2">
            {skillCategories.map((cat, idx) => {
              const Icon = cat.icon;
              const isActive = activeTab === idx;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    playClickSound();
                    setActiveTab(idx);
                  }}
                  onMouseEnter={playHoverSound}
                  className={`flex items-center space-x-2 px-4 sm:px-5 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-cyber-cyan/20 to-cyber-purple/20 text-white border border-cyber-cyan/50 shadow-lg shadow-cyber-cyan/10"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-cyber-cyan" : "text-gray-400"}`} />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Skill Category View */}
        <div className="space-y-6">
          <div className="text-center max-w-lg mx-auto mb-6">
            <p className="text-xs font-mono text-gray-400">
              {skillCategories[activeTab].description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {skillCategories[activeTab].skills.map((skill, idx) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.9, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                onMouseEnter={playHoverSound}
                className="glass-panel p-5 rounded-2xl border border-white/10 hover:border-cyber-cyan/50 glass-panel-hover group relative overflow-hidden"
              >
                {/* Top Skill Row */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-cyber-cyan" />
                    <h3 className="font-bold text-sm text-white group-hover:text-cyber-cyan transition-colors">
                      {skill.name}
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded border bg-white/5 border-white/10 text-gray-300">
                    {skill.tag}
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-[11px] font-mono text-gray-400">
                    <span>Proficiency</span>
                    <span className="text-cyber-cyan font-bold">{skill.level}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden p-0.5 border border-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: idx * 0.1 }}
                      className="h-full rounded-full bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-magenta"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
