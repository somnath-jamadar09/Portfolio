import React, { useState } from 'react';
import {
  Coffee,
  Code,
  FileCode,
  Server,
  Database,
  Network,
  Terminal,
  Layers,
  Zap,
  HardDrive,
  Cloud,
  Box,
  GitBranch,
  Layout,
  Palette,
  Cpu,
  PieChart,
  Sparkles,
  ArrowDown,
  ArrowRight,
} from 'lucide-react';
import ChapterHeader from './ChapterHeader';
import { scrollStore } from '../context/PrefsContext';

const ICON_MAP = {
  Coffee,
  Code,
  FileCode,
  Server,
  Database,
  Network,
  Terminal,
  Layers,
  Zap,
  HardDrive,
  Cloud,
  Box,
  GitBranch,
  Layout,
  Palette,
  Cpu,
  PieChart,
  Sparkles,
};

const GROUPS = [
  { id: 'all', label: 'All', dot: '#34e58c', ringIdx: null },
  { id: 'Programming Languages', label: 'Languages', dot: '#ffd9a8', ringIdx: 4 },
  { id: 'Backend & Architecture', label: 'Backend & API', dot: '#a8e05f', ringIdx: 1 },
  { id: 'Databases & Caching', label: 'Database & Cache', dot: '#34e58c', ringIdx: 2 },
  { id: 'Cloud & Infrastructure', label: 'Cloud & DevOps', dot: '#c5cfda', ringIdx: 3 },
  { id: 'Frontend Technologies', label: 'Frontend', dot: '#5cc8ff', ringIdx: 0 },
  { id: 'AI & Analytics', label: 'AI & ML', dot: '#ffd9a8', ringIdx: 4 },
];

const CORE_NAMES = new Set([
  'Java (Core & Advanced)',
  'Spring Boot & Spring MVC',
  'Hibernate & JPA',
  'MySQL & PostgreSQL',
  'Redis',
  'React.js & Next.js',
]);

function getGroupMeta(category) {
  return GROUPS.find((g) => g.id === category) || { label: category, dot: '#c5cfda', ringIdx: 3 };
}

export default function Skills({ skills = [] }) {
  const [activeGroup, setActiveGroup] = useState('all');

  const filtered = activeGroup === 'all' ? skills : skills.filter((s) => s.category === activeGroup);

  const marqueeNames = skills.length
    ? skills.map((s) => s.name.replace(/ \(.*\)/, ''))
    : ['Java', 'Spring Boot', 'Hibernate', 'React', 'Redis', 'MySQL', 'Docker', 'AWS', 'FastAPI'];

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      data-section="skills"
      data-station="stack"
      data-station-side="1"
      className="relative section-y skills"
    >
      <div className="container-x">
        <ChapterHeader
          id="skills-title"
          numeral="02"
          eyebrow="02 — GET /skills"
          title="The stack I ship with"
          narration="Java & Spring Boot at the core — with React, Redis, Cloud & AI around it."
        />

        {/* Background Marquee */}
        <div className="skills__marquee" aria-hidden="true">
          <div className="marquee" style={{ '--marquee-duration': '32s' }}>
            <div className="marquee__track">
              {marqueeNames.map((name, i) => (
                <span key={`a-${i}`} className="marquee__item">
                  {name}
                  <span className="marquee__sep" />
                </span>
              ))}
            </div>
            <div className="marquee__track">
              {marqueeNames.map((name, i) => (
                <span key={`b-${i}`} className="marquee__item">
                  {name}
                  <span className="marquee__sep" />
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="skills__layout">
          <div className="skills__stage" aria-hidden="true" data-stage="stack" />

          {/* Filter Pills */}
          <div className="skills__controls">
            <div role="group" aria-label="Filter skills" className="skills__filters">
              {GROUPS.map((g) => {
                const count =
                  g.id === 'all' ? skills.length : skills.filter((s) => s.category === g.id).length;
                if (g.id !== 'all' && count === 0) return null;
                const isSelected = activeGroup === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    className="skills__filter"
                    aria-pressed={isSelected}
                    aria-controls="skills-grid"
                    data-group={g.id}
                    style={{ '--dot': g.dot }}
                    onClick={() => setActiveGroup(g.id)}
                    onMouseEnter={() => {
                      scrollStore.hoveredSkillRing = g.ringIdx;
                    }}
                    onMouseLeave={() => {
                      scrollStore.hoveredSkillRing = null;
                    }}
                  >
                    <span className="skills__filter-dot" aria-hidden="true" />
                    <span>{g.label}</span>
                    <span className="skills__filter-count" aria-hidden="true">
                      {String(count).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="skills__status">
              <span className="skills__query" aria-hidden="true">
                GET /skills{activeGroup !== 'all' ? `?category=${activeGroup}` : ''}
              </span>
              <span className="skills__count" aria-live="polite" aria-atomic="true">
                Showing {filtered.length} skills
              </span>
            </p>
          </div>

          {/* Skills Grid */}
          <ul id="skills-grid" className="skills__grid">
            {filtered.map((skill, idx) => {
              const meta = getGroupMeta(skill.category);
              const Icon = ICON_MAP[skill.icon] || Code;
              const isCore = CORE_NAMES.has(skill.name);
              return (
                <li key={skill.name + idx} className="skills__cell">
                  <div
                    className="skills__chip"
                    data-core={isCore ? '' : undefined}
                    style={{ '--chip-accent': meta.dot, '--chip-brand': meta.dot }}
                    onMouseEnter={() => {
                      scrollStore.hoveredSkillRing = meta.ringIdx;
                    }}
                    onMouseLeave={() => {
                      scrollStore.hoveredSkillRing = null;
                    }}
                  >
                    <span className="skills__icon">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="skills__text">
                      <span className="skills__name">{skill.name}</span>
                      <span className="skills__group">
                        {meta.label} · {skill.proficiency}%
                      </span>
                    </span>
                    {isCore && <span className="skills__badge">CORE</span>}
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Ring Legend */}
          <figure className="skills__legend">
            <div className="skills__legend-head">
              <p className="skills__legend-title">Ring legend</p>
              <p className="skills__legend-order">
                Request order
                <ArrowDown className="w-3 h-3" />
              </p>
            </div>
            <div className="skills__legend-body">
              <svg className="skills__legend-svg" viewBox="0 0 120 136" aria-hidden="true" focusable="false">
                <path className="skills__legend-axis" d="M60 3V133" />
                {[
                  { cy: 23, color: '#5CC8FF' },
                  { cy: 53, color: '#A8E05F' },
                  { cy: 83, color: '#C5CFDA' },
                  { cy: 113, color: '#34E58C' },
                ].map((r) => (
                  <g key={r.cy} className="skills__ring" style={{ '--ring': r.color }}>
                    <ellipse className="skills__ring-fill" cx="60" cy={r.cy} rx="48" ry="9" />
                    <path className="skills__ring-back" d={`M12 ${r.cy}A48 9 0 0 1 108 ${r.cy}`} />
                  </g>
                ))}
                <circle className="skills__legend-packet" cx="60" cy="10" r="3.2" />
                {[
                  { cy: 23, color: '#5CC8FF' },
                  { cy: 53, color: '#A8E05F' },
                  { cy: 83, color: '#C5CFDA' },
                  { cy: 113, color: '#34E58C' },
                ].map((r) => (
                  <path
                    key={`f-${r.cy}`}
                    className="skills__ring-front"
                    style={{ '--ring': r.color }}
                    d={`M108 ${r.cy}A48 9 0 0 1 12 ${r.cy}`}
                  />
                ))}
              </svg>

              <ol className="skills__legend-list">
                <li className="skills__legend-row" style={{ '--ring': '#5CC8FF' }}>
                  <span className="sm:hidden w-2.5 h-2.5 rounded-full bg-[#5CC8FF] shrink-0" aria-hidden="true" />
                  <span className="skills__legend-num">01</span>
                  <span className="skills__legend-tech">React / Next</span>
                  <ArrowRight className="w-3 h-3 skills__legend-arrow" />
                  <span className="skills__legend-groups">Frontend UI</span>
                </li>
                <li className="skills__legend-row" style={{ '--ring': '#A8E05F' }}>
                  <span className="sm:hidden w-2.5 h-2.5 rounded-full bg-[#A8E05F] shrink-0" aria-hidden="true" />
                  <span className="skills__legend-num">02</span>
                  <span className="skills__legend-tech">Spring / Node</span>
                  <ArrowRight className="w-3 h-3 skills__legend-arrow" />
                  <span className="skills__legend-groups">Backend &amp; API</span>
                </li>
                <li className="skills__legend-row" style={{ '--ring': '#C5CFDA' }}>
                  <span className="sm:hidden w-2.5 h-2.5 rounded-full bg-[#C5CFDA] shrink-0" aria-hidden="true" />
                  <span className="skills__legend-num">03</span>
                  <span className="skills__legend-tech">Docker / AWS</span>
                  <ArrowRight className="w-3 h-3 skills__legend-arrow" />
                  <span className="skills__legend-groups">Cloud &amp; AI</span>
                </li>
                <li className="skills__legend-row" style={{ '--ring': '#34E58C' }}>
                  <span className="sm:hidden w-2.5 h-2.5 rounded-full bg-[#34E58C] shrink-0" aria-hidden="true" />
                  <span className="skills__legend-num">04</span>
                  <span className="skills__legend-tech">MySQL / Redis</span>
                  <ArrowRight className="w-3 h-3 skills__legend-arrow" />
                  <span className="skills__legend-groups">Database &amp; Cache</span>
                </li>
              </ol>
            </div>
            <figcaption className="skills__legend-caption">
              Colours follow one request down the stack — React, Spring Boot, Cloud &amp; Docker, MySQL &amp; Redis.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
