import React from 'react';
import { Trophy, Award, ExternalLink, CheckCircle2, BookmarkCheck } from 'lucide-react';
import ChapterHeader from './ChapterHeader';

export default function HackathonsCertificates({ achievements = [], certifications = [] }) {
  const handleCardMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--gx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--gy', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="honors"
      aria-labelledby="honors-title"
      data-section="honors"
      data-station="honors"
      className="relative section-y"
    >
      <div className="container-x">
        <ChapterHeader
          id="honors-title"
          numeral="05"
          eyebrow="05 — GET /honors"
          title="Hackathons & credentials"
          narration="National hackathon finals under 36-hour pressure and verified engineering proofs."
        />

        {/* Hackathons Grid */}
        <div className="mb-10 sm:mb-14">
          <div className="flex items-center justify-center lg:justify-start gap-3 pb-4 mb-6 border-b border-[#1b283a]">
            <span className="w-9 h-9 rounded-xl bg-[#ffd9a81a] border border-[#ffd9a844] text-[#ffd9a8] flex items-center justify-center">
              <Trophy className="w-4 h-4" />
            </span>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#ffd9a8]">
              National Hackathon Finals ({achievements.length})
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {achievements.map((item, idx) => (
              <article
                key={item.id || idx}
                onMouseMove={handleCardMove}
                className="tilt-card card p-5 flex flex-col justify-between hover:border-[#ffd9a866] transition-all duration-300"
              >
                <span className="tilt-card__spot" aria-hidden="true" />
                <div className="relative z-10 space-y-3">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold border border-[#ffd9a855] bg-[#ffd9a814] text-[#ffd9a8]">
                      {item.rank_badge}
                    </span>
                    <span className="text-[11px] font-mono text-[#9dadbe] truncate">{item.domain}</span>
                  </div>

                  <h4 className="text-base font-bold text-[#f5f8fb] leading-snug">{item.title}</h4>
                  <p className="text-xs font-mono text-[#5cc8ff] font-medium">{item.event_name}</p>
                  <p className="text-xs text-[#9dadbe] leading-relaxed">{item.description}</p>
                </div>

                <div className="relative z-10 pt-4 mt-5 border-t border-[#1b283a] flex items-center justify-between gap-2">
                  <span className="text-xs font-mono text-[#34e58c] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Finalist
                  </span>
                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-[#05080e] bg-[#34e58c] hover:bg-[#7df0b5] transition-colors"
                      data-cursor="open"
                    >
                      <span>Proof</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="text-[11px] font-mono text-[#56677c]">Verified</span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Certifications Grid */}
        <div>
          <div className="flex items-center justify-center lg:justify-start gap-3 pb-4 mb-6 border-b border-[#1b283a]">
            <span className="w-9 h-9 rounded-xl bg-[#5cc8ff1a] border border-[#5cc8ff44] text-[#5cc8ff] flex items-center justify-center">
              <Award className="w-4 h-4" />
            </span>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#5cc8ff]">
              Verified Technical Certifications ({certifications.length})
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {certifications.map((cert, idx) => (
              <article
                key={cert.id || idx}
                onMouseMove={handleCardMove}
                className="tilt-card card p-6 flex flex-col sm:flex-row items-start gap-4 hover:border-[#34e58c66] transition-all duration-300"
              >
                <span className="tilt-card__spot" aria-hidden="true" />
                <div className="relative z-10 p-3 rounded-xl bg-[#34e58c14] border border-[#34e58c44] text-[#34e58c] shrink-0">
                  <BookmarkCheck className="w-6 h-6" />
                </div>

                <div className="relative z-10 flex-1 min-w-0 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#7df0b5]">
                      {cert.issuer}
                    </span>
                    <span className="chip text-[10px]">{cert.badge_name}</span>
                  </div>
                  <h4 className="text-lg font-bold text-[#f5f8fb]">{cert.title}</h4>
                  <p className="text-sm text-[#9dadbe] leading-relaxed">{cert.description}</p>
                  {cert.link && (
                    <div className="pt-2">
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#5cc8ff] hover:text-[#7df0b5] transition-colors"
                        data-cursor="open"
                      >
                        <span>View Verified Credential</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
