import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Briefcase, 
  GraduationCap, 
  Calendar, 
  CheckCircle2, 
  Building2, 
  ExternalLink, 
  ShieldCheck,
  Sparkles
} from 'lucide-react';

const ExperienceTimeline = ({ experiences = [], education = [] }) => {
  const [tab, setTab] = useState('experience');

  return (
    <section id="experience" className="py-12 sm:py-16 relative overflow-hidden bg-slate-50/50">
      
      {/* Decorative ambient background accents */}
      <div className="absolute top-1/4 -right-20 w-80 h-80 bg-blue-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-indigo-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-3 mb-5 sm:mb-7"
        >
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-mono font-semibold border border-blue-200 bg-blue-50 text-blue-700 shadow-2xs">
            <Briefcase className="w-3.5 h-3.5" />
            Track Record
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Work Experience & <span className="text-blue-600">Education</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto">
            Practical software engineering internships and academic milestones in Computer Engineering.
          </p>
        </motion.div>

        {/* Tab Switcher */}
        <div className="flex justify-center mb-5 sm:mb-7">
          <div className="p-1 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center gap-1.5">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setTab('experience')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                tab === 'experience'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Briefcase className="w-4 h-4 shrink-0" />
              <span>Work Internships</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setTab('education')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                tab === 'education'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <GraduationCap className="w-4 h-4 shrink-0" />
              <span>Education</span>
            </motion.button>
          </div>
        </div>

        {/* Timeline Content */}
        {tab === 'experience' ? (
          <div className="space-y-8 relative before:absolute before:inset-0 before:left-4 sm:before:left-5 md:before:left-1/2 before:-translate-x-px before:h-full before:w-0.5 before:bg-slate-200">
            {experiences.map((exp, index) => {
              const highlights = exp.highlights || [];
              const skillsList = exp.skillsList || (exp.skills_used ? exp.skills_used.split(',') : []);

              return (
                <motion.div
                  key={exp.id || index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
                >
                  {/* Timeline Center Node */}
                  <div className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-blue-500 bg-white text-blue-600 shadow-md shadow-blue-500/20 absolute left-4 sm:left-5 md:left-1/2 -translate-x-1/2 z-10 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <Building2 className="w-4 h-4" />
                  </div>

                  {/* Experience Card */}
                  <div className="w-[calc(100%-2.75rem)] sm:w-[calc(100%-3.5rem)] md:w-[calc(50%-2.5rem)] ml-11 sm:ml-14 md:ml-0 rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-md shadow-slate-100/80 transition-all duration-300 hover:shadow-xl hover:border-blue-300">
                    
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="px-2.5 py-0.5 rounded-md text-[10px] sm:text-[11px] font-mono font-bold bg-blue-50 text-blue-700 border border-blue-200">
                        {exp.type || 'Internship'}
                      </span>
                      <div className="flex items-center gap-1 text-xs font-mono text-slate-500 font-medium">
                        <Calendar className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                        <span>{exp.duration}</span>
                      </div>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {exp.role}
                    </h3>
                    
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs font-mono text-slate-500 mt-0.5 mb-3 font-semibold">
                      <span className="text-slate-800 font-bold">{exp.company}</span>
                      <span>•</span>
                      <span className="text-slate-500 font-normal">{exp.location}</span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4 font-normal">
                      {exp.description}
                    </p>

                    {/* Bullet Highlights */}
                    <div className="space-y-1.5 pt-3 border-t border-slate-100 mb-4">
                      {highlights.map((hl, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span className="font-medium">{hl}</span>
                        </div>
                      ))}
                    </div>

                    {/* Skills Used */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {skillsList.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2.5 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-slate-50 text-slate-700 border border-slate-200"
                        >
                          {skill.trim()}
                        </span>
                      ))}
                    </div>

                    {/* Verified Certificate / Proof Link */}
                    {exp.link && (
                      <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
                        <span className="text-xs font-mono text-emerald-700 font-semibold flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Verified Internship Proof
                        </span>
                        <a
                          href={exp.link}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-mono font-semibold border border-blue-200 transition-all shrink-0"
                        >
                          <span>View Proof</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    )}

                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="space-y-8 relative before:absolute before:inset-0 before:left-4 sm:before:left-5 md:before:left-1/2 before:-translate-x-px before:h-full before:w-0.5 before:bg-slate-200">
            {education.map((edu, index) => {
              return (
                <motion.div
                  key={edu.id || index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
                >
                  {/* Timeline Center Node */}
                  <div className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-indigo-500 bg-white text-indigo-600 shadow-md shadow-indigo-500/20 absolute left-4 sm:left-5 md:left-1/2 -translate-x-1/2 z-10 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                    <GraduationCap className="w-4 h-4" />
                  </div>

                  {/* Education Card */}
                  <div className="w-[calc(100%-2.75rem)] sm:w-[calc(100%-3.5rem)] md:w-[calc(50%-2.5rem)] ml-11 sm:ml-14 md:ml-0 rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-md shadow-slate-100/80 transition-all duration-300 hover:shadow-xl hover:border-indigo-300">
                    
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      {edu.score ? (
                        <span className="px-2.5 py-0.5 rounded-md text-xs font-mono font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                          {edu.score}
                        </span>
                      ) : (
                        <span className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-slate-100 text-slate-600 border border-slate-200">
                          Completed
                        </span>
                      )}
                      <div className="flex items-center gap-1 text-xs font-mono text-slate-500 font-medium">
                        <Calendar className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                        <span>{edu.duration}</span>
                      </div>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                      {edu.degree}
                    </h3>
                    
                    <div className="text-xs font-mono text-slate-600 mt-0.5 mb-3 font-semibold">
                      {edu.institution}
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      {edu.details}
                    </p>

                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};

export default ExperienceTimeline;
