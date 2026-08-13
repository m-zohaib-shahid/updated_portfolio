"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Linkedin, Send, Sparkles, CheckCircle, Copy, ExternalLink, Globe } from "lucide-react";
import { useSound } from "./SoundContext";

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const { playHoverSound, playClickSound, playSuccessSound } = useSound();

  const handleCopy = (text: string, label: string) => {
    playClickSound();
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    playSuccessSound();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 4000);
  };

  return (
    <section id="contact" className="relative py-24 bg-cyber-dark/50 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyber-cyan/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan text-xs font-mono">
            <Mail className="w-3.5 h-3.5" />
            <span>INITIATE CONNECTION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Let&apos;s Build Something{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-magenta">
              Extraordinary.
            </span>
          </h2>
          <p className="text-gray-400 text-sm max-w-xl">
            Whether you have a data analytics project, an AI automation requirement, or a software engineering opportunity, feel free to reach out.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Direct Contact Info & Socials */}
          <div className="lg:col-span-5 space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white mb-2">Direct Channels</h3>

              {/* Email Card */}
              <motion.div
                onMouseEnter={playHoverSound}
                className="glass-panel p-5 rounded-2xl border border-white/10 hover:border-cyber-cyan/40 glass-panel-hover flex items-center justify-between group cursor-pointer"
                onClick={() => handleCopy("shahidzohaib901@gmail.com", "Email")}
              >
                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-xl bg-cyber-cyan/10 text-cyber-cyan border border-cyber-cyan/30 group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-gray-400 block uppercase">Official Email</span>
                    <span className="text-sm font-bold text-white group-hover:text-cyber-cyan transition-colors">
                      shahidzohaib901@gmail.com
                    </span>
                  </div>
                </div>
                <button className="text-gray-400 hover:text-white p-2">
                  {copiedText === "Email" ? <CheckCircle className="w-4 h-4 text-cyber-cyan" /> : <Copy className="w-4 h-4" />}
                </button>
              </motion.div>

              {/* Phone Card */}
              <motion.div
                onMouseEnter={playHoverSound}
                className="glass-panel p-5 rounded-2xl border border-white/10 hover:border-cyber-purple/40 glass-panel-hover flex items-center justify-between group cursor-pointer"
                onClick={() => handleCopy("03092235979", "Phone")}
              >
                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-xl bg-cyber-purple/10 text-cyber-purple border border-cyber-purple/30 group-hover:scale-110 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-gray-400 block uppercase">Phone / WhatsApp</span>
                    <span className="text-sm font-bold text-white group-hover:text-cyber-purple transition-colors">
                      +92 309 2235979
                    </span>
                  </div>
                </div>
                <button className="text-gray-400 hover:text-white p-2">
                  {copiedText === "Phone" ? <CheckCircle className="w-4 h-4 text-cyber-purple" /> : <Copy className="w-4 h-4" />}
                </button>
              </motion.div>

              {/* LinkedIn Card */}
              <motion.a
                href="https://www.linkedin.com/in/zohaib-shahid-8a2982327"
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={playHoverSound}
                onClick={playClickSound}
                className="glass-panel p-5 rounded-2xl border border-white/10 hover:border-cyber-magenta/40 glass-panel-hover flex items-center justify-between group"
              >
                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-xl bg-cyber-magenta/10 text-cyber-magenta border border-cyber-magenta/30 group-hover:scale-110 transition-transform">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-gray-400 block uppercase">LinkedIn Network</span>
                    <span className="text-sm font-bold text-white group-hover:text-cyber-magenta transition-colors">
                      zohaib-shahid-8a2982327
                    </span>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-white" />
              </motion.a>

              {/* Location Card */}
              <div className="glass-panel p-5 rounded-2xl border border-white/10 flex items-center space-x-4">
                <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/30">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-gray-400 block uppercase">Location</span>
                  <span className="text-xs font-semibold text-gray-200">
                    House E-702/c Block, Street No 5, Ali Park, Bedian Road, Lahore Cantt, Pakistan
                  </span>
                </div>
              </div>
            </div>

            {/* Live Server Indicator */}
            <div className="p-4 rounded-2xl bg-cyber-cyan/5 border border-cyber-cyan/20 flex items-center space-x-3 text-xs font-mono text-cyber-cyan">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-cyan opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyber-cyan"></span>
              </span>
              <span>SYSTEM ONLINE // RESPONSE TIME &lt; 2 HOURS</span>
            </div>
          </div>

          {/* Right Column: Cyber Contact Form */}
          <div className="lg:col-span-7">
            <motion.form
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              onSubmit={handleSubmit}
              className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 relative overflow-hidden space-y-4"
            >
              <h3 className="text-xl font-bold text-white mb-2 flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-cyber-cyan" />
                <span>Send Direct Message</span>
              </h3>

              {submitted ? (
                <div className="py-12 flex flex-col items-center justify-center text-center space-y-3">
                  <div className="w-16 h-16 rounded-full bg-cyber-cyan/20 border border-cyber-cyan flex items-center justify-center text-cyber-cyan">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-white">Message Transmitted!</h4>
                  <p className="text-xs font-mono text-cyber-cyan">
                    Thank you! Zohaib will get back to you shortly.
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-mono text-gray-300">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-cyber-cyan text-sm transition-colors"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono text-gray-300">Your Email *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-cyber-cyan text-sm transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-gray-300">Subject</label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Data Analytics / Software Collaboration"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-cyber-cyan text-sm transition-colors"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-gray-300">Message *</label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Hello Zohaib, I would like to discuss..."
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-cyber-cyan text-sm transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    onMouseEnter={playHoverSound}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-magenta text-black font-bold text-sm shadow-lg shadow-cyber-cyan/20 hover:shadow-cyber-cyan/40 hover:scale-[1.01] transition-all flex items-center justify-center space-x-2"
                  >
                    <span>Transmit Encrypted Message</span>
                    <Send className="w-4 h-4" />
                  </button>
                </>
              )}
            </motion.form>
          </div>

        </div>
      </div>
    </section>
  );
};
