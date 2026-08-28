import React from 'react';
import { 
  Code2, 
  Server, 
  Database, 
  ShieldCheck, 
  GraduationCap, 
  Layers, 
  Cpu, 
  CheckCircle2, 
  Mail, 
  Linkedin, 
  Github, 
  Zap, 
  Activity, 
  Clock 
} from 'lucide-react';

const AboutSection = ({ profile, stats }) => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      
      {/* Dynamic Background Glows */}
      <div className="absolute top-1/3 -left-20 w-[450px] h-[450px] bg-[#E8E2D5]/35 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 -right-20 w-[400px] h-[400px] bg-[#DDD6C7]/30 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAE6DE] border border-[#DDD7CD] text-[#141619] text-xs font-mono font-semibold shadow-xs">
            <Layers className="w-3.5 h-3.5 text-[#141619]" />
            <span>Engineering Profile & Technical Foundation</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-[#141619] tracking-tight">
            Software Engineering & <span className="text-[#141619] underline decoration-[#B8B2A6] underline-offset-8 decoration-2">Core Foundation</span>
          </h2>
          <p className="text-[#4D515A] text-sm sm:text-base max-w-2xl mx-auto">
            Specializing in high-throughput enterprise systems, robust distributed patterns, and responsive full-stack applications.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Column: Live Engineering Matrix & Telemetry Radar */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="rounded-2xl bg-white/95 border border-[#DDD7CD] p-6 sm:p-7 backdrop-blur-xl shadow-lg relative group overflow-hidden flex flex-col justify-between h-full hover:border-[#141619] hover:shadow-xl transition-all duration-300">
              
              {/* Top ambient stripe */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#141619]" />

              {/* Top Telemetry Header */}
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#EFECE6]">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                    </span>
                    <span className="text-xs font-mono text-[#141619] font-bold">ENGINEERING NODE :: ONLINE</span>
                  </div>
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#EAE6DE] text-[#141619] border border-[#DDD7CD] font-semibold">
                    JVM 21 • ACTIVE
                  </span>
                </div>

                {/* Performance & Concurrency Card */}
                <div className="relative p-5 rounded-2xl bg-[#F7F5F0] border border-[#DDD7CD] overflow-hidden">
                  <div className="relative space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-[#141619] font-semibold flex items-center gap-1.5">
                        <Activity className="w-3.5 h-3.5 text-[#141619]" />
                        Concurrency & Thread Safety
                      </span>
                      <span className="text-[11px] font-mono text-emerald-700 font-bold">0.00% Race Conditions</span>
                    </div>

                    {/* Progress meters */}
                    <div className="space-y-2.5">
                      <div className="space-y-1">
                        <div className="flex justify-between text-[10px] font-mono text-[#4D515A] font-medium">
                          <span>Thread Lock Isolation (Redis SETNX)</span>
                          <span className="text-[#141619] font-bold">100% Guaranteed</span>
                        </div>
                        <div className="w-full h-1.5 bg-[#DDD7CD] rounded-full overflow-hidden">
                          <div className="h-full bg-[#141619] rounded-full w-full" />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between text-[10px] font-mono text-[#4D515A] font-medium">
                          <span>ACID Optimistic Locking (@Version)</span>
                          <span className="text-[#141619] font-bold">Active</span>
                        </div>
                        <div className="w-full h-1.5 bg-[#DDD7CD] rounded-full overflow-hidden">
                          <div className="h-full bg-[#383D47] rounded-full w-[95%]" />
                        </div>
                      </div>
                    </div>

                    <div className="pt-1 flex items-center justify-between text-[10px] font-mono text-[#6B7280] font-medium">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#141619]" />
                        Lock Latency: &lt;2ms
                      </span>
                      <span className="flex items-center gap-1 text-emerald-700 font-semibold">
                        <ShieldCheck className="w-3 h-3 text-emerald-600" />
                        Zero-Oversell Verified
                      </span>
                    </div>
                  </div>
                </div>

                {/* Quick Academic & Engineering Specs */}
                <div className="w-full grid grid-cols-2 gap-2.5 font-mono text-xs text-left">
                  <div className="p-3 rounded-xl bg-[#F7F5F0] border border-[#DDD7CD] hover:border-[#141619] hover:bg-white transition-all shadow-xs">
                    <span className="text-[10px] text-[#6B7280] uppercase font-semibold block">Education</span>
                    <span className="text-[#141619] font-bold">BE Computer Engg</span>
                    <span className="text-[10px] text-[#4D515A] block font-medium">SPPU University</span>
                  </div>

                  <div className="p-3 rounded-xl bg-[#F7F5F0] border border-[#DDD7CD] hover:border-[#141619] hover:bg-white transition-all shadow-xs">
                    <span className="text-[10px] text-[#6B7280] uppercase font-semibold block">Academic Score</span>
                    <span className="text-[#141619] font-bold">{profile?.cgpa || '7.95'} CGPA</span>
                    <span className="text-[10px] text-[#6B7280] block font-medium">Final Year</span>
                  </div>

                  <div className="p-3 rounded-xl bg-[#F7F5F0] border border-[#DDD7CD] hover:border-[#141619] hover:bg-white transition-all shadow-xs">
                    <span className="text-[10px] text-[#6B7280] uppercase font-semibold block">Hackathons</span>
                    <span className="text-[#141619] font-bold">3x Finalist</span>
                    <span className="text-[10px] text-[#6B7280] block font-medium">MIT ADT, VIT APEX</span>
                  </div>

                  <div className="p-3 rounded-xl bg-[#F7F5F0] border border-[#DDD7CD] hover:border-[#141619] hover:bg-white transition-all shadow-xs">
                    <span className="text-[10px] text-[#6B7280] uppercase font-semibold block">Primary Stack</span>
                    <span className="text-[#141619] font-bold">Java & Spring</span>
                    <span className="text-[10px] text-[#6B7280] block font-medium">React + REST APIs</span>
                  </div>
                </div>

              </div>

              {/* Social profile buttons */}
              <div className="w-full flex items-center justify-center gap-2 pt-4 border-t border-[#EFECE6] mt-4">
                <a
                  href="https://github.com/somnath-jamadar09"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#EFECE6] hover:bg-[#E5E0D8] text-xs font-mono text-[#141619] border border-[#DDD7CD] transition-all font-semibold shadow-xs"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/somnath-jamadar"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#EFECE6] hover:bg-[#E5E0D8] text-xs font-mono text-[#141619] border border-[#DDD7CD] transition-all font-semibold shadow-xs"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href="mailto:jamadarsomnath0930@gmail.com"
                  className="p-2.5 rounded-xl bg-[#EFECE6] hover:bg-[#E5E0D8] text-[#141619] border border-[#DDD7CD] transition-colors shadow-xs"
                  title="Send Direct Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>

            </div>
          </div>

          {/* Right Column: Engineering Philosophy & Competencies */}
          <div className="lg:col-span-7 space-y-6 flex flex-col justify-between">
            <div className="rounded-2xl bg-white/95 border border-[#DDD7CD] p-6 sm:p-8 backdrop-blur-xl shadow-lg space-y-5 hover:border-[#141619] transition-all duration-300">
              
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#EAE6DE] text-[#141619] border border-[#DDD7CD] shadow-xs">
                  <Code2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#141619] font-display">Engineering Mindset & System Reliability</h3>
                  <p className="text-xs font-mono text-[#4D515A] font-semibold">Clean Code • Concurrency Control • Enterprise Scalability</p>
                </div>
              </div>

              <p className="text-[#4D515A] text-sm sm:text-base leading-relaxed">
                I am a final-year Computer Engineering undergraduate at 
                <strong className="text-[#141619] font-semibold"> Savitribai Phule Pune University (SPPU)</strong> with an academic score of <strong className="text-[#141619] font-semibold">CGPA {profile?.cgpa || '7.95'}</strong>. 
                My focus centers on engineering robust backend architectures, distributed transaction safety, and clean full-stack web applications.
              </p>

              <p className="text-[#4D515A] text-sm sm:text-base leading-relaxed">
                Having reached the finals in <strong className="text-[#141619] font-semibold">3 national hackathons </strong> 
                (including MIT ADT Fintech Top 7 and VIT APEX Top 50 out of 2,300+ teams), I build production-grade solutions using Spring Boot, Hibernate/JPA, Redis distributed locking, and modern React interfaces.
              </p>

              {/* 4 Pillars Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                
                <div className="p-4 rounded-xl bg-[#F7F5F0] border border-[#DDD7CD] hover:border-[#141619] hover:bg-white transition-all duration-300 flex items-start gap-3 group/p1 shadow-xs">
                  <div className="p-2 rounded-lg bg-[#EAE6DE] text-[#141619] group-hover/p1:scale-105 transition-transform">
                    <Server className="w-4 h-4" />
                  </div>
                  <div className="text-xs space-y-0.5">
                    <span className="text-[#141619] font-bold block transition-colors">Java & Spring Boot Core</span>
                    <span className="text-[#4D515A] leading-snug">Spring MVC, Security (JWT), Data JPA, Hibernate ORM, RESTful API design.</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#F7F5F0] border border-[#DDD7CD] hover:border-[#141619] hover:bg-white transition-all duration-300 flex items-start gap-3 group/p2 shadow-xs">
                  <div className="p-2 rounded-lg bg-[#EAE6DE] text-[#141619] group-hover/p2:scale-105 transition-transform">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div className="text-xs space-y-0.5">
                    <span className="text-[#141619] font-bold block transition-colors">Concurrency & Distributed Safety</span>
                    <span className="text-[#4D515A] leading-snug">Redis distributed locks (`SETNX`), Optimistic Locking (`@Version`), ACID flows.</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#F7F5F0] border border-[#DDD7CD] hover:border-[#141619] hover:bg-white transition-all duration-300 flex items-start gap-3 group/p3 shadow-xs">
                  <div className="p-2 rounded-lg bg-[#EAE6DE] text-[#141619] group-hover/p3:scale-105 transition-transform">
                    <Layers className="w-4 h-4" />
                  </div>
                  <div className="text-xs space-y-0.5">
                    <span className="text-[#141619] font-bold block transition-colors">Full-Stack React & Modern UI</span>
                    <span className="text-[#4D515A] leading-snug">Interactive frontend web applications, TailwindCSS, and client-side integration.</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#F7F5F0] border border-[#DDD7CD] hover:border-[#141619] hover:bg-white transition-all duration-300 flex items-start gap-3 group/p4 shadow-xs">
                  <div className="p-2 rounded-lg bg-[#EAE6DE] text-[#141619] group-hover/p4:scale-105 transition-transform">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <div className="text-xs space-y-0.5">
                    <span className="text-[#141619] font-bold block transition-colors">AI & ML Microservices</span>
                    <span className="text-[#4D515A] leading-snug">TensorFlow, PyTorch, Gemini & OpenAI APIs with `@Async` background queues.</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Academic Credential Banner */}
            <div className="p-5 rounded-2xl bg-[#EFECE6] border border-[#DDD7CD] flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-white text-[#141619] shadow-xs border border-[#DDD7CD]">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#141619]">BE in Computer Engineering</h4>
                  <p className="text-xs text-[#4D515A] font-medium">SPPU University • 2023 - Present • Computer Engineering Specialization</p>
                </div>
              </div>
              <span className="px-4 py-1.5 rounded-full text-xs font-mono font-bold bg-[#141619] text-[#F7F5F0] shadow-xs">
                CGPA: {profile?.cgpa || '7.95'}
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutSection;
