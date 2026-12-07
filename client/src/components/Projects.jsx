import React, { useState } from 'react';
import { Check, ArrowUpRight, Lock, Github, Cpu, Server, Database, ShieldCheck, Layers } from 'lucide-react';
import ChapterHeader from './ChapterHeader';

const PROJECT_ACCENTS = ['#5CC8FF', '#34E58C', '#AA00FF', '#FFD9A8'];

const PROJECT_PIPELINES = [
  [
    { label: 'Client / Media Input', sub: 'Text + Image/Video', icon: Layers },
    { label: 'FastAPI Async Engine', sub: 'Concurrent Workers', icon: Server },
    { label: 'Multimodal AI + OSINT', sub: 'Cross-Modal Credibility', icon: ShieldCheck },
  ],
  [
    { label: 'RBAC & JWT Guard', sub: 'Admin / Vendor / Buyer', icon: ShieldCheck },
    { label: 'REST API + bcrypt', sub: 'Scoped Route Auth', icon: Server },
    { label: 'MySQL + Razorpay', sub: 'Webhook Order Sync', icon: Database },
  ],
  [
    { label: 'Air-Gapped MERN UI', sub: '100% Offline LAN', icon: Layers },
    { label: 'FastAPI Sidecar', sub: 'AI Score Normalization', icon: Cpu },
    { label: 'Docker Compose + Mongo', sub: 'Zero-Net Orchestration', icon: Database },
  ],
];

export default function Projects({ projects = [], onOpenArchitecture }) {
  const [filter, setFilter] = useState('all');

  const categories = ['all', ...Array.from(new Set(projects.map((p) => p.category)))];
  const filtered = filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  const regionSummary = (
    <div className="work-regions">
      <p id="work-domains-title" className="work-label">
        Deploys by domain
      </p>
      <dl className="work-regions__list" aria-labelledby="work-domains-title">
        <div className="work-regions__row">
          <dt>AI &amp; OSINT</dt>
          <dd>
            <span aria-hidden="true">01</span>
            <span className="work-regions__bar" aria-hidden="true" style={{ '--p': 1 }} />
          </dd>
        </div>
        <div className="work-regions__row">
          <dt>Full-Stack &amp; FinTech</dt>
          <dd>
            <span aria-hidden="true">01</span>
            <span className="work-regions__bar" aria-hidden="true" style={{ '--p': 1 }} />
          </dd>
        </div>
        <div className="work-regions__row">
          <dt>DevOps &amp; Air-Gap</dt>
          <dd>
            <span aria-hidden="true">01</span>
            <span className="work-regions__bar" aria-hidden="true" style={{ '--p': 1 }} />
          </dd>
        </div>
        <div className="work-regions__row">
          <dt>Distributed Arch</dt>
          <dd>
            <span aria-hidden="true">03</span>
            <span className="work-regions__bar" aria-hidden="true" style={{ '--p': 1 }} />
          </dd>
        </div>
      </dl>
    </div>
  );

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      data-section="work"
      data-station="deploys"
      className="relative section-y work"
    >
      <div className="container-x">
        <ChapterHeader
          id="work-title"
          numeral="03"
          eyebrow="03 — GET /deployments"
          title="Shipped to production"
          narration="National hackathon engines, multi-vendor commerce, and air-gapped developer platforms."
          rightSlot={regionSummary}
        />

        <div className="work__body">
          <div className="work__toolbar">
            <div className="work__filters" role="group" aria-label="Filter projects">
              {categories.map((cat) => {
                const count = cat === 'all' ? projects.length : projects.filter((p) => p.category === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    className="work-filter"
                    aria-pressed={filter === cat}
                    onClick={() => setFilter(cat)}
                  >
                    <span>{cat === 'all' ? 'All' : cat}</span>
                    <span className="work-filter__count" aria-hidden="true">
                      {String(count).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="work__status" aria-live="polite" aria-atomic="true">
              Showing {filtered.length} of {projects.length} projects
            </p>
          </div>

          <ul role="list" className="work__featured">
            {filtered.map((project, idx) => {
              const accent = PROJECT_ACCENTS[idx % PROJECT_ACCENTS.length];
              const isFlipped = idx % 2 === 1;
              const pipeline = PROJECT_PIPELINES[(project.id - 1) % PROJECT_PIPELINES.length] || PROJECT_PIPELINES[0];
              const domainLabel = (project.github_url || 'github.com/somnath-jamadar09')
                .replace(/^https?:\/\//, '')
                .replace(/\/$/, '');
              const techItems = project.techList || (project.tech_stack ? project.tech_stack.split(',').map((s) => s.trim()) : []);

              return (
                <li
                  key={project.id || project.title}
                  className="work-feature"
                  data-station={`deploys-${idx + 1}`}
                  style={{ '--accent': accent }}
                >
                  <article
                    className={`work-feature__inner ${isFlipped ? 'is-flipped' : ''}`}
                    aria-labelledby={`work-proj-${idx}-title`}
                  >
                    {/* Copy Body */}
                    <div className="work-feature__body">
                      <p className="work-index">
                        <span className="work-index__dot" aria-hidden="true" />
                        <span>
                          <b>{String(idx + 1).padStart(2, '0')}</b> / {String(filtered.length).padStart(2, '0')}
                        </span>
                        <span className="work-index__rule" aria-hidden="true" />
                        <span className="work-index__tag">Featured</span>
                      </p>

                      <h3 id={`work-proj-${idx}-title`} className="work-feature__title">
                        {project.title}
                      </h3>

                      <ul role="list" className="work-meta" aria-label="Category">
                        <li className="work-tag">{project.category}</li>
                      </ul>

                      <p className="work-feature__lede">{project.tagline}</p>
                      <p className="work-feature__desc">{project.description}</p>

                      <div className="work-spec">
                        <div className="work-spec__block">
                          <p className="work-label">Highlights</p>
                          <ul role="list" className="work-checks">
                            {(project.highlights || []).slice(0, 3).map((hl, hIdx) => (
                              <li key={hIdx}>
                                <span className="work-checks__icon" aria-hidden="true">
                                  <Check className="w-3 h-3" />
                                </span>
                                <span>{hl}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="work-spec__block">
                          <p className="work-label">Stack</p>
                          <ul role="list" className="work-stack">
                            {techItems.map((tech, tIdx) => (
                              <li key={tIdx} className={`work-chip ${tIdx < 3 ? 'is-core' : ''}`}>
                                {tech}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="work-feature__actions">
                        <a
                          href={project.github_url || project.live_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="work-cta"
                          data-cursor="open"
                        >
                          <span className="work-cta__label">Inspect Repository</span>
                          <span className="work-cta__icon" aria-hidden="true">
                            <ArrowUpRight className="w-4 h-4" />
                          </span>
                        </a>
                        {onOpenArchitecture && (
                          <button
                            type="button"
                            onClick={onOpenArchitecture}
                            className="btn btn-ghost"
                          >
                            <Cpu className="w-4 h-4 text-[#5cc8ff]" />
                            <span>Architecture Sim</span>
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Sticky Interactive Architecture Frame */}
                    <div className="work-feature__media">
                      <a
                        className="work-feature__screen block"
                        href={project.github_url || project.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="open"
                      >
                        <div className="work-frame">
                          <div className="work-frame__bar" aria-hidden="true">
                            <span className="work-frame__dots">
                              <i />
                              <i />
                              <i />
                            </span>
                            <span className="work-frame__url">
                              <Lock className="w-2.5 h-2.5" />
                              <span className="work-frame__domain truncate max-w-[220px]">{domainLabel}</span>
                            </span>
                            <ArrowUpRight className="w-3.5 h-3.5 work-frame__open" />
                          </div>

                          <div className="work-frame__screen p-5 sm:p-7 flex flex-col justify-between min-h-[320px] sm:min-h-[370px] bg-gradient-to-br from-[#080e17] via-[#060a11] to-[#0a1320]">
                            <div className="flex items-center justify-between gap-2 mb-4">
                              <span className="font-mono text-[11px] uppercase tracking-widest text-[#7df0b5]">
                                // System Architecture
                              </span>
                              <span
                                className="px-2.5 py-0.5 rounded-full text-[10px] font-mono border"
                                style={{
                                  borderColor: `${accent}55`,
                                  color: accent,
                                  backgroundColor: `${accent}14`,
                                }}
                              >
                                PRODUCTION BLUEPRINT
                              </span>
                            </div>

                            {/* 3-Node Visual Pipeline */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-auto">
                              {pipeline.map((step, sIdx) => {
                                const StepIcon = step.icon;
                                return (
                                  <div
                                    key={sIdx}
                                    className="rounded-xl border border-[#1b283a] bg-[#0c131ee6] p-3.5 flex flex-col gap-2 relative"
                                  >
                                    <div className="flex items-center justify-between">
                                      <span
                                        className="w-7 h-7 rounded-lg flex items-center justify-center border"
                                        style={{
                                          borderColor: `${accent}44`,
                                          backgroundColor: `${accent}15`,
                                          color: accent,
                                        }}
                                      >
                                        <StepIcon className="w-3.5 h-3.5" />
                                      </span>
                                      <span className="font-mono text-[10px] text-[#56677c]">0{sIdx + 1}</span>
                                    </div>
                                    <p className="text-xs font-bold text-[#f5f8fb] leading-tight mt-1">{step.label}</p>
                                    <p className="font-mono text-[10.5px] text-[#9dadbe] leading-snug">{step.sub}</p>
                                  </div>
                                );
                              })}
                            </div>

                            <div className="mt-5 pt-4 border-t border-[#1b283a] flex flex-col gap-1.5">
                              <span className="font-mono text-[10.5px] uppercase tracking-widest text-[#56677c]">
                                Data Flow &amp; Reliability
                              </span>
                              <p className="text-xs text-[#9dadbe] leading-relaxed">{project.architecture}</p>
                            </div>
                          </div>
                        </div>
                      </a>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>

          <p className="work-more">
            <span className="work-more__rule" aria-hidden="true" />
            <a
              className="work-more__link"
              href="https://github.com/somnath-jamadar09"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="w-4 h-4" />
              <span>More work on GitHub</span>
              <span className="work-more__handle">@somnath-jamadar09</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <span className="work-more__rule" aria-hidden="true" />
          </p>
        </div>
      </div>
    </section>
  );
}
