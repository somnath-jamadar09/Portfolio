import React, { useState, useEffect } from 'react';
import { ArrowRight, Github, Linkedin, Mail, Download, MapPin } from 'lucide-react';

const Hero = ({ profile, stats }) => {
  const [typedText, setTypedText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = [
    'Software Engineer (Java & Spring Boot)',
    'Full-Stack Developer (React + APIs)',
    'Backend & Microservices Builder',
    'AI & ML Integrator',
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
      }, 30);
    } else {
      timer = setTimeout(() => {
        setTypedText(currentRole.substring(0, typedText.length + 1));
        if (typedText.length === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 2500);
        }
      }, 70);
    }
    return () => clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex]);

  return (
    <section id="hero" className="relative min-h-screen pt-20 pb-12 lg:pt-0 lg:pb-0 flex flex-col justify-center overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full my-auto py-6 sm:py-10">

          {/* Left: Bio */}
          <div className="space-y-6 sm:space-y-8 text-center lg:text-left">

            {/* Status badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full border text-[11px] sm:text-xs font-medium"
              style={{
                background: 'rgba(16, 185, 129, 0.08)',
                borderColor: 'rgba(16, 185, 129, 0.2)',
                color: '#34D399'
              }}>
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>Open to SDE Roles · Backend & Full-Stack</span>
            </div>

            {/* Heading */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center gap-3.5 sm:gap-4 justify-center lg:justify-start">
                {/* Avatar */}
                <div className="relative shrink-0">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden border-2 border-blue-500/30 shadow-xl shadow-blue-500/10">
                    <img
                      src="/somnath.png"
                      alt="Somnath Jamadar"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-emerald-500 border-2 border-[#050D1A] shadow-md" />
                </div>

                <div className="text-left">
                  <p className="text-slate-400 text-xs sm:text-sm font-medium">Hi, I'm</p>
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight">
                    Somnath Jamadar
                  </h1>
                </div>
              </div>

              {/* Typed role */}
              <div className="min-h-[2.25rem] flex items-center justify-center lg:justify-start">
                <p className="text-base sm:text-lg lg:text-xl font-mono text-slate-300 font-medium text-center lg:text-left">
                  <span className="text-blue-400 font-bold mr-1.5 sm:mr-2">&gt;</span>
                  <span>{typedText}</span>
                  <span className="inline-block w-0.5 h-4 sm:h-5 ml-0.5 bg-blue-400 animate-pulse align-middle" />
                </p>
              </div>
            </div>

            {/* Description */}
            <p className="text-slate-400 text-xs sm:text-sm lg:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
              Final-year Computer Engineering undergraduate at <strong className="text-slate-200">SPPU</strong> (CGPA {profile?.cgpa || '8.00+'}), specializing in resilient backend microservices and full-stack applications. Reached the finals in{' '}
              <strong className="text-slate-200">3 national hackathons</strong> — MIT ADT Fintech Top 7, VIT APEX Top 50 of 2,300+ teams.
            </p>

            {/* Location */}
            <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 font-mono justify-center lg:justify-start">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>Pune, Maharashtra, India · Immediate Joiner</span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3">
              <a
                href="#projects"
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
                style={{ background: 'linear-gradient(135deg, #3B82F6, #6D28D9)', boxShadow: '0 8px 24px rgba(59,130,246,0.25)' }}
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="mailto:jamadarsomnath0930@gmail.com"
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-slate-200 border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all"
              >
                <Mail className="w-4 h-4 text-blue-400" />
                <span>Get in Touch</span>
              </a>
            </div>

            {/* Social links */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 text-xs text-slate-500 font-mono">
              <a href={profile?.github_url || 'https://github.com/somnath-jamadar09'} target="_blank" rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-slate-200 transition-colors">
                <Github className="w-3.5 h-3.5" />
                <span>somnath-jamadar09</span>
              </a>
              <span className="text-slate-700 hidden sm:inline">•</span>
              <a href={profile?.linkedin_url || 'https://www.linkedin.com/in/somnath-jamadar'} target="_blank" rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-slate-200 transition-colors">
                <Linkedin className="w-3.5 h-3.5" />
                <span>in/somnath-jamadar</span>
              </a>
            </div>
          </div>

          {/* Right: Stats Card */}
          <div className="lg:col-span-1 w-full max-w-lg mx-auto lg:max-w-none">
            <div className="relative group">
              {/* Glow */}
              <div className="absolute -inset-1 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-all duration-500"
                style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.3), rgba(109,40,217,0.2))' }} />

              {/* Card */}
              <div className="relative rounded-2xl p-4 sm:p-6 space-y-4 sm:space-y-5 border"
                style={{
                  background: 'rgba(8, 15, 30, 0.9)',
                  borderColor: 'rgba(59, 130, 246, 0.12)',
                  backdropFilter: 'blur(20px)'
                }}>

                {/* Card header */}
                <div className="flex items-center justify-between pb-3 sm:pb-4 border-b border-white/6">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    <span className="text-[10px] sm:text-[11px] font-mono text-slate-500 ml-1 sm:ml-2">somnath@dev ~</span>
                  </div>
                  <span className="text-[9px] sm:text-[10px] font-mono px-2 py-0.5 rounded-full border"
                    style={{ background: 'rgba(16,185,129,0.08)', borderColor: 'rgba(16,185,129,0.2)', color: '#34D399' }}>
                    AVAILABLE
                  </span>
                </div>

                {/* Stats grid */}
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                  {[
                    { label: 'CGPA', value: profile?.cgpa || '8.00+', sub: 'BE Computer Engg', color: '#60A5FA' },
                    { label: 'Hackathons', value: '3×', sub: 'National Finalist', color: '#F59E0B' },
                    { label: 'Internships', value: '2+', sub: 'Real-world Projects', color: '#A78BFA' },
                    { label: 'Core Stack', value: 'Java', sub: 'Spring + React', color: '#34D399' },
                  ].map(stat => (
                    <div key={stat.label} className="p-3 sm:p-4 rounded-xl border transition-all hover:border-white/12"
                      style={{ background: 'rgba(255,255,255,0.03)', borderColor: 'rgba(255,255,255,0.06)' }}>
                      <div className="text-[9px] sm:text-[10px] font-mono text-slate-500 mb-1">{stat.label}</div>
                      <div className="text-lg sm:text-xl font-bold font-mono" style={{ color: stat.color }}>{stat.value}</div>
                      <div className="text-[9px] sm:text-[10px] text-slate-500 mt-0.5 truncate">{stat.sub}</div>
                    </div>
                  ))}
                </div>

                {/* Specializations */}
                <div className="space-y-2">
                  <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Core Expertise</p>
                  <div className="space-y-2 text-xs font-mono">
                    {[
                      { label: 'Microservices & REST APIs', pct: 95, color: '#3B82F6' },
                      { label: 'Distributed Systems & Redis', pct: 90, color: '#8B5CF6' },
                      { label: 'React & Full-Stack', pct: 88, color: '#34D399' },
                    ].map(item => (
                      <div key={item.label}>
                        <div className="flex justify-between mb-1 text-[11px] sm:text-xs">
                          <span className="text-slate-400 truncate mr-2">{item.label}</span>
                          <span className="text-slate-500 shrink-0">{item.pct}%</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
                          <div className="h-full rounded-full transition-all duration-1000"
                            style={{ width: `${item.pct}%`, background: item.color, opacity: 0.7 }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
