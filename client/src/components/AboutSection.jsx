import React from 'react';
import { Server, Zap, Layout, Cpu, GraduationCap } from 'lucide-react';

const pillars = [
  {
    icon: <Server className="w-4 h-4" />,
    title: 'Java & Spring Boot',
    desc: 'Spring MVC, Security (JWT), Data JPA, Hibernate ORM, RESTful APIs.',
    color: '#3B82F6',
  },
  {
    icon: <Zap className="w-4 h-4" />,
    title: 'Concurrency & Distributed Safety',
    desc: 'Redis distributed locks (SETNX), Optimistic Locking (@Version), ACID flows.',
    color: '#F59E0B',
  },
  {
    icon: <Layout className="w-4 h-4" />,
    title: 'Full-Stack & Modern UI',
    desc: 'React.js, Next.js, JavaScript ES6+, TailwindCSS, REST client integration.',
    color: '#8B5CF6',
  },
  {
    icon: <Cpu className="w-4 h-4" />,
    title: 'AI & ML Microservices',
    desc: 'TensorFlow, PyTorch, Gemini & OpenAI APIs with async background queues.',
    color: '#34D399',
  },
];

const AboutSection = ({ profile }) => {
  return (
    <section id="about" className="py-16 sm:py-24 relative overflow-hidden">

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center space-y-3 mb-10 sm:mb-14">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-medium border"
            style={{ background: 'rgba(59,130,246,0.08)', borderColor: 'rgba(59,130,246,0.2)', color: '#60A5FA' }}>
            About Me
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
            Engineering Mindset & Core Skills
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm lg:text-base max-w-xl mx-auto">
            Building resilient backend systems, distributed architectures, and clean full-stack web apps.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Bio card */}
          <div className="lg:col-span-1 rounded-2xl p-5 sm:p-6 border space-y-4 sm:space-y-5"
            style={{ background: 'rgba(8,15,30,0.8)', borderColor: 'rgba(59,130,246,0.1)' }}>

            <div className="flex items-center gap-3 pb-4 border-b border-white/6">
              <div className="p-2.5 rounded-xl border shrink-0" style={{ background: 'rgba(59,130,246,0.1)', borderColor: 'rgba(59,130,246,0.2)' }}>
                <GraduationCap className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">BE Computer Engineering</h3>
                <p className="text-[11px] text-slate-500 font-mono">SPPU · 2022–2026</p>
              </div>
            </div>

            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              Final-year student at <strong className="text-slate-200">Savitribai Phule Pune University</strong> with
              CGPA <strong className="text-blue-400">{profile?.cgpa || '8.00+'}</strong>/10.
              My focus is engineering robust backend architectures, distributed transaction safety, and full-stack web applications.
            </p>

            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              Finalist in <strong className="text-slate-200">3 national hackathons</strong> — MIT ADT Fintech (Top 7),
              VIT APEX (Top 50 of 2,300+ teams), and YOLO. Delivered real-world software across web development & ML internships.
            </p>

            {/* CGPA badge */}
            <div className="pt-3 border-t border-white/6 flex items-center justify-between">
              <span className="text-xs text-slate-500 font-mono">Academic Score</span>
              <span className="px-3 py-1 rounded-full text-xs font-bold font-mono"
                style={{ background: 'rgba(59,130,246,0.15)', color: '#60A5FA', border: '1px solid rgba(59,130,246,0.25)' }}>
                CGPA: {profile?.cgpa || '8.00+'} / 10
              </span>
            </div>
          </div>

          {/* Pillars grid */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map((p, i) => (
              <div
                key={i}
                className="rounded-2xl p-4 sm:p-5 border transition-all duration-300 hover:-translate-y-1 group"
                style={{ background: 'rgba(8,15,30,0.8)', borderColor: 'rgba(255,255,255,0.06)' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = `${p.color}25`}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'}
              >
                <div className="flex items-center gap-3 mb-2.5 sm:mb-3">
                  <div className="p-2 rounded-lg shrink-0" style={{ background: `${p.color}15`, color: p.color }}>
                    {p.icon}
                  </div>
                  <h4 className="text-sm font-semibold text-white">{p.title}</h4>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;
