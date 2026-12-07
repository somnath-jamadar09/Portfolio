import React from 'react';
import { Check, ArrowDown, MapPin } from 'lucide-react';
import ChapterHeader from './ChapterHeader';

export default function EducationSection({ education = [] }) {
  const handleMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--gx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--gy', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="education"
      aria-labelledby="education-title"
      data-section="education"
      data-station="foundation"
      data-station-side="-1"
      className="relative section-y education"
    >
      <div className="container-x">
        <ChapterHeader
          id="education-title"
          numeral="06"
          eyebrow="06 — SELECT * FROM education"
          title="Foundation first"
          narration="Computer engineering theory, algorithms in Java, and systems fundamentals."
        />

        <div className="education__layout">
          <div className="education__stage" aria-hidden="true" data-stage="foundation" />

          <ol className="education__list">
            {education.map((edu, idx) => {
              const yearMatch = (edu.duration || '').match(/\d{4}/g);
              const watermark = yearMatch ? yearMatch[yearMatch.length - 1] : 'SPPU';
              const isCurrent = (edu.duration || '').toLowerCase().includes('present');

              return (
                <li
                  key={edu.id || idx}
                  className={`education__item ${idx === education.length - 1 ? 'education__item--base' : ''}`}
                >
                  {idx > 0 && (
                    <div className="education__link" aria-hidden="true">
                      <span className="education__link-line" />
                      <span className="education__link-label">
                        <ArrowDown className="w-3 h-3" />
                        builds on
                      </span>
                    </div>
                  )}

                  <article className="tilt-card card education__card" onMouseMove={handleMove}>
                    <span className="tilt-card__spot" aria-hidden="true" />
                    <div className="tilt-card__inner">
                      <div className="education__inner">
                        <div className="education__top">
                          <p className="education__years">
                            <span>{edu.duration}</span>
                          </p>
                          <p className="education__status">
                            <Check className="w-3 h-3" />
                            {isCurrent ? 'In Progress' : 'Completed'}
                          </p>
                        </div>

                        <h3 className="education__title">
                          <span className="education__degree">{edu.degree}</span>
                          {edu.score && <span className="education__field">{edu.score}</span>}
                        </h3>

                        <dl className="education__meta">
                          <div className="education__meta-row">
                            <dt>Institution</dt>
                            <dd>
                              {edu.institution}
                              <span className="education__city">
                                <MapPin className="w-3.5 h-3.5" />
                                Maharashtra, India
                              </span>
                            </dd>
                          </div>
                          {edu.details && (
                            <div className="education__meta-row">
                              <dt>Focus</dt>
                              <dd className="text-[#9dadbe] text-sm">{edu.details}</dd>
                            </div>
                          )}
                        </dl>

                        <p className="education__query" aria-hidden="true">
                          <span className="education__prompt">›</span>
                          rows: 1 · status: {isCurrent ? 'active' : 'completed'}
                        </p>

                        <span className="education__watermark" aria-hidden="true">
                          {watermark}
                        </span>
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>

          <figure className="education__quote">
            <span className="education__quote-mark" aria-hidden="true">
              “
            </span>
            <blockquote>
              <p>Education is not the learning of facts, but the training of the mind to think.</p>
            </blockquote>
            <figcaption>Albert Einstein (attributed)</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
