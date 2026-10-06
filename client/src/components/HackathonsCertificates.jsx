import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award, ExternalLink, CheckCircle2, ShieldCheck, BookmarkCheck, Sparkles } from 'lucide-react';

const HackathonsCertificates = ({ achievements = [], certifications = [] }) => {
  return (
    <section id="achievements" className="py-12 sm:py-16 relative overflow-hidden bg-white">

      {/* Decorative ambient background accents */}
      <div className="absolute top-1/3 -left-20 w-80 h-80 bg-amber-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 -right-20 w-80 h-80 bg-blue-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-3 mb-6 sm:mb-8"
        >
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-mono font-semibold border border-amber-200 bg-amber-50 text-amber-700 shadow-2xs">
            <Trophy className="w-3.5 h-3.5 text-amber-600" />
            Competitive Honors & Credentials
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Hackathons & <span className="text-amber-600">Certifications</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-lg mx-auto">
            National hackathon finalist track record and verified enterprise-grade engineering credentials.
          </p>
        </motion.div>

        <div className="space-y-8 sm:space-y-10">

          {/* Hackathons Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-200">
              <div className="p-2 rounded-lg bg-amber-50 border border-amber-200 text-amber-600">
                <Trophy className="w-4 h-4 shrink-0" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">National Hackathon Achievements</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {achievements.map((item, idx) => (
                <motion.div
                  key={item.id || idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={{ y: -6, transition: { duration: 0.25 } }}
                  className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-md shadow-slate-100/80 hover:shadow-xl hover:border-amber-300 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-md text-[10px] font-mono font-bold border border-amber-200 bg-amber-50 text-amber-700 shrink-0">
                        {item.rank_badge}
                      </span>
                      <span className="text-[11px] font-mono text-slate-500 truncate">{item.domain}</span>
                    </div>

                    <h4 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-amber-600 transition-colors leading-snug">
                      {item.title}
                    </h4>

                    <p className="text-xs font-mono text-slate-500 font-semibold">{item.event_name}</p>

                    <p className="text-xs text-slate-600 leading-relaxed font-normal">{item.description}</p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                    <span className="text-xs font-mono text-emerald-700 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Finalist
                    </span>
                    {item.link ? (
                      <a 
                        href={item.link} 
                        target="_blank" 
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-all shrink-0 shadow-xs"
                      >
                        <span>View</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <span className="text-[11px] font-mono text-slate-400 italic">Verified</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-200">
              <div className="p-2 rounded-lg bg-blue-50 border border-blue-200 text-blue-600">
                <Award className="w-4 h-4 shrink-0" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Verified Technical Certifications</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {certifications.map((cert, idx) => (
                <motion.div
                  key={cert.id || idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  whileHover={{ y: -5, transition: { duration: 0.25 } }}
                  className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-md shadow-slate-100/80 hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col sm:flex-row items-start gap-4 group"
                >
                  <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-blue-600 shrink-0 group-hover:scale-110 transition-transform">
                    <BookmarkCheck className="w-6 h-6" />
                  </div>

                  <div className="flex-1 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                        {cert.title}
                      </h4>
                      <span className="text-xs font-mono text-slate-500 font-medium">{cert.issue_date}</span>
                    </div>

                    <p className="text-xs font-mono text-slate-500 font-semibold">{cert.issuer}</p>

                    {cert.skills_covered && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {cert.skills_covered.split(',').map((s, i) => (
                          <span key={i} className="px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-slate-100 text-slate-700 border border-slate-200">
                            {s.trim()}
                          </span>
                        ))}
                      </div>
                    )}

                    {cert.credential_url && (
                      <div className="pt-2">
                        <a
                          href={cert.credential_url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                        >
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span>View Verified Credential</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default HackathonsCertificates;
