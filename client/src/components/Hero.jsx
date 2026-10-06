import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail, MapPin, Sparkles, Terminal, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import somnathAvatar from '../assets/somnath.png';

const Hero = ({ profile, stats, onOpenTerminal }) => {
  const [typedText, setTypedText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = [
    'Software Engineer (Java & Spring Boot)',
    'Distributed Systems & Microservices',
    'Full-Stack Developer (React + Modern APIs)',
    'High-Concurrency Architecture Specialist',
  ];

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timer;
    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedText(currentRole.substring(0, typedText.length - 1));
        if (typedText.length === 0) {
          setIsDeleting(false);
          setRoleIndex(prev => (prev + 1) % roles.length);
        }
      }, 25);
    } else {
      timer = setTimeout(() => {
        setTypedText(currentRole.substring(0, typedText.length + 1));
        if (typedText.length === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 2400);
        }
      }, 60);
    }
    return () => clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex]);

  const triggerConfetti = (e) => {
    const rect = e?.currentTarget?.getBoundingClientRect();
    const x = rect ? (rect.left + rect.width / 2) / window.innerWidth : 0.5;
    const y = rect ? (rect.top + rect.height / 2) / window.innerHeight : 0.5;

    confetti({
      particleCount: 50,
      spread: 60,
      origin: { x, y },
      colors: ['#2563EB', '#4F46E5', '#7C3AED', '#10B981', '#F59E0B']
    });
  };

  const marqueeItems = [
    { label: 'Java 17/21', icon: '☕' },
    { label: 'Spring Boot 3.x', icon: '🍃' },
    { label: 'Microservices & REST', icon: '⚡' },
    { label: 'Redis Distributed Locks', icon: '🛡️' },
    { label: 'MySQL & PostgreSQL', icon: '🗄️' },
    { label: 'React.js & Next.js', icon: '⚛️' },
    { label: 'Docker & Kubernetes', icon: '🐳' },
    { label: 'AWS & Cloud Systems', icon: '☁️' },
    { label: 'MIT ADT Hackathon Top 7', icon: '🏆' },
    { label: 'VIT APEX Top 50 of 2.3k', icon: '🏅' },
  ];

  return (
    <section id="hero" className="relative min-h-screen pt-20 pb-10 lg:pt-24 lg:pb-14 flex flex-col justify-center overflow-hidden">
      
      {/* Dynamic Animated Floating Background Blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-blue-400/15 rounded-full blur-3xl animate-float-slow" />
        <div className="absolute top-1/3 -right-20 w-[420px] h-[420px] bg-purple-400/15 rounded-full blur-3xl animate-float-reverse" />
        <div className="absolute -bottom-20 left-1/3 w-96 h-96 bg-emerald-400/12 rounded-full blur-3xl animate-float" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 flex-1 flex flex-col justify-center">
        <div className="flex flex-col items-center w-full py-4">

          {/* Hero Content — Full Width */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="w-full max-w-3xl space-y-6 text-center"
          >
            {/* Status badge with animated radar beacon */}
            <motion.div 
              whileHover={{ scale: 1.03 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-200 bg-emerald-50/90 shadow-xs text-xs font-semibold text-emerald-700 backdrop-blur-md cursor-default"
            >
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span>Open to Full-Time SDE Roles · Immediate Joiner</span>
              <span className="hidden sm:inline text-emerald-400">•</span>
              <span className="hidden sm:inline text-slate-500 font-mono text-[11px]">Pune / Remote / Relocation</span>
            </motion.div>

            {/* Heading & Profile avatar */}
            <div className="space-y-4 flex flex-col items-center">
              {/* Profile Avatar positioned on top above the name */}
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="relative shrink-0"
              >
                {/* Ambient glow behind avatar */}
                <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-blue-600 via-indigo-500 to-purple-500 opacity-60 blur-lg animate-pulse-slow pointer-events-none" />

                {/* Circular Avatar container */}
                <div className="relative p-1 rounded-full bg-gradient-to-tr from-blue-600 via-indigo-500 to-purple-500 shadow-xl shadow-blue-500/25">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden bg-white ring-2 ring-white/90">
                    <img
                      src={somnathAvatar}
                      alt="Somnath Jamadar"
                      className="w-full h-full object-cover object-top hover:scale-110 transition-transform duration-500 rounded-full"
                    />
                  </div>
                </div>
                <span className="absolute bottom-0 right-0 sm:bottom-0.5 sm:right-0.5 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white shadow-md flex items-center justify-center z-10">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                </span>
              </motion.div>

              {/* Title & Role Tag */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-center gap-2">
                  <span className="text-slate-500 text-xs sm:text-sm font-medium tracking-wide uppercase">Software Engineer</span>
                  <span className="px-2 py-0.5 rounded-md bg-blue-100 text-blue-700 text-[10px] font-mono font-bold">SPPU '26</span>
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  Somnath Jamadar
                </h1>
              </div>

              {/* Animated Typed role */}
              <div className="min-h-[2.75rem] flex items-center justify-center pt-0.5">
                <div className="inline-flex items-center px-4 py-2 rounded-xl bg-slate-100/80 border border-slate-200/80 shadow-inner">
                  <span className="text-blue-600 font-mono font-bold mr-2 text-base sm:text-lg">&gt;</span>
                  <p className="text-sm sm:text-base lg:text-lg font-mono text-slate-800 font-semibold">
                    <span>{typedText}</span>
                    <span className="inline-block w-2 h-4 sm:h-5 ml-1 bg-blue-600 animate-pulse align-middle" />
                  </p>
                </div>
              </div>
            </div>



            {/* Location & Quick Badges */}
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 font-mono justify-center">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-700">
                <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <span>Pune, Maharashtra, India</span>
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-700 font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Notice Period: 0 Days (Immediate)</span>
              </span>
            </div>

            {/* CTA Buttons with Spring animations */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 pt-2">
              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                href="#projects"
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-white shadow-lg shadow-blue-500/25 transition-all"
                style={{ background: 'linear-gradient(135deg, #2563EB 0%, #4F46E5 100%)' }}
              >
                <span>Explore Featured Projects</span>
                <ArrowRight className="w-4 h-4 animate-bounce-subtle" />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                href="#contact"
                onClick={triggerConfetti}
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-slate-800 bg-white border border-slate-300 hover:border-blue-400 hover:bg-blue-50/50 hover:text-blue-700 shadow-sm transition-all"
              >
                <Mail className="w-4 h-4 text-blue-600" />
                <span>Get in Touch</span>
                <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-spin-slow" />
              </motion.a>

              {onOpenTerminal && (
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onOpenTerminal}
                  className="hidden md:flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl font-mono text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200/80 border border-slate-200 transition-all"
                  title="Run interactive terminal simulation"
                >
                  <Terminal className="w-4 h-4 text-blue-600" />
                  <span>Interactive CLI</span>
                </motion.button>
              )}
            </div>

            {/* Social links */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-500 font-mono pt-1">
              <a href={profile?.github_url || 'https://github.com/somnath-jamadar09'} target="_blank" rel="noreferrer"
                className="flex items-center gap-1.5 text-slate-600 hover:text-blue-600 transition-colors font-medium">
                <Github className="w-4 h-4" />
                <span>github.com/somnath-jamadar09</span>
              </a>
              <span className="text-slate-300 hidden sm:inline">•</span>
              <a href={profile?.linkedin_url || 'https://www.linkedin.com/in/somnath-jamadar'} target="_blank" rel="noreferrer"
                className="flex items-center gap-1.5 text-slate-600 hover:text-blue-600 transition-colors font-medium">
                <Linkedin className="w-4 h-4 text-blue-600" />
                <span>linkedin.com/in/somnath-jamadar</span>
              </a>
            </div>
          </motion.div>


        </div>

        {/* Infinite Tech Marquee Banner */}
        <div className="w-full mt-6 pt-4 border-t border-slate-200/80 overflow-hidden relative">
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
          
          <div className="flex items-center gap-3 animate-marquee">
            {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-200 shadow-2xs text-xs font-mono font-medium text-slate-700 whitespace-nowrap hover:border-blue-300 hover:bg-blue-50/50 hover:text-blue-700 transition-colors"
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
