import React from 'react';
import { motion } from 'framer-motion';
import { Server, Zap, Layout, Cpu, GraduationCap, Award, CheckCircle2, ShieldAlert, Sparkles } from 'lucide-react';

const pillars = [
  {
    icon: <Server className="w-5 h-5" />,
    title: 'Java & Spring Boot Core',
    desc: 'Spring MVC, Security (JWT + OAuth2), Data JPA, Hibernate ORM, RESTful APIs with Clean Architecture.',
    color: '#2563EB',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    tags: ['Spring Boot 3', 'JWT Auth', 'Hibernate', 'REST APIs']
  },
  {
    icon: <Zap className="w-5 h-5" />,
    title: 'Concurrency & Distributed Safety',
    desc: 'Redis distributed locks (SETNX), Optimistic Locking (@Version), thread-safe caches, and ACID multi-step flows.',
    color: '#D97706',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    tags: ['Redis SETNX', 'Optimistic Locking', 'ACID Transactions', 'Rate Limiting']
  },
  {
    icon: <Layout className="w-5 h-5" />,
    title: 'Full-Stack & Reactive Interfaces',
    desc: 'React.js, Next.js, ES6+, TailwindCSS, Framer Motion, and robust RESTful / WebSocket integrations.',
    color: '#7C3AED',
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    tags: ['React 18', 'TailwindCSS', 'Framer Motion', 'Vite / Next.js']
  },
  {
    icon: <Cpu className="w-5 h-5" />,
    title: 'AI & ML Microservices',
    desc: 'TensorFlow, PyTorch, Gemini & OpenAI APIs integrated into high-speed background job processing queues.',
    color: '#059669',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    tags: ['PyTorch', 'Gemini API', 'Async Queues', 'FastAPI']
  },
];

const AboutSection = ({ profile }) => {
  return (
    <section id="about" className="py-12 sm:py-16 relative overflow-hidden bg-slate-50/50">

      {/* Decorative ambient background accents */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-blue-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-purple-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-3 mb-6 sm:mb-8"
        >
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-mono font-semibold border border-blue-200 bg-blue-50 text-blue-700 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5" />
            Engineering Philosophy
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Engineering Mindset & Core Foundations
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Architecting fault-tolerant backend systems, zero-race-condition distributed engines, and responsive modern web experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">

          {/* Academic & Background Bio Card */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-1 rounded-2xl p-6 sm:p-7 bg-white border border-slate-200/90 shadow-lg shadow-slate-100/80 flex flex-col justify-between group hover:border-blue-300 transition-all duration-300"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3.5 pb-4 border-b border-slate-100">
                <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-blue-600 shadow-xs shrink-0 group-hover:scale-110 transition-transform">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 leading-tight">BE Computer Engineering</h3>
                  <p className="text-xs text-slate-500 font-mono mt-0.5">SPPU · 2022–2026</p>
                </div>
              </div>

              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Final-year undergraduate at <strong className="text-slate-900 font-semibold">Savitribai Phule Pune University</strong> with consistent high academic standing (<strong className="text-blue-600 font-bold">{profile?.cgpa || '8.00+'}</strong>/10 CGPA).
              </p>

              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                My passion lies in backend systems that scale under real-world pressure: avoiding overselling in flash sales, securing financial ledger transfers, and structuring clean microservice domains.
              </p>

              <div className="p-3 rounded-xl bg-emerald-50/80 border border-emerald-200 text-xs text-emerald-800 space-y-1">
                <div className="font-bold flex items-center gap-1.5 text-emerald-700">
                  <Award className="w-4 h-4" /> 3× National Hackathon Finalist
                </div>
                <p className="text-[11px] text-emerald-700/90 leading-normal">
                  MIT ADT Fintech Top 7 & VIT APEX Top 50 of 2,300+ teams nationwide.
                </p>
              </div>
            </div>

            {/* CGPA badge */}
            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-500 font-mono font-medium">Cumulative Score</span>
              <span className="px-3 py-1 rounded-full text-xs font-bold font-mono bg-blue-50 text-blue-700 border border-blue-200 shadow-2xs">
                CGPA: {profile?.cgpa || '8.00+'} / 10
              </span>
            </div>
          </motion.div>

          {/* 4 Pillars Grid */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {pillars.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="rounded-2xl p-5 sm:p-6 bg-white border border-slate-200/90 shadow-md shadow-slate-100/80 transition-all duration-300 hover:shadow-xl hover:border-slate-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`p-2.5 rounded-xl shrink-0 ${p.bg} ${p.border} border shadow-2xs group-hover:scale-110 transition-transform`} style={{ color: p.color }}>
                      {p.icon}
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {p.title}
                    </h3>
                  </div>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">
                    {p.desc}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-100">
                  {p.tags.map((tag, tIdx) => (
                    <span 
                      key={tIdx}
                      className="px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-slate-50 text-slate-600 border border-slate-200 group-hover:border-slate-300 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutSection;
