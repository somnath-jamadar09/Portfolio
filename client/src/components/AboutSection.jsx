import React from 'react';
import { 
  Code2, 
  Server, 
  GraduationCap, 
  Layers, 
  Cpu, 
  Zap 
} from 'lucide-react';

const AboutSection = ({ profile, stats }) => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      
      {/* Dynamic Background Glows */}
      <div className="absolute top-1/3 -left-20 w-[450px] h-[450px] bg-white/[0.02] rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 -right-20 w-[400px] h-[400px] bg-emerald-500/[0.03] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/60 text-xs font-mono font-semibold shadow-xs">
            <Layers className="w-3.5 h-3.5 text-white/40" />
            <span>Engineering Profile & Technical Foundation</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
            Software Engineering & <span className="text-white underline decoration-white/20 underline-offset-8 decoration-2">Core Foundation</span>
          </h2>
          <p className="text-white/45 text-sm sm:text-base max-w-2xl mx-auto">
            Specializing in high-throughput enterprise systems, robust distributed patterns, and responsive full-stack applications.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          
          {/* Engineering Philosophy & Competencies */}
          <div className="rounded-2xl bg-[#111111] border border-white/8 p-6 sm:p-8 backdrop-blur-xl shadow-lg space-y-5 hover:border-white/15 transition-all duration-300">
            
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-white/6 text-white/70 border border-white/8 shadow-xs">
                <Code2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white font-display">Engineering Mindset & System Reliability</h3>
                <p className="text-xs font-mono text-white/40 font-semibold">Clean Code • Concurrency Control • Enterprise Scalability</p>
              </div>
            </div>

            <p className="text-white/50 text-sm sm:text-base leading-relaxed">
              I am a final-year Computer Engineering undergraduate at 
              <strong className="text-white/80 font-semibold"> Savitribai Phule Pune University (SPPU)</strong> with an academic score of <strong className="text-white/80 font-semibold">CGPA {profile?.cgpa || '8.00+'}</strong>. 
              My focus centers on engineering robust backend architectures, distributed transaction safety, and clean full-stack web applications.
            </p>

            <p className="text-white/50 text-sm sm:text-base leading-relaxed">
              Having reached the finals in <strong className="text-white/80 font-semibold">3 national hackathons </strong> 
              (including MIT ADT Fintech Top 7 and VIT APEX Top 50 out of 2,300+ teams), I build production-grade solutions using Spring Boot, Hibernate/JPA, Redis distributed locking, and modern React interfaces.
            </p>

            {/* 4 Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              
              <div className="p-4 rounded-xl bg-white/[0.04] border border-white/8 hover:border-white/16 hover:bg-white/[0.07] transition-all duration-300 flex items-start gap-3 group/p1 shadow-xs">
                <div className="p-2 rounded-lg bg-white/6 text-white/60 group-hover/p1:scale-105 transition-transform">
                  <Server className="w-4 h-4" />
                </div>
                <div className="text-xs space-y-0.5">
                  <span className="text-white/80 font-bold block transition-colors">Java & Spring Boot Core</span>
                  <span className="text-white/40 leading-snug">Spring MVC, Security (JWT), Data JPA, Hibernate ORM, RESTful API design.</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.04] border border-white/8 hover:border-white/16 hover:bg-white/[0.07] transition-all duration-300 flex items-start gap-3 group/p2 shadow-xs">
                <div className="p-2 rounded-lg bg-white/6 text-white/60 group-hover/p2:scale-105 transition-transform">
                  <Zap className="w-4 h-4" />
                </div>
                <div className="text-xs space-y-0.5">
                  <span className="text-white/80 font-bold block transition-colors">Concurrency & Distributed Safety</span>
                  <span className="text-white/40 leading-snug">Redis distributed locks (`SETNX`), Optimistic Locking (`@Version`), ACID flows.</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.04] border border-white/8 hover:border-white/16 hover:bg-white/[0.07] transition-all duration-300 flex items-start gap-3 group/p3 shadow-xs">
                <div className="p-2 rounded-lg bg-white/6 text-white/60 group-hover/p3:scale-105 transition-transform">
                  <Layers className="w-4 h-4" />
                </div>
                <div className="text-xs space-y-0.5">
                  <span className="text-white/80 font-bold block transition-colors">Full-Stack React & Modern UI</span>
                  <span className="text-white/40 leading-snug">Interactive frontend web applications, TailwindCSS, and client-side integration.</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.04] border border-white/8 hover:border-white/16 hover:bg-white/[0.07] transition-all duration-300 flex items-start gap-3 group/p4 shadow-xs">
                <div className="p-2 rounded-lg bg-white/6 text-white/60 group-hover/p4:scale-105 transition-transform">
                  <Cpu className="w-4 h-4" />
                </div>
                <div className="text-xs space-y-0.5">
                  <span className="text-white/80 font-bold block transition-colors">AI & ML Microservices</span>
                  <span className="text-white/40 leading-snug">TensorFlow, PyTorch, Gemini & OpenAI APIs with `@Async` background queues.</span>
                </div>
              </div>

            </div>
          </div>

          {/* Academic Credential Banner */}
          <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/8 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-white/6 text-white/60 shadow-xs border border-white/8">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white/80">BE in Computer Engineering</h4>
                <p className="text-xs text-white/40 font-medium">SPPU University • 2023 - Present • Computer Engineering Specialization</p>
              </div>
            </div>
            <span className="px-4 py-1.5 rounded-full text-xs font-mono font-bold bg-white text-[#0A0A0A] shadow-xs">
              CGPA: {profile?.cgpa || '8.00+'}
            </span>
          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutSection;
