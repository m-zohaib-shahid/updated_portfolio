"use client";

import React from "react";
import { motion } from "framer-motion";
import { User, Database, Cpu, TrendingUp, Sparkles, Award, Globe, Rocket } from "lucide-react";
import { useSound } from "./SoundContext";

export const About: React.FC = () => {
  const { playHoverSound } = useSound();

  const highlights = [
    {
      title: "Deloitte Analytics Intern",
      description: "Delivered business intelligence dashboards, cleaned & transformed complex datasets using Power BI, Tableau, Excel, and SQL.",
      icon: Database,
      color: "from-cyber-cyan to-blue-500",
    },
    {
      title: "Founder @ Laizo Sync",
      description: "Spearheading digital automation systems, AI botpress solutions, and modern web software for client growth.",
      icon: Rocket,
      color: "from-cyber-purple to-pink-500",
    },
    {
      title: "BSCS @ Lahore Garrison University",
      description: "Strengthening core computer science principles, algorithms, data structures, and object-oriented systems in C++ & Python.",
      icon: Cpu,
      color: "from-cyber-magenta to-purple-600",
    },
    {
      title: "Data Storytelling & Strategy",
      description: "Bridging the gap between raw data insights and high-level executive business decisions to drive growth.",
      icon: TrendingUp,
      color: "from-blue-500 to-cyber-cyan",
    },
  ];

  return (
    <section id="about" className="relative py-24 overflow-hidden">
      {/* Background radial accent */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-cyber-cyan/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyber-purple/10 border border-cyber-purple/30 text-cyber-purple text-xs font-mono">
            <User className="w-3.5 h-3.5" />
            <span>EXECUTIVE SUMMARY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Transforming Complex Data into{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan to-cyber-purple">
              Strategic Growth.
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-magenta rounded-full mt-2" />
        </div>

        {/* Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Narrative Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-cyber-cyan/10 rounded-full blur-2xl pointer-events-none" />

            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-cyber-cyan animate-pulse" />
                <h3 className="text-xl font-bold text-white">About Zohaib Shahid</h3>
              </div>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                As a Computer Science student at <strong className="text-white">Lahore Garrison University</strong> and former Data Analyst Intern at <strong className="text-cyber-cyan">Deloitte</strong>, I specialize in transforming raw data into meaningful insights that power strategic decisions and digital growth.
              </p>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                During my internship at Deloitte, I worked on data cleaning, transformation, visualization, and business intelligence reporting leveraging <strong className="text-white">Power BI, Tableau, Excel, and SQL</strong> to deliver actionable solutions. Certified by HP LIFE, Deloitte Forage, and OneRoadmap, I bring a well-rounded skill set that blends technical analysis, digital marketing, and effective communication.
              </p>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                As the Founder of <strong className="text-cyber-purple">Laizo Sync</strong>, I combine my technical foundation in C++, Python, and Data Structures with automated AI workflows (Botpress) to help organizations scale efficiently.
              </p>
            </div>

            {/* Quick Badges Footer */}
            <div className="pt-6 mt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-gray-400">
              <span className="flex items-center gap-1.5 text-cyber-cyan">
                <Globe className="w-4 h-4" /> Lahore, Punjab, Pakistan
              </span>
              <span className="flex items-center gap-1.5 text-cyber-purple">
                <Award className="w-4 h-4" /> Multiple Industry Certifications
              </span>
            </div>
          </motion.div>

          {/* Highlights Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  onMouseEnter={playHoverSound}
                  className="glass-panel p-5 rounded-2xl border border-white/10 hover:border-cyber-cyan/40 glass-panel-hover group"
                >
                  <div className="flex items-start space-x-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-tr ${item.color} text-black shrink-0 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-white group-hover:text-cyber-cyan transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-xs text-gray-400 leading-relaxed">
                        {item.description}
                      </p>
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
