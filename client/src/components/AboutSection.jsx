import React, { useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Cpu } from 'lucide-react';
import ChapterHeader from './ChapterHeader';
import somnathAvatar from '../assets/somnath.png';
import { scrollStore, usePrefs } from '../context/PrefsContext';

export default function AboutSection({ profile, stats, onOpenResume, onOpenArchitecture }) {
  const plateRef = useRef(null);
  const { finePointer, motion } = usePrefs();
  const [tiltStyle, setTiltStyle] = useState({});
  const [sheenVars, setSheenVars] = useState({});
  const [active, setActive] = useState(false);

  const handlePointerMove = (e) => {
    if (!finePointer || !motion || !plateRef.current) return;
    const rect = plateRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - ny) * 11;
    const ry = (nx - 0.5) * 13;
    setTiltStyle({ transform: `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)` });
    setSheenVars({ '--sx': `${(nx * 100).toFixed(1)}%`, '--sy': `${(ny * 100).toFixed(1)}%` });
    setActive(true);
  };

  const handlePointerLeave = () => {
    setTiltStyle({ transform: 'rotateX(0deg) rotateY(0deg)' });
    setActive(false);
  };

  const handleContactJump = (e) => {
    e.preventDefault();
    const target = document.getElementById('contact');
    if (scrollStore.lenis && target) {
      scrollStore.lenis.scrollTo(target, { duration: 1.05 });
    } else {
      target?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      data-section="about"
      data-station="identity"
      data-station-side="-1"
      className="relative section-y"
    >
      <div className="container-x">
        <ChapterHeader
          id="about-title"
          numeral="01"
          eyebrow="01 — GET /about"
          title="Builder of the whole request"
          narration="Resilient Spring Boot APIs, distributed locks, and interfaces people touch."
        />

        <div className="about__grid">
          {/* Left Sticky 3D Plate Portrait */}
          <div className="about__media">
            <div
              ref={plateRef}
              className="plate3d about__plate"
              data-active={active ? 'true' : undefined}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
            >
              <div className="plate3d__stage" style={tiltStyle}>
                <span className="plate3d__glow" aria-hidden="true" />
                <span className="plate3d__slab plate3d__slab--back" aria-hidden="true" />
                <span className="plate3d__slab plate3d__slab--mid" aria-hidden="true" />
                <div className="plate3d__face">
                  <img
                    className="about__portrait"
                    src={somnathAvatar}
                    alt="Somnath Jamadar — Full-Stack and Backend Engineer"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="plate3d__sheen" style={sheenVars} aria-hidden="true" />
                  <span className="plate3d__edge" aria-hidden="true" />
                </div>
              </div>
            </div>

            <p className="about__now">
              <span className="live-dot" aria-hidden="true" />
              <span className="about__now-text">
                <span className="about__now-role">Java Full Stack Developer</span>
                <span className="text-[#9dadbe]">SPPU Pune · {profile?.cgpa || '8.04'} CGPA</span>
              </span>
            </p>
          </div>

          {/* Right Narrative & Facts */}
          <div className="about__body">
            <div className="about__bio">
              <p className="about__lead">
                {profile?.summary ||
                  'Final-year Computer Engineering student at SPPU (CGPA 8.00+). Works with Core Java, Spring Boot, Spring MVC, Hibernate/JPA, and REST APIs on the backend, React.js on the frontend, and has a solid DSA-in-Java base.'}
              </p>
              <p className="t-body about__para">
                {profile?.bio ||
                  'Passionate Software Engineer specializing in scalable backend architectures, distributed systems, and modern full-stack web applications. Experienced in developing enterprise-grade systems with Spring Boot, ACID-compliant transactional flows, Redis caching, microservices, and React.js frontends.'}
              </p>
            </div>

            <dl className="about__facts">
              <div className="about__fact">
                <dt className="about__label">Based in</dt>
                <dd className="about__fact-value">{profile?.location || 'Pune, Maharashtra, India'}</dd>
              </div>
              <div className="about__fact">
                <dt className="about__label">Degree</dt>
                <dd className="about__fact-value">B.E. Computer Engineering (SPPU)</dd>
              </div>
              <div className="about__fact">
                <dt className="about__label">Focus</dt>
                <dd className="about__fact-value">Java · Spring Boot · React</dd>
              </div>
              <div className="about__fact">
                <dt className="about__label">Time zone</dt>
                <dd className="about__fact-value">IST (UTC+5:30)</dd>
              </div>
            </dl>

            <div className="about__stats-wrap">
              <dl className="about__stats">
                <div className="about__stat">
                  <dt className="about__label">SPPU CGPA</dt>
                  <dd className="about__stat-value">{profile?.cgpa || '8.04'}</dd>
                </div>
                <div className="about__stat">
                  <dt className="about__label">Hackathons</dt>
                  <dd className="about__stat-value">4x Finalist</dd>
                </div>
                <div className="about__stat">
                  <dt className="about__label">Skills &amp; tools</dt>
                  <dd className="about__stat-value tabular-nums">20+</dd>
                </div>
                <div className="about__stat">
                  <dt className="about__label">Core deploys</dt>
                  <dd className="about__stat-value tabular-nums">{stats?.totalProjects || '3'}+</dd>
                </div>
              </dl>
            </div>

            <div className="about__reach-row">
              {onOpenResume && (
                <button type="button" onClick={onOpenResume} className="btn btn-primary about__resume">
                  <span>View résumé</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              )}
              <a href="#contact" onClick={handleContactJump} className="btn btn-ghost about__contact">
                <span>Get in touch</span>
                <ArrowDown className="w-4 h-4 about__contact-icon" />
              </a>
              {onOpenArchitecture && (
                <button type="button" onClick={onOpenArchitecture} className="btn btn-ghost">
                  <Cpu className="w-4 h-4 text-[#5cc8ff]" />
                  <span>System Architectures</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
