"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Award, BookOpen, CheckCircle2, ShieldCheck, Sparkles, Building } from "lucide-react";
import { useSound } from "./SoundContext";

export const Education: React.FC = () => {
  const { playHoverSound } = useSound();

  const educationList = [
    {
      institution: "Lahore Garrison University",
      degree: "BSCS, Computer Science",
      period: "Sep 2023 - Sep 2027",
      status: "In Progress (3rd Year)",
      details: "Focusing on C++, Data Structures, Algorithms, Software Engineering, and Data Science.",
      color: "border-cyber-cyan text-cyber-cyan bg-cyber-cyan/10",
    },
    {
      institution: "Defense Degree College, DHA Lahore",
      degree: "Intermediate Degree",
      period: "2023",
      status: "Completed",
      details: "Strong mathematical foundation, analytical reasoning, and computer science fundamentals.",
      color: "border-cyber-purple text-cyber-purple bg-cyber-purple/10",
    },
    {
      institution: "Syed Public High School",
      degree: "Matric, Computer Science",
      period: "Apr 2019 - Jun 2020",
      status: "Completed",
      details: "Nadrabad Bedian Road Lahore Cantt. Core science and introductory computer science modules.",
      color: "border-cyber-magenta text-cyber-magenta bg-cyber-magenta/10",
    },
  ];

  const certifications = [
    {
      title: "Data Analyst Job Simulation",
      issuer: "Deloitte Australia (Forage)",
      badge: "Analytics Certification",
      color: "text-cyber-cyan border-cyber-cyan/30 bg-cyber-cyan/5",
    },
    {
      title: "HP LIFE Certification",
      issuer: "HP LIFE",
      badge: "Business & Digital Systems",
      color: "text-cyber-purple border-cyber-purple/30 bg-cyber-purple/5",
    },
    {
      title: "OneRoadmap Certification",
      issuer: "OneRoadmap",
      badge: "Data Science & Growth",
      color: "text-cyber-magenta border-cyber-magenta/30 bg-cyber-magenta/5",
    },
    {
      title: "Excel Data Analytics & Visualization",
      issuer: "Industry Credential",
      badge: "Advanced Modeling",
      color: "text-blue-400 border-blue-400/30 bg-blue-400/5",
    },
    {
      title: "Canva 5 Milestone",
      issuer: "Design & Content",
      badge: "Visual Communication",
      color: "text-emerald-400 border-emerald-400/30 bg-emerald-400/5",
    },
  ];

  return (
    <section id="education" className="relative py-24 overflow-hidden">
      {/* Background ambient blur */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-cyber-purple/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyber-purple/10 border border-cyber-purple/30 text-cyber-purple text-xs font-mono">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMICS & CREDENTIALS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Education &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-magenta">
              Global Certifications.
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-magenta rounded-full mt-2" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Academic Degrees */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center space-x-2 mb-2">
              <BookOpen className="w-5 h-5 text-cyber-cyan" />
              <h3 className="text-xl font-bold text-white">Academic History</h3>
            </div>

            <div className="space-y-4">
              {educationList.map((edu, idx) => (
                <motion.div
                  key={edu.institution}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  onMouseEnter={playHoverSound}
                  className="glass-panel p-6 rounded-3xl border border-white/10 hover:border-cyber-cyan/40 glass-panel-hover group"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className={`text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full border ${edu.color}`}>
                      {edu.status}
                    </span>
                    <span className="text-xs font-mono text-gray-400">
                      {edu.period}
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-white group-hover:text-cyber-cyan transition-colors">
                    {edu.degree}
                  </h4>
                  <div className="flex items-center space-x-2 text-sm text-cyber-purple font-medium mt-0.5 mb-2">
                    <Building className="w-4 h-4 text-cyber-purple" />
                    <span>{edu.institution}</span>
                  </div>

                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                    {edu.details}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Industry Certifications */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center space-x-2 mb-2">
              <Award className="w-5 h-5 text-cyber-magenta" />
              <h3 className="text-xl font-bold text-white">Verified Certifications</h3>
            </div>

            <div className="space-y-3">
              {certifications.map((cert, idx) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  onMouseEnter={playHoverSound}
                  className={`glass-panel p-4 rounded-2xl border ${cert.color} hover:scale-[1.02] transition-all flex items-center justify-between group`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-cyber-cyan shrink-0">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white group-hover:text-cyber-cyan transition-colors">
                        {cert.title}
                      </h4>
                      <p className="text-xs text-gray-400 font-mono">
                        {cert.issuer}
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-white/10 bg-white/5 text-gray-300 shrink-0 hidden sm:inline">
                    {cert.badge}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
