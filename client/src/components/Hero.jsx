import React, { useEffect, useState, useRef } from 'react';
import { ArrowDown, Download, Github, Linkedin, Mail, MoveHorizontal } from 'lucide-react';
import gsap from 'gsap';
import { usePrefs, eventBus, scrollStore } from '../context/PrefsContext';

const ROLES = [
  'Java Full Stack Developer',
  'Spring Boot & Microservices',
  'Distributed Systems Architect',
  'React & Modern API Builder',
];

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789/_';

const HERO_RINGS = [
  { label: 'java · spring', color: '#5CC8FF', glow: 'rgba(92, 200, 255, 0.42)', angle: '20deg', time: '8s' },
  { label: 'react · next', color: '#C5CFDA', glow: 'rgba(197, 207, 218, 0.42)', angle: '117deg', time: '9.7s' },
  { label: 'redis · sql', color: '#A8E05F', glow: 'rgba(168, 224, 95, 0.42)', angle: '214deg', time: '11.4s' },
  { label: 'cloud · ai', color: '#34E58C', glow: 'rgba(52, 229, 140, 0.42)', angle: '311deg', time: '13.1s' },
];

export default function Hero({ profile, onOpenResume }) {
  const { worldOn, motion } = usePrefs();
  const [roleText, setRoleText] = useState(ROLES[0]);
  const sectionRef = useRef(null);

  // Scramble role rotator
  useEffect(() => {
    if (!motion) return;
    let roleIdx = 0;
    const cycle = () => {
      roleIdx = (roleIdx + 1) % ROLES.length;
      const target = ROLES[roleIdx];
      let step = 0;
      const timer = setInterval(() => {
        step += 1;
        const settled = Math.floor((step / 18) * target.length);
        const scrambled = target
          .split('')
          .map((ch, i) => {
            if (ch === ' ') return ' ';
            if (i < settled) return ch;
            return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
          })
          .join('');
        setRoleText(scrambled);
        if (step >= 18) {
          setRoleText(target);
          clearInterval(timer);
        }
      }, 32);
    };
    const interval = setInterval(cycle, 3400);
    return () => clearInterval(interval);
  }, [motion]);

  // GSAP intro triggered after boot-loader
  useEffect(() => {
    if (!motion) return;
    const el = sectionRef.current;
    if (!el) return;

    const runIntro = () => {
      const items = el.querySelectorAll('[data-hero-item]');
      const chars = el.querySelectorAll('[data-split-char]');
      gsap.fromTo(
        chars,
        { opacity: 0, y: 28, rotateX: -85 },
        { opacity: 1, y: 0, rotateX: 0, duration: 0.95, stagger: 0.022, ease: 'expo.out', clearProps: 'transform' }
      );
      items.forEach((item) => {
        const delay = parseFloat(item.getAttribute('data-hero-item') || '0.2');
        gsap.fromTo(
          item,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.75, delay, ease: 'power3.out', clearProps: 'transform' }
        );
      });
    };

    if (scrollStore.heroStarted) {
      runIntro();
    } else {
      return eventBus.on('hero:start', runIntro);
    }
  }, [motion]);

  const handleScrollToWork = (e) => {
    e.preventDefault();
    const target = document.getElementById('work');
    if (scrollStore.lenis && target) {
      scrollStore.lenis.scrollTo(target, { duration: 1.05 });
    } else {
      target?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const firstName = 'Somnath'.split('');
  const lastName = 'Jamadar'.split('');

  return (
    <section
      ref={sectionRef}
      id="home"
      className="hero"
      data-section="home"
      data-station="core"
      data-station-side="1"
      aria-labelledby="hero-title"
    >
      <div className="hero__inner container-x">
        <div className="hero__grid grid items-center lg:grid-cols-[1.25fr_1fr]">
          {/* Left Copy */}
          <div className="hero__copy">
            <p className="hero__status chip" data-hero-anim="true" data-hero-item="0.15">
              <span className="live-dot" aria-hidden="true" />
              <span className="hero__status-code">200 OK</span>
              <span className="hero__status-sep" aria-hidden="true" />
              <span className="hero__status-text">Open to Full-Time SDE Roles · Pune / Remote</span>
            </p>

            <p className="t-eyebrow hero__eyebrow" data-hero-anim="true" data-hero-item="0.25">
              Java · Spring Boot · Full-Stack · SPPU ({profile?.cgpa || '8.04'} CGPA)
            </p>

            <h1 id="hero-title" className="split-headline t-h1 hero__title" data-hero-anim="">
              <span className="sr-only">Somnath Jamadar</span>
              <span className="split-headline__visual" aria-hidden="true">
                <span className="split-headline__line" data-split-line="0" style={{ '--l': 0 }}>
                  <span className="split-headline__word">
                    {firstName.map((ch, idx) => (
                      <span key={idx} className="split-headline__char" data-split-char="" style={{ '--k': idx }}>
                        {ch}
                      </span>
                    ))}
                  </span>
                </span>
                <span
                  className="split-headline__line split-headline__line--gradient lg:ml-[8vw]"
                  data-split-line="1"
                  style={{ '--l': 1, '--cn': lastName.length }}
                >
                  <span className="split-headline__word">
                    {lastName.map((ch, idx) => (
                      <span
                        key={idx}
                        className="split-headline__char"
                        data-split-char=""
                        style={{ '--k': idx, '--ci': idx }}
                      >
                        {ch}
                      </span>
                    ))}
                  </span>
                </span>
              </span>
            </h1>

            <p className="hero__role" data-hero-anim="true" data-hero-item="0.55">
              <span className="hero__role-prompt" aria-hidden="true">
                &gt;
              </span>
              <span className="scramble hero__role-text">{roleText}</span>
              <span className="hero__caret" aria-hidden="true" />
            </p>

            <p className="t-narration hero__narration" data-hero-anim="true" data-hero-item="0.65">
              I engineer the whole request — from the UI click to distributed Spring Boot services, Redis locks, and back.
            </p>

            <div className="hero__actions">
              <div className="hero__ctas" data-hero-anim="true" data-hero-item="0.75">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="btn btn-primary"
                >
                  <Download className="w-4 h-4" />
                  <span>Download résumé</span>
                </button>
                <a href="#work" onClick={handleScrollToWork} className="btn btn-ghost hero__ghost">
                  <span>View my work</span>
                  <ArrowDown className="w-4 h-4 hero__ghost-icon" />
                </a>
              </div>

              <ul className="hero__socials" aria-label="Social profiles" data-hero-anim="true" data-hero-item="0.9">
                <li>
                  <a
                    className="btn btn-icon hero__social"
                    href={profile?.linkedin_url || 'https://www.linkedin.com/in/somnath-jamadar'}
                    aria-label="LinkedIn"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </li>
                <li>
                  <a
                    className="btn btn-icon hero__social"
                    href={profile?.github_url || 'https://github.com/somnath-jamadar09'}
                    aria-label="GitHub"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                </li>
                <li>
                  <a
                    className="btn btn-icon hero__social"
                    href={`mailto:${profile?.email || 'jamadarsomnath0930@gmail.com'}`}
                    aria-label="Email"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Right 3D Stage & CSS Fallback */}
          <div className="hero__stage">
            <div
              className="hero__grab"
              data-world-grab=""
              data-cursor="drag"
              onClick={() => eventBus.emit('core:request')}
              aria-hidden="true"
            />
            <div className="hero__visual" aria-hidden="true">
              <div className={`hero__art ${worldOn ? 'is-hidden' : ''}`}>
                <div className="hero__art-in" data-hero-anim="true">
                  <div className="hero__float">
                    <div className="hero__halo" />
                    <div className="hero__floor" />
                    <div className="hero__beam">
                      <span className="hero__beam-pulse" />
                    </div>
                    <div className="hero__rings">
                      {HERO_RINGS.map((ring, idx) => (
                        <div
                          key={ring.label}
                          className="hero__ring"
                          style={{
                            '--i': idx,
                            '--c': ring.color,
                            '--c-glow': ring.glow,
                            '--a': ring.angle,
                            '--t': ring.time,
                          }}
                        >
                          <span className="hero__ring-disc">
                            <span className="hero__ring-orbit">
                              <span className="hero__packet" />
                            </span>
                          </span>
                          <span className="hero__ring-label">{ring.label}</span>
                        </div>
                      ))}
                    </div>
                    <div className="hero__mono">
                      {[11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1].map((layer) => (
                        <span
                          key={layer}
                          className="hero__mono-layer hero__mono-slab"
                          style={{
                            '--i': layer,
                            '--c': `rgb(${5 + (11 - layer)}, ${8 + (11 - layer) * 11}, ${14 + (11 - layer) * 6})`,
                          }}
                        />
                      ))}
                      <span className="hero__mono-layer hero__mono-face" style={{ '--i': 0 }}>
                        <span className="hero__mono-face-fill" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <p className={`hero__hint ${worldOn ? 'is-on' : ''}`}>
                <MoveHorizontal className="w-3.5 h-3.5" />
                <span>drag the core</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="hero__cue" aria-hidden="true" data-hero-anim="true" data-hero-item="1.05">
        <span className="hero__cue-text">scroll to descend</span>
        <span className="hero__drip">
          <span className="hero__drip-line" />
        </span>
      </div>
    </section>
  );
}
