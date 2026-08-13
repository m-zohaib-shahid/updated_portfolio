"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { FolderGit2, ExternalLink, BarChart3, Bot, Database, Cpu, Sparkles, Layers, ArrowUpRight } from "lucide-react";
import { useSound } from "./SoundContext";

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState<string>("all");
  const { playHoverSound, playClickSound } = useSound();

  const projectsData = [
    {
      id: "deloitte-analytics",
      title: "Deloitte Australia Data Analytics Simulation",
      category: "analytics",
      role: "Data Analyst",
      badge: "Deloitte Australia",
      description: "End-to-end business intelligence simulation involving data cleaning, transformation, telemetry modeling, and Power BI / Tableau dashboard visualization for client strategy.",
      tags: ["Power BI", "Tableau", "SQL", "Excel", "Data Visualization", "ETL"],
      metrics: "Actionable BI Insights",
      gradient: "from-cyber-cyan to-blue-600",
      icon: BarChart3,
    },
    {
      id: "laizo-botpress",
      title: "Laizo Sync AI Botpress Automation Engine",
      category: "ai",
      role: "Lead Architect",
      badge: "Laizo Sync",
      description: "Smart conversational AI engine built with Botpress for automated client lead qualification, CRM synchronization, and interactive workflow execution.",
      tags: ["Botpress", "Python", "AI Workflows", "API Integration", "Automation"],
      metrics: "24/7 Intelligent Automation",
      gradient: "from-cyber-purple to-pink-600",
      icon: Bot,
    },
    {
      id: "python-analytics",
      title: "Python Data Processing & Analytics Toolkit",
      category: "development",
      role: "Python Developer",
      badge: "Coding Samurai",
      description: "Modular Python analytical toolkit designed for data cleaning, automated statistical reporting, file transformation, and algorithmic optimizations.",
      tags: ["Python", "Pandas", "Data Cleaning", "Algorithms", "Automation"],
      metrics: "High Speed Processing",
      gradient: "from-cyber-magenta to-purple-600",
      icon: Cpu,
    },
    {
      id: "sales-crm-analytics",
      title: "Commercial CRM & Lead Intelligence Dashboard",
      category: "analytics",
      role: "CRM Strategist",
      badge: "SS Solutions",
      description: "Data-driven customer relationship dashboard tracking call conversion efficiency, sales target milestones, and lead pipeline progression.",
      tags: ["Excel Analytics", "CRM Tools", "KPI Tracking", "Sales Strategy"],
      metrics: "Exceeded Target Milestones",
      gradient: "from-blue-500 to-cyber-cyan",
      icon: Database,
    },
  ];

  const filteredProjects = filter === "all" ? projectsData : projectsData.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative py-24 bg-cyber-dark/40 overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 w-[600px] h-[600px] bg-cyber-cyan/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan text-xs font-mono">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>PORTFOLIO SHOWCASE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Featured Systems &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-magenta">
              Analytics Projects.
            </span>
          </h2>
          <p className="text-gray-400 text-sm max-w-xl">
            Interactive glassmorphism cards showcasing real-world business intelligence dashboards, AI automation pipelines, and software systems.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-10 overflow-x-auto pb-2">
          <div className="inline-flex p-1.5 rounded-2xl glass-panel border border-white/10 space-x-2">
            {[
              { id: "all", label: "All Projects" },
              { id: "analytics", label: "Data Analytics & BI" },
              { id: "ai", label: "AI & Botpress" },
              { id: "development", label: "Python & Development" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  playClickSound();
                  setFilter(tab.id);
                }}
                onMouseEnter={playHoverSound}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  filter === tab.id
                    ? "bg-cyber-cyan/20 text-white border border-cyber-cyan/50 shadow-md shadow-cyber-cyan/10"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {filteredProjects.map((project, idx) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                onMouseEnter={playHoverSound}
                className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 hover:border-cyber-cyan/50 glass-panel-hover group flex flex-col justify-between relative overflow-hidden"
              >
                {/* Background ambient gradient glow */}
                <div className={`absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl ${project.gradient} opacity-10 rounded-full blur-2xl group-hover:opacity-25 transition-opacity pointer-events-none`} />

                <div>
                  {/* Top Bar */}
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-2xl bg-gradient-to-tr ${project.gradient} text-black font-bold shadow-lg shadow-cyber-cyan/20 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono font-semibold px-3 py-1 rounded-full border border-cyber-cyan/40 bg-cyber-cyan/10 text-cyber-cyan">
                      {project.badge}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-white group-hover:text-cyber-cyan transition-colors mb-2 flex items-center justify-between">
                    <span>{project.title}</span>
                    <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-cyber-cyan group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </h3>

                  <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-5">
                    {project.description}
                  </p>
                </div>

                {/* Footer Meta */}
                <div className="space-y-4 pt-4 border-t border-white/10">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-gray-300"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Highlight Metric */}
                  <div className="flex items-center justify-between text-xs font-mono text-gray-400">
                    <span className="flex items-center gap-1.5 text-cyber-cyan">
                      <Sparkles className="w-3.5 h-3.5" />
                      {project.metrics}
                    </span>
                    <span className="text-gray-400 group-hover:text-white transition-colors">
                      Role: {project.role}
                    </span>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
