import React from 'react';
import { 
  Trophy, 
  Award, 
  ExternalLink, 
  CheckCircle2, 
  ShieldCheck, 
  BookmarkCheck 
} from 'lucide-react';

const HackathonsCertificates = ({ achievements = [], certifications = [] }) => {
  return (
    <section id="achievements" className="py-24 relative overflow-hidden bg-[#0A0A0A]">
      
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/[0.015] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/60 text-xs font-mono font-semibold shadow-xs">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span>Honors & Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
            Hackathons & <span className="text-white underline decoration-white/20 underline-offset-8 decoration-2">Certifications</span>
          </h2>
          <p className="text-white/45 text-sm sm:text-base max-w-2xl mx-auto">
            Competitive national hackathon track record and industry-recognized certifications.
          </p>
        </div>

        <div className="space-y-16">
          
          {/* Hackathons Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-2.5 pb-2 border-b border-white/8">
              <Trophy className="w-5 h-5 text-amber-400" />
              <h3 className="text-xl font-bold text-white">National Hackathons & Contests</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {achievements.map((item, idx) => (
                <div
                  key={item.id || idx}
                  className="rounded-2xl bg-[#111111] border border-white/8 hover:border-white/16 p-6 backdrop-blur-xl transition-all duration-300 hover:shadow-xl hover:shadow-black/50 flex flex-col justify-between group relative overflow-hidden"
                >
                  {/* Top line */}
                  <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                        {item.rank_badge}
                      </span>
                      <span className="text-[11px] font-mono text-white/35 font-medium">{item.domain}</span>
                    </div>

                    <h4 className="text-lg font-bold text-white/90 group-hover:text-white transition-colors">
                      {item.title}
                    </h4>

                    <p className="text-xs font-mono text-white/45 font-semibold">
                      {item.event_name}
                    </p>

                    <p className="text-xs sm:text-sm text-white/40 leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-white/6 flex items-center justify-between">
                    <span className="text-[11px] font-mono text-emerald-400 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Finalist Standing
                    </span>

                    {item.link ? (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-white/90 text-[#0A0A0A] text-xs font-mono font-semibold transition-all shadow-xs"
                        title="View Proof"
                      >
                        <span>View Proof</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <span className="text-[10px] font-mono text-white/25 italic">No proof link</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-2.5 pb-2 border-b border-white/8">
              <Award className="w-5 h-5 text-white/50" />
              <h3 className="text-xl font-bold text-white">Verified Certifications</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certifications.map((cert, idx) => (
                <div
                  key={cert.id || idx}
                  className="rounded-2xl bg-[#111111] border border-white/8 hover:border-white/16 p-6 backdrop-blur-xl transition-all duration-300 hover:shadow-xl hover:shadow-black/50 flex flex-col sm:flex-row items-start gap-5 group"
                >
                  <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/8 text-white/50 group-hover:scale-110 transition-transform shrink-0 shadow-xs">
                    <BookmarkCheck className="w-8 h-8" />
                  </div>

                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-base font-bold text-white/90 group-hover:text-white transition-colors">
                        {cert.title}
                      </h4>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium bg-white/6 text-white/50 border border-white/8">
                        {cert.issuer}
                      </span>
                    </div>

                    <div className="text-xs font-mono text-white/40 font-semibold">
                      {cert.badge_name}
                    </div>

                    <p className="text-xs sm:text-sm text-white/40 leading-relaxed font-normal">
                      {cert.description}
                    </p>

                    <div className="pt-2">
                      {cert.link ? (
                        <a
                          href={cert.link}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-white/90 text-[#0A0A0A] text-xs font-mono font-semibold transition-all group/link shadow-xs"
                        >
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                          <span>View Verified Credential</span>
                          <ExternalLink className="w-3 h-3 group-hover/link:translate-x-0.5 transition-transform" />
                        </a>
                      ) : (
                        <span className="text-[10px] font-mono text-white/25 italic">Credential link unavailable</span>
                      )}
                    </div>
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
