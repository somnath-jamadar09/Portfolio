import React, { useState, useEffect } from 'react';
import { 
  Terminal, 
  ArrowRight, 
  Download, 
  Github, 
  Linkedin, 
  Mail, 
  Server, 
  Database, 
  Cpu, 
  Zap, 
  CheckCircle2, 
  Sparkles,
  ShieldCheck,
  Code2,
  Layers
} from 'lucide-react';

const Hero = ({ onOpenTerminal, profile, stats }) => {
  const [typedText, setTypedText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = [
    'Software Engineer (Java & Spring Boot)',
    'Full-Stack Developer (React + REST APIs)',
    'Distributed Systems & Microservices Builder',
    'AI & Machine Learning Integrator'
  ];

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timer;

    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedText(currentRole.substring(0, typedText.length - 1));
        if (typedText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }, 35);
    } else {
      timer = setTimeout(() => {
        setTypedText(currentRole.substring(0, typedText.length + 1));
        if (typedText.length === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 2200);
        }
      }, 75);
    }

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex]);

  return (
    <section id="hero" className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden">
      
      {/* Background Ambient Warm Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#E8E2D5]/40 rounded-full blur-[130px] pointer-events-none -z-10 animate-pulse-slow" />
      <div className="absolute bottom-10 right-10 w-[350px] h-[350px] bg-[#DDD6C7]/35 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Bio, Profile Portrait & Core Intro */}
          <div className="lg:col-span-7 space-y-7 text-center lg:text-left">
            
            {/* Header row: Portrait Avatar + Status Pill */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5">
              
              {/* Profile Avatar Badge */}
              <div className="relative group">
                <div className="absolute -inset-1 bg-[#141619]/15 rounded-full blur-md opacity-70 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full p-[3px] bg-white overflow-hidden shadow-lg ring-1 ring-[#DDD7CD]">
                  <img
                    src="/somnath.png"
                    alt="Somnath Jamadar"
                    className="w-full h-full object-cover object-top rounded-full group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#141619]/5 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Floating Tech Mini-Badges */}
                <div className="absolute -top-1 -right-2 px-2.5 py-0.5 rounded-full bg-[#141619] text-[10px] font-mono text-[#F7F5F0] font-bold shadow-md">
                  Java 21
                </div>
                <div className="absolute -bottom-1 -left-2 px-2.5 py-0.5 rounded-full bg-[#24272E] text-[10px] font-mono text-[#EAE6DE] font-bold shadow-md">
                  Spring Boot
                </div>

                {/* Online pulse badge on avatar */}
                <span className="absolute bottom-1 right-2 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center shadow-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                </span>
              </div>

              {/* Status & University Tag */}
              <div className="space-y-2 text-center sm:text-left">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-[#DDD7CD] shadow-xs backdrop-blur-md">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span className="text-xs font-mono text-[#141619] font-semibold">
                    BE Computer Engineering @ SPPU (CGPA: {stats?.cgpa || '7.95'})
                  </span>
                </div>
                <div className="text-[11px] font-mono text-[#6B7280] flex items-center justify-center sm:justify-start gap-2">
                  <span className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Open for SDE Roles
                  </span>
                  <span>•</span>
                  <span>Backend & Full-Stack</span>
                </div>
              </div>

            </div>

            {/* Main Heading */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-6xl font-display font-extrabold tracking-tight text-[#141619] leading-none">
                Hi, I'm <span className="text-[#141619] underline decoration-[#A8A194] underline-offset-8 decoration-2">{profile?.name || 'Somnath Jamadar'}</span>
              </h1>
              
              <div className="h-10 flex items-center justify-center lg:justify-start">
                <p className="text-lg sm:text-2xl font-mono text-[#383D47] font-medium">
                  <span className="text-[#141619] font-bold">&gt; </span>
                  <span>{typedText}</span>
                  <span className="inline-block w-2.5 h-6 ml-1 bg-[#141619] animate-pulse align-middle"></span>
                </p>
              </div>
            </div>

            {/* Description Summary */}
            <p className="text-[#4D515A] text-sm sm:text-base leading-relaxed max-w-2xl font-normal">
              Final-year Computer Engineering undergraduate specializing in building resilient backend microservices, high-concurrency systems, and responsive full-stack applications with React. Reached the finals in 
              <strong className="text-[#141619] font-semibold"> 3 national hackathons </strong> 
              and delivered real-world software across web development & machine learning internships.
            </p>

            {/* Tech Badges Row */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1">
              {[
                'Java', 'Spring Boot', 'Microservices', 'Hibernate / JPA', 
                'Redis Cache', 'MySQL', 'React.js', 'AWS', 'Docker', 'REST APIs'
              ].map((tech) => (
                <span 
                  key={tech}
                  className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-[#EFECE6] border border-[#DDD7CD] text-[#24272E] hover:bg-white hover:border-[#141619] transition-all shadow-xs cursor-default"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              <a
                href="#projects"
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#141619] hover:bg-[#282B32] text-[#F7F5F0] font-semibold text-sm shadow-[0_4px_14px_rgba(20,22,25,0.2)] hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <span>View Engineering Projects</span>
                <ArrowRight className="w-4 h-4 text-[#DDD7CD]" />
              </a>

              <button
                onClick={onOpenTerminal}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-[#F2EFE9] text-[#141619] font-mono text-sm font-semibold border border-[#DDD7CD] shadow-xs hover:border-[#B8B2A6] transition-all"
              >
                <Terminal className="w-4 h-4 text-[#141619]" />
                <span>Launch Terminal</span>
              </button>

              <a
                href="#contact"
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-[#EFECE6] hover:bg-[#E5E0D8] text-[#141619] text-sm font-semibold border border-[#DDD7CD] transition-all"
              >
                <Mail className="w-4 h-4 text-emerald-700" />
                <span>Contact</span>
              </a>
            </div>

            {/* Social & Contact Links */}
            <div className="flex items-center justify-center lg:justify-start gap-5 pt-3 text-xs text-[#6B7280] font-mono">
              <a 
                href={profile?.github_url || 'https://github.com/somnath-jamadar09'} 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-[#141619] transition-colors font-medium"
              >
                <Github className="w-4 h-4 text-[#141619]" />
                <span>github.com/somnath-jamadar09</span>
              </a>
              <span className="text-[#DDD7CD]">•</span>
              <a 
                href={profile?.linkedin_url || 'https://www.linkedin.com/in/somnath-jamadar'} 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-[#141619] transition-colors font-medium"
              >
                <Linkedin className="w-4 h-4 text-[#141619]" />
                <span>in/somnath-jamadar</span>
              </a>
            </div>

          </div>

          {/* Right Column: System Telemetry Card */}
          <div className="lg:col-span-5">
            <div className="relative group">
              {/* Outer decorative subtle shadow */}
              <div className="absolute -inset-1 bg-[#141619]/10 rounded-2xl blur-md opacity-40 group-hover:opacity-60 transition duration-500"></div>

              {/* Main Card */}
              <div className="relative rounded-2xl bg-white/95 border border-[#DDD7CD] backdrop-blur-xl p-6 shadow-xl space-y-5">
                
                {/* Header of Telemetry Card */}
                <div className="flex items-center justify-between pb-3 border-b border-[#EFECE6]">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#141619]" />
                    <div className="w-3 h-3 rounded-full bg-[#5C6370]" />
                    <div className="w-3 h-3 rounded-full bg-[#A8A194]" />
                    <span className="text-xs font-mono text-[#383D47] font-semibold ml-2">somnath@system-node ~</span>
                  </div>
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#EAE6DE] text-[#141619] border border-[#DDD7CD] font-bold">
                    SYSTEM :: ACTIVE
                  </span>
                </div>

                {/* Key Metrics Grid */}
                <div className="grid grid-cols-2 gap-3 font-mono">
                  
                  <div className="p-3.5 rounded-xl bg-[#F7F5F0] border border-[#DDD7CD] hover:border-[#141619] hover:bg-white transition-all shadow-xs">
                    <div className="flex items-center justify-between text-xs text-[#6B7280] mb-1">
                      <span className="font-semibold">SPPU CGPA</span>
                      <ShieldCheck className="w-3.5 h-3.5 text-[#141619]" />
                    </div>
                    <div className="text-xl font-bold text-[#141619] tracking-tight">{profile?.cgpa || '7.95'} <span className="text-xs font-normal text-[#6B7280]">/ 10</span></div>
                    <div className="text-[10px] text-[#4D515A] font-medium mt-0.5">BE Computer Engg</div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#F7F5F0] border border-[#DDD7CD] hover:border-[#141619] hover:bg-white transition-all shadow-xs">
                    <div className="flex items-center justify-between text-xs text-[#6B7280] mb-1">
                      <span className="font-semibold">Hackathons</span>
                      <Zap className="w-3.5 h-3.5 text-amber-600" />
                    </div>
                    <div className="text-xl font-bold text-[#141619] tracking-tight">3x <span className="text-xs font-normal text-[#6B7280]">Finalist</span></div>
                    <div className="text-[10px] text-amber-800 font-medium mt-0.5">MIT ADT • VIT APEX • YOLO</div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#F7F5F0] border border-[#DDD7CD] hover:border-[#141619] hover:bg-white transition-all shadow-xs">
                    <div className="flex items-center justify-between text-xs text-[#6B7280] mb-1">
                      <span className="font-semibold">Credentials</span>
                      <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
                    </div>
                    <div className="text-lg font-bold text-[#141619] tracking-tight">IBM & ApnaCollege</div>
                    <div className="text-[10px] text-emerald-800 font-medium mt-0.5">Verified Badge & DSA</div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#F7F5F0] border border-[#DDD7CD] hover:border-[#141619] hover:bg-white transition-all shadow-xs">
                    <div className="flex items-center justify-between text-xs text-[#6B7280] mb-1">
                      <span className="font-semibold">Core Stack</span>
                      <Server className="w-3.5 h-3.5 text-[#141619]" />
                    </div>
                    <div className="text-lg font-bold text-[#141619] tracking-tight">Java & Spring</div>
                    <div className="text-[10px] text-[#4D515A] font-medium mt-0.5">Full-Stack & Microservices</div>
                  </div>

                </div>

                {/* Specialized Engineering Highlights */}
                <div className="space-y-2.5 pt-1">
                  <div className="text-xs font-mono text-[#141619] uppercase tracking-wider flex items-center gap-1.5 font-bold">
                    <Layers className="w-3.5 h-3.5 text-[#141619]" />
                    <span>Specialized Engineering Focus</span>
                  </div>

                  <div className="space-y-2 text-xs font-mono">
                    <div className="flex items-start gap-2 text-[#383D47] bg-[#F7F5F0] p-2.5 rounded-lg border border-[#DDD7CD]">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong className="text-[#141619]">High Concurrency:</strong> Redis distributed locks & transactional isolation against race conditions.</span>
                    </div>

                    <div className="flex items-start gap-2 text-[#383D47] bg-[#F7F5F0] p-2.5 rounded-lg border border-[#DDD7CD]">
                      <CheckCircle2 className="w-4 h-4 text-[#141619] shrink-0 mt-0.5" />
                      <span><strong className="text-[#141619]">Fintech Ledgers:</strong> Double-entry bookkeeping with optimistic locking & fraud detection.</span>
                    </div>

                    <div className="flex items-start gap-2 text-[#383D47] bg-[#F7F5F0] p-2.5 rounded-lg border border-[#DDD7CD]">
                      <CheckCircle2 className="w-4 h-4 text-indigo-700 shrink-0 mt-0.5" />
                      <span><strong className="text-[#141619]">AI Microservices:</strong> Async LLM embedding pipelines & Redis cache-aside routing.</span>
                    </div>
                  </div>
                </div>

                {/* Quick Interactive Terminal Hook */}
                <div 
                  onClick={onOpenTerminal}
                  className="p-3.5 rounded-xl bg-[#141619] text-[#F7F5F0] hover:bg-[#282B32] cursor-pointer transition-all flex items-center justify-between group/term shadow-md"
                >
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-[#EAE6DE] group-hover/term:animate-bounce" />
                    <span className="text-xs font-mono text-[#EAE6DE] font-medium">Run CLI: <span className="text-[#F7F5F0] font-semibold font-mono">"skills"</span></span>
                  </div>
                  <span className="text-xs font-mono text-[#DDD7CD] group-hover/term:translate-x-1 transition-transform font-bold">Press ~ &rarr;</span>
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
