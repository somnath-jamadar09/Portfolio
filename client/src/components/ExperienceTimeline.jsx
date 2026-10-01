import React, { useState } from 'react';
import { 
  Briefcase, 
  GraduationCap, 
  Calendar, 
  CheckCircle2, 
  Building2, 
  ExternalLink, 
  ShieldCheck 
} from 'lucide-react';

const ExperienceTimeline = ({ experiences = [], education = [] }) => {
  const [tab, setTab] = useState('experience');

  return (
    <section id="experience" className="py-16 sm:py-24 relative overflow-hidden">
      
      {/* Background Glow */}

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-10 sm:mb-12">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium border"
            style={{ background: 'rgba(59,130,246,0.08)', borderColor: 'rgba(59,130,246,0.2)', color: '#60A5FA' }}>
            <Briefcase className="w-3.5 h-3.5" />
            Career Milestones
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
            Experience & <span className="text-blue-400">Education</span>
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm lg:text-base max-w-xl mx-auto">
            Practical software engineering internships and academic milestones.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex justify-center mb-8 sm:mb-12">
          <div className="p-1 rounded-xl border flex items-center gap-1" style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.08)' }}>
            <button
              onClick={() => setTab('experience')}
              className={`flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                tab === 'experience' ? 'text-white' : 'text-slate-400 hover:text-white'
              }`}
              style={tab === 'experience' ? { background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.25)', color: '#60A5FA' } : {}}
            >
              <Briefcase className="w-4 h-4 shrink-0" />
              <span>Work Internships</span>
            </button>
            <button
              onClick={() => setTab('education')}
              className={`flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                tab === 'education' ? 'text-white' : 'text-slate-400 hover:text-white'
              }`}
              style={tab === 'education' ? { background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.25)', color: '#60A5FA' } : {}}
            >
              <GraduationCap className="w-4 h-4 shrink-0" />
              <span>Education</span>
            </button>
          </div>
        </div>

        {/* Timeline Content */}
        {tab === 'experience' ? (
          <div className="space-y-6 relative before:absolute before:inset-0 before:left-4 sm:before:left-5 md:before:left-1/2 before:-translate-x-px before:h-full before:w-0.5 before:bg-white/8">
            {experiences.map((exp, index) => {
              const highlights = exp.highlights || [];
              const skillsList = exp.skillsList || (exp.skills_used ? exp.skills_used.split(',') : []);

              return (
                <div
                  key={exp.id || index}
                  className={`relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group`}
                >
                  {/* Timeline Center Node */}
                  <div className="flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full border-2 border-white/20 bg-[#1A1A1A] text-white shadow-md absolute left-4 sm:left-5 md:left-1/2 -translate-x-1/2 z-10 group-hover:scale-110 group-hover:border-white/40 transition-all">
                    <Building2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white/60" />
                  </div>

                  {/* Experience Card */}
                  <div className="w-[calc(100%-2.5rem)] sm:w-[calc(100%-3.5rem)] md:w-[calc(50%-2.5rem)] ml-10 sm:ml-14 md:ml-0 rounded-2xl border p-4 sm:p-5 backdrop-blur-xl shadow-md transition-all"
                    style={{ background: 'rgba(8,15,30,0.85)', borderColor: 'rgba(255,255,255,0.06)' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(59,130,246,0.2)'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; }}>
                    
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-white/6 text-white/55 border border-white/8">
                        {exp.type || 'Internship'}
                      </span>
                      <div className="flex items-center gap-1 text-[11px] sm:text-xs font-mono text-white/35 font-medium">
                        <Calendar className="w-3.5 h-3.5 text-white/30 shrink-0" />
                        <span>{exp.duration}</span>
                      </div>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-white/90 group-hover:text-white transition-colors">
                      {exp.role}
                    </h3>
                    
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs font-mono text-white/45 mt-1 mb-3 font-semibold">
                      <span className="text-white/70 font-bold">{exp.company}</span>
                      <span>•</span>
                      <span className="text-white/35 font-normal">{exp.location}</span>
                    </div>

                    <p className="text-xs sm:text-sm text-white/45 leading-relaxed mb-4 font-normal">
                      {exp.description}
                    </p>

                    {/* Bullet Highlights */}
                    <div className="space-y-1.5 pt-2 border-t border-white/6 mb-4">
                      {highlights.map((hl, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-white/50">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span className="font-medium">{hl}</span>
                        </div>
                      ))}
                    </div>

                    {/* Skills Used */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {skillsList.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-white/[0.04] text-white/50 border border-white/8"
                        >
                          {skill.trim()}
                        </span>
                      ))}
                    </div>

                    {/* Verified Certificate / Proof Link */}
                    {exp.link && (
                      <div className="pt-3 border-t border-white/6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
                        <span className="text-[11px] font-mono text-emerald-400 font-semibold flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> Verified Internship Proof
                        </span>
                        <a
                          href={exp.link}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-white/90 text-[#0A0A0A] text-xs font-mono font-semibold transition-all group/link shadow-xs shrink-0"
                        >
                          <span>View Proof</span>
                          <ExternalLink className="w-3 h-3 group-hover/link:translate-x-0.5 transition-transform" />
                        </a>
                      </div>
                    )}

                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="space-y-6 relative before:absolute before:inset-0 before:left-4 sm:before:left-5 md:before:left-1/2 before:-translate-x-px before:h-full before:w-0.5 before:bg-white/8">
            {education.map((edu, index) => {
              return (
                <div
                  key={edu.id || index}
                  className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
                >
                  {/* Timeline Center Node */}
                  <div className="flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full border-2 border-white/20 bg-[#1A1A1A] text-white shadow-md absolute left-4 sm:left-5 md:left-1/2 -translate-x-1/2 z-10 group-hover:scale-110 group-hover:border-white/40 transition-all">
                    <GraduationCap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white/60" />
                  </div>

                  {/* Education Card */}
                  <div className="w-[calc(100%-2.5rem)] sm:w-[calc(100%-3.5rem)] md:w-[calc(50%-2.5rem)] ml-10 sm:ml-14 md:ml-0 rounded-2xl border p-4 sm:p-5 backdrop-blur-xl shadow-md transition-all"
                    style={{ background: 'rgba(8,15,30,0.85)', borderColor: 'rgba(255,255,255,0.06)' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(59,130,246,0.2)'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; }}>
                    
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      {edu.score ? (
                        <span className="px-2.5 py-0.5 rounded text-xs font-mono font-bold bg-white text-[#0A0A0A] border border-white">
                          {edu.score}
                        </span>
                      ) : (
                        <span className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-white/6 text-white/40 border border-white/8">
                          Completed
                        </span>
                      )}
                      <div className="flex items-center gap-1 text-[11px] sm:text-xs font-mono text-white/35 font-medium">
                        <Calendar className="w-3.5 h-3.5 text-white/30 shrink-0" />
                        <span>{edu.duration}</span>
                      </div>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-white/90 group-hover:text-white transition-colors">
                      {edu.degree}
                    </h3>
                    
                    <div className="text-xs font-mono text-white/45 mt-0.5 mb-3 font-semibold">
                      {edu.institution}
                    </div>

                    <p className="text-xs sm:text-sm text-white/45 leading-relaxed font-normal">
                      {edu.details}
                    </p>

                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};

export default ExperienceTimeline;
