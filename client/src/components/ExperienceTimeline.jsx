import React from 'react';
import { Clock, MapPin, ExternalLink } from 'lucide-react';
import ChapterHeader from './ChapterHeader';

const COMMIT_HASHES = ['a41f9c2', '7c03be1', 'e92d4a0'];

export default function ExperienceTimeline({ experiences = [] }) {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      data-section="experience"
      data-station="commits"
      className="relative section-y"
    >
      <div className="container-x">
        <ChapterHeader
          id="experience-title"
          numeral="04"
          eyebrow="04 — git log --graph"
          title="Internships & shipped roles"
          narration="Hands-on engineering across full-stack React interfaces and Python ML pipelines."
        />

        <div className="xp">
          <div className="xp__head">
            <p className="xp__summary">
              <span className="xp__sum-item xp__sum-item--total">
                <strong>{experiences.length}</strong> commits
              </span>
              <span className="xp__sum-sep" aria-hidden="true">
                ·
              </span>
              <span className="xp__sum-item">
                <span className="xp__glyph xp__glyph--intern" aria-hidden="true" />
                <strong>{experiences.length}</strong> internships
              </span>
              <span className="xp__sum-sep" aria-hidden="true">
                ·
              </span>
              <span className="xp__sum-item">
                <Clock className="w-3.5 h-3.5 text-[#9dadbe]" />
                2026
              </span>
            </p>
          </div>

          <ol className="xp__list" role="list">
            {experiences.map((exp, idx) => {
              const isLatest = idx === 0;
              const isRight = idx % 2 === 0;
              const skills =
                exp.skillsList ||
                (exp.skills_used ? exp.skills_used.split(',').map((s) => s.trim()) : []);
              const hash = COMMIT_HASHES[idx % COMMIT_HASHES.length];

              return (
                <li
                  key={exp.id || exp.company}
                  className={`xp__item ${isLatest ? 'xp__item--full xp__item--current' : 'xp__item--intern'} ${
                    isRight ? 'xp__item--right' : 'xp__item--left'
                  }`}
                  data-station={`commits-${idx + 1}`}
                >
                  <div className="xp__rail" aria-hidden="true">
                    {idx === 0 && <span className="xp__stub" />}
                    {idx < experiences.length - 1 && (
                      <span className="xp__seg">
                        <span className="xp__seg-fill" />
                      </span>
                    )}
                    <span className="xp__wire" />
                    <span className="xp__node" />
                  </div>

                  <article className="xp-card card">
                    <div className="xp-card__top">
                      <span className="xp-card__commit" aria-hidden="true">
                        commit <span className="xp-card__hash">{hash}</span>
                      </span>
                      {isLatest && (
                        <span className="xp-card__headref" aria-hidden="true">
                          <span className="live-dot" />
                          <span className="xp-card__ref">HEAD</span>
                          <span className="xp-card__arrow">→</span>
                          <span className="xp-card__branch">main</span>
                        </span>
                      )}
                    </div>

                    <h3 className="xp-card__company">{exp.company}</h3>
                    <p className="xp-card__role">{exp.role}</p>

                    {exp.description && (
                      <p className="text-sm text-[#9dadbe] mt-3 leading-relaxed">{exp.description}</p>
                    )}

                    {exp.highlights?.length > 0 && (
                      <ul className="xp-card__notes">
                        {exp.highlights.map((note, nIdx) => (
                          <li key={nIdx}>
                            <span className="xp-card__plus" aria-hidden="true">
                              +
                            </span>
                            <span>{note}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {skills.length > 0 && (
                      <ul className="xp-card__stack" role="list">
                        {skills.map((sk, sIdx) => (
                          <li key={sIdx} className="chip xp-card__tech">
                            {sk}
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="xp-card__foot">
                      <p className="xp-card__when">
                        <Clock className="w-3.5 h-3.5 text-[#9dadbe]" />
                        <span>{exp.duration}</span>
                      </p>

                      <div className="flex flex-wrap items-center gap-2">
                        <span className="chip xp-chip xp-chip--intern">
                          <span className="xp-chip__dot" aria-hidden="true" />
                          {exp.type || 'Internship'}
                        </span>
                        {exp.location && (
                          <span className="chip xp-chip">
                            <MapPin className="w-3 h-3" />
                            {exp.location}
                          </span>
                        )}
                        {exp.link && (
                          <a
                            href={exp.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="chip hover:border-[#34e58c] hover:text-[#7df0b5] transition-colors"
                          >
                            <span>{exp.proof_label || 'View Proof'}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
