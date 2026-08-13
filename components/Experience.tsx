"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, CheckCircle2, ChevronRight, Sparkles, Building2 } from "lucide-react";
import { useSound } from "./SoundContext";

export const Experience: React.FC = () => {
  const { playHoverSound } = useSound();

  const experiences = [
    {
      company: "Laizo Sync",
      role: "Founder & Software Engineer",
      period: "2025 - Present",
      duration: "Current",
      location: "Lahore, Punjab, Pakistan",
      type: "Founding Role",
      badgeColor: "border-cyber-purple text-cyber-purple bg-cyber-purple/10",
      highlights: [
        "Founded Laizo Sync to deliver custom digital systems, AI chatbot automation (Botpress), and software engineering solutions.",
        "Architected end-to-end data workflows and automated digital operations for clients.",
        "Fostered strategic partnerships and led technology stack decisions across Python, C++, and Web technologies.",
      ],
      skills: ["Founding & Leadership", "Botpress AI", "Digital Automation", "Software Architecture"],
    },
    {
      company: "Coding Samurai",
      role: "Python Developer",
      period: "Sep 2025 - Oct 2025",
      duration: "2 months",
      location: "Lucknow, Uttar Pradesh, India",
      type: "Developer Internship",
      badgeColor: "border-cyber-cyan text-cyber-cyan bg-cyber-cyan/10",
      highlights: [
        "Developed Python-based automation scripts and core logic algorithms.",
        "Processed structured datasets and implemented efficient data handling logic.",
        "Refactored codebases to optimize performance and adhere to modern coding standards.",
      ],
      skills: ["Python", "Algorithms", "Automation Scripts", "Data Processing"],
    },
    {
      company: "Deloitte",
      role: "Data Analyst Intern",
      period: "Jun 2025 - Aug 2025",
      duration: "3 months",
      location: "Australia",
      type: "Data Analytics Simulation",
      badgeColor: "border-cyber-magenta text-cyber-magenta bg-cyber-magenta/10",
      highlights: [
        "Conducted thorough data cleaning, transformation, and analysis to derive high-impact actionable insights.",
        "Developed interactive dashboards and executive reports using data visualization tools (Power BI, Tableau, Excel, SQL).",
        "Assisted in major business intelligence initiatives, enhancing data-driven strategic decision-making.",
        "Collaborated with cross-functional teams to deliver client-focused analytical solutions under strict corporate standards.",
      ],
      skills: ["Data Analysis", "Data Visualization", "Power BI", "Tableau", "SQL", "Excel", "Business Intelligence"],
    },
    {
      company: "SS Solutions",
      role: "Salesperson & CRM Specialist",
      period: "Oct 2024 - Jan 2025",
      duration: "4 months",
      location: "Punjab, Pakistan",
      type: "Commercial Role",
      badgeColor: "border-blue-400 text-blue-400 bg-blue-400/10",
      highlights: [
        "Handled inbound and outbound customer calls to promote digital products and services.",
        "Consistently met and exceeded daily, weekly, and monthly commercial sales targets.",
        "Utilized CRM tools to systematically log interactions, track sales leads, and manage pipeline follow-ups.",
        "Honed persuasive objection-handling and client negotiation strategies.",
      ],
      skills: ["CRM Tools", "Sales Strategy", "Client Engagement", "Negotiation", "Lead Tracking"],
    },
  ];

  return (
    <section id="experience" className="relative py-24 overflow-hidden">
      {/* Background cyber lighting */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-cyber-cyan/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyber-purple/10 border border-cyber-purple/30 text-cyber-purple text-xs font-mono">
            <Briefcase className="w-3.5 h-3.5" />
            <span>CAREER PATHWAY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Work Experience &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan to-cyber-purple">
              Proven Track Record.
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-magenta rounded-full mt-2" />
        </div>

        {/* Vertical Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Central Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyber-cyan via-cyber-purple to-cyber-magenta opacity-40 transform sm:-translate-x-1/2" />

          <div className="space-y-12">
            {experiences.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={item.company + item.role}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.15 }}
                  onMouseEnter={playHoverSound}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? "sm:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Central Node Marker */}
                  <div className="absolute left-4 sm:left-1/2 transform -translate-x-1/2 flex items-center justify-center z-20">
                    <div className="w-9 h-9 rounded-full bg-[#070b14] border-2 border-cyber-cyan shadow-lg shadow-cyber-cyan/50 flex items-center justify-center">
                      <div className="w-3 h-3 rounded-full bg-cyber-cyan animate-pulse" />
                    </div>
                  </div>

                  {/* Experience Card */}
                  <div className="ml-12 sm:ml-0 sm:w-1/2 pl-0 sm:px-6 w-full">
                    <div className="glass-panel p-6 rounded-3xl border border-white/10 hover:border-cyber-cyan/50 glass-panel-hover group relative overflow-hidden">
                      {/* Top Header */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className={`text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full border ${item.badgeColor}`}>
                          {item.type}
                        </span>
                        <div className="flex items-center space-x-1 text-xs font-mono text-gray-400">
                          <Calendar className="w-3.5 h-3.5 text-cyber-cyan" />
                          <span>{item.period}</span>
                        </div>
                      </div>

                      {/* Role & Company */}
                      <h3 className="text-xl font-bold text-white group-hover:text-cyber-cyan transition-colors flex items-center gap-2">
                        {item.role}
                      </h3>
                      <div className="flex items-center space-x-2 text-sm font-semibold text-cyber-purple mt-0.5 mb-3">
                        <Building2 className="w-4 h-4 text-cyber-purple" />
                        <span>{item.company}</span>
                        <span className="text-gray-500">•</span>
                        <span className="text-xs text-gray-400 font-normal flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-gray-400" />
                          {item.location}
                        </span>
                      </div>

                      {/* Bullet Highlights */}
                      <ul className="space-y-2 mb-4 text-xs sm:text-sm text-gray-300">
                        {item.highlights.map((point, pIdx) => (
                          <li key={pIdx} className="flex items-start space-x-2 leading-relaxed">
                            <ChevronRight className="w-3.5 h-3.5 text-cyber-cyan shrink-0 mt-1" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Skills Tags */}
                      <div className="pt-3 border-t border-white/10 flex flex-wrap gap-1.5">
                        {item.skills.map((sk) => (
                          <span
                            key={sk}
                            className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-gray-300"
                          >
                            {sk}
                          </span>
                        ))}
                      </div>

                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
