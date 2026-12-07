import React from 'react';
import { ArrowUp, ArrowUpRight, Github, Linkedin, Mail, Phone, MapPin, Download, Cpu, MessageSquare, FileText } from 'lucide-react';
import { SECTIONS, scrollStore } from '../context/PrefsContext';

export default function Footer({ profile, stats, onOpenResume, onOpenArchitecture, onOpenMessages }) {
  const navItems = SECTIONS.filter((s) => s.id !== 'home');

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (scrollStore.lenis && target) {
      scrollStore.lenis.scrollTo(target, { duration: 1.05 });
    } else {
      target?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    if (scrollStore.lenis) {
      scrollStore.lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="site-footer" data-station="finale" data-station-side="0">
      <div className="site-footer__glow" aria-hidden="true" />
      <div className="container-x site-footer__inner">
        <h2 className="sr-only">Site footer</h2>
        <div className="site-footer__rule" aria-hidden="true" />

        <p className="site-footer__status">
          <span className="live-dot" aria-hidden="true" />
          <span className="site-footer__status-code">200 OK</span>
          <span>
            Open to Full-Time SDE Roles · Pune, India · {stats?.totalVisits ? `${stats.totalVisits} visits` : 'Live API'}
          </span>
        </p>

        <div className="site-footer__grid">
          <nav aria-labelledby="site-footer-sections">
            <h3 id="site-footer-sections" className="site-footer__heading">
              Sections
            </h3>
            <ul className="site-footer__list">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => scrollToSection(e, item.id)}
                    className="site-footer__link"
                  >
                    <span className="site-footer__num" aria-hidden="true">
                      {item.numeral}
                    </span>
                    <span className="site-footer__text">{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="site-footer__heading">Elsewhere</h3>
            <ul className="site-footer__list">
              <li>
                <a
                  href={profile?.linkedin_url || 'https://www.linkedin.com/in/somnath-jamadar'}
                  className="site-footer__link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="w-4 h-4 text-[#9dadbe]" />
                  <span className="site-footer__text">LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#56677c]" />
                </a>
              </li>
              <li>
                <a
                  href={profile?.github_url || 'https://github.com/somnath-jamadar09'}
                  className="site-footer__link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="w-4 h-4 text-[#9dadbe]" />
                  <span className="site-footer__text">GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#56677c]" />
                </a>
              </li>
              <li>
                <a href={`mailto:${profile?.email || 'jamadarsomnath0930@gmail.com'}`} className="site-footer__link">
                  <Mail className="w-4 h-4 text-[#9dadbe]" />
                  <span className="site-footer__text">Email</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="site-footer__heading">Résumé &amp; Tools</h3>
            <ul className="site-footer__list">
              {onOpenResume && (
                <li>
                  <button type="button" onClick={onOpenResume} className="site-footer__link">
                    <FileText className="w-4 h-4 text-[#34e58c]" />
                    <span className="site-footer__text">View résumé</span>
                  </button>
                </li>
              )}
              <li>
                <a
                  href="/Somnath_Jamadar_Resume.pdf"
                  download="Somnath_Jamadar_Resume.pdf"
                  className="site-footer__link"
                >
                  <Download className="w-4 h-4 text-[#7df0b5]" />
                  <span className="site-footer__text">Download PDF</span>
                </a>
              </li>
              {onOpenArchitecture && (
                <li>
                  <button type="button" onClick={onOpenArchitecture} className="site-footer__link">
                    <Cpu className="w-4 h-4 text-[#5cc8ff]" />
                    <span className="site-footer__text">Architecture Sim</span>
                  </button>
                </li>
              )}
              {onOpenMessages && (
                <li>
                  <button type="button" onClick={onOpenMessages} className="site-footer__link">
                    <MessageSquare className="w-4 h-4 text-[#ffd9a8]" />
                    <span className="site-footer__text">Message Hub</span>
                  </button>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h3 className="site-footer__heading">Contact</h3>
            <address className="not-italic">
              <ul className="site-footer__list">
                <li>
                  <a href={`mailto:${profile?.email || 'jamadarsomnath0930@gmail.com'}`} className="site-footer__link">
                    <Mail className="w-4 h-4 text-[#9dadbe] shrink-0" />
                    <span className="site-footer__text break-all">
                      {profile?.email || 'jamadarsomnath0930@gmail.com'}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="tel:+919545737051" className="site-footer__link">
                    <Phone className="w-4 h-4 text-[#9dadbe] shrink-0" />
                    <span className="site-footer__text">{profile?.phone || '+91 9545737051'}</span>
                    <span className="site-footer__tag">IN</span>
                  </a>
                </li>
                <li className="site-footer__place">
                  <MapPin className="w-4 h-4 text-[#9dadbe] shrink-0" />
                  <span>Pune, India · IST (UTC+5:30)</span>
                </li>
              </ul>
            </address>
          </div>
        </div>

        <div className="site-footer__spacer" aria-hidden="true" />

        <p className="site-footer__exit">
          <span className="site-footer__prompt" aria-hidden="true">
            $
          </span>
          <span className="site-footer__exit-cmd">exit 0</span>
          <span> — thanks for scrolling</span>
          <span className="site-footer__caret" aria-hidden="true" />
        </p>

        <div className="site-footer__colophon">
          <div className="site-footer__legal">
            <p>© {new Date().getFullYear()} Somnath Jamadar — built with React, Three.js &amp; GSAP</p>
            <p>Fonts: Lato &amp; JetBrains Mono</p>
            <p>Full-Stack Backend Portfolio · SQLite + Express API</p>
          </div>
          <button type="button" onClick={scrollToTop} className="btn btn-ghost site-footer__top">
            Back to top
            <span className="site-footer__top-icon" aria-hidden="true">
              <ArrowUp className="w-4 h-4" />
            </span>
          </button>
        </div>

        <div className="site-footer__wordmark" aria-hidden="true">
          <svg viewBox="0 0 1200 150" width="100%" focusable="false" className="site-footer__wordmark-svg">
            <defs>
              <linearGradient id="site-footer-wordmark-fill" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1200" y2="150">
                <stop offset="0" stopColor="#12B06A" />
                <stop offset="0.45" stopColor="#34E58C" />
                <stop offset="1" stopColor="#5CC8FF" />
              </linearGradient>
            </defs>
            <text
              x="0"
              y="138"
              textLength="1200"
              lengthAdjust="spacingAndGlyphs"
              fontSize="145"
              fill="url(#site-footer-wordmark-fill)"
              className="site-footer__wordmark-text"
            >
              SOMNATH JAMADAR
            </text>
          </svg>

          <svg
            viewBox="0 0 1000 380"
            width="100%"
            focusable="false"
            className="site-footer__wordmark-svg site-footer__wordmark-svg--stack"
          >
            <defs>
              <linearGradient id="site-footer-wordmark-fill-stack" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1000" y2="380">
                <stop offset="0" stopColor="#12B06A" />
                <stop offset="0.45" stopColor="#34E58C" />
                <stop offset="1" stopColor="#5CC8FF" />
              </linearGradient>
            </defs>
            <text
              x="0"
              y="165"
              textLength="1000"
              lengthAdjust="spacingAndGlyphs"
              fontSize="185"
              fill="url(#site-footer-wordmark-fill-stack)"
              className="site-footer__wordmark-text"
            >
              SOMNATH
            </text>
            <text
              x="0"
              y="355"
              textLength="1000"
              lengthAdjust="spacingAndGlyphs"
              fontSize="185"
              fill="url(#site-footer-wordmark-fill-stack)"
              className="site-footer__wordmark-text"
            >
              JAMADAR
            </text>
          </svg>
        </div>
        <p className="sr-only">Somnath Jamadar</p>
      </div>
    </footer>
  );
}
