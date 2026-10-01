import React from 'react';
import { Trophy, Award, ExternalLink, CheckCircle2, ShieldCheck, BookmarkCheck } from 'lucide-react';

const HackathonsCertificates = ({ achievements = [], certifications = [] }) => {
  return (
    <section id="achievements" className="py-16 sm:py-24 relative overflow-hidden">

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center space-y-3 mb-10 sm:mb-14">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium border"
            style={{ background: 'rgba(245,158,11,0.08)', borderColor: 'rgba(245,158,11,0.2)', color: '#FCD34D' }}>
            <Trophy className="w-3.5 h-3.5" />
            Honors & Credentials
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
            Hackathons & <span className="text-amber-400">Certifications</span>
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm lg:text-base max-w-lg mx-auto">
            National hackathon finalist track record and industry-recognized certifications.
          </p>
        </div>

        <div className="space-y-10 sm:space-y-14">

          {/* Hackathons */}
          <div className="space-y-4 sm:space-y-5">
            <div className="flex items-center gap-2.5 pb-3 border-b border-white/6">
              <Trophy className="w-4 h-4 text-amber-400 shrink-0" />
              <h3 className="text-base font-bold text-white">National Hackathons</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {achievements.map((item, idx) => (
                <div
                  key={item.id || idx}
                  className="rounded-2xl border p-4 sm:p-5 backdrop-blur-xl transition-all duration-300 flex flex-col justify-between group"
                  style={{ background: 'rgba(8,15,30,0.85)', borderColor: 'rgba(255,255,255,0.06)' }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(245,158,11,0.25)'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold border shrink-0"
                        style={{ background: 'rgba(245,158,11,0.1)', borderColor: 'rgba(245,158,11,0.25)', color: '#FCD34D' }}>
                        {item.rank_badge}
                      </span>
                      <span className="text-[10px] sm:text-[11px] font-mono text-slate-500 truncate">{item.domain}</span>
                    </div>

                    <h4 className="text-sm font-bold text-slate-100 group-hover:text-white transition-colors">
                      {item.title}
                    </h4>

                    <p className="text-xs font-mono text-slate-400 font-semibold">{item.event_name}</p>

                    <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
                  </div>

                  <div className="pt-3 sm:pt-4 mt-3 border-t border-white/6 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono text-emerald-400 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" /> Finalist
                    </span>
                    {item.link ? (
                      <a href={item.link} target="_blank" rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold text-white transition-all shrink-0 shadow-xs"
                        style={{ background: 'linear-gradient(135deg, #3B82F6, #6D28D9)' }}>
                        <span>View</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <span className="text-[10px] font-mono text-slate-600 italic">No link</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-4 sm:space-y-5">
            <div className="flex items-center gap-2.5 pb-3 border-b border-white/6">
              <Award className="w-4 h-4 text-blue-400 shrink-0" />
              <h3 className="text-base font-bold text-white">Verified Certifications</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              {certifications.map((cert, idx) => (
                <div
                  key={cert.id || idx}
                  className="rounded-2xl border p-4 sm:p-5 backdrop-blur-xl transition-all duration-300 flex flex-col sm:flex-row items-start gap-3.5 sm:gap-4 group"
                  style={{ background: 'rgba(8,15,30,0.85)', borderColor: 'rgba(255,255,255,0.06)' }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(59,130,246,0.2)'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'}
                >
                  <div className="p-2.5 sm:p-3 rounded-xl border shrink-0" style={{ background: 'rgba(59,130,246,0.1)', borderColor: 'rgba(59,130,246,0.2)', color: '#60A5FA' }}>
                    <BookmarkCheck className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>

                  <div className="space-y-2 flex-1 min-w-0">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h4 className="text-sm font-bold text-slate-100 group-hover:text-white transition-colors">
                        {cert.title}
                      </h4>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-medium border text-slate-400 shrink-0"
                        style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.08)' }}>
                        {cert.issuer}
                      </span>
                    </div>

                    <div className="text-xs font-mono text-slate-500">{cert.badge_name}</div>
                    <p className="text-xs text-slate-400 leading-relaxed">{cert.description}</p>

                    {cert.link ? (
                      <a href={cert.link} target="_blank" rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white transition-all mt-1"
                        style={{ background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.25)', color: '#60A5FA' }}>
                        <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                        <span>View Credential</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    ) : (
                      <span className="text-[10px] font-mono text-slate-600 italic">Link unavailable</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HackathonsCertificates;
