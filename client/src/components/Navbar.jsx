import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail, Cpu, ArrowUpRight } from 'lucide-react';
import { SECTIONS, usePrefs, scrollStore, showToast } from '../context/PrefsContext';

export default function Navbar({ activeSection, onOpenResume, onOpenArchitecture }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { worldOn, capable, probed, setToggle } = usePrefs();

  const navItems = SECTIONS.filter((s) => s.id !== 'home');

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (!target) return;
    if (scrollStore.lenis) {
      scrollStore.lenis.scrollTo(target, { duration: 1.05 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleToggle3D = () => {
    if (probed && !capable) {
      showToast("3D isn't available on this device", 'info');
      return;
    }
    const next = worldOn ? 'off' : 'on';
    setToggle(next);
    showToast(next === 'on' ? '3D scene enabled' : '2D circuit mode enabled', 'info', 1800);
  };

  return (
    <>
      <header className="site-header">
        <div className="site-header__bar glass">
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, 'home')}
            className="site-header__logo"
            aria-label="Somnath Jamadar — home"
          >
            <img src="/images/monogram.svg" alt="SJ" width="72" height="15" decoding="async" />
          </a>

          <nav className="site-header__nav" aria-label="Primary">
            <ul className="site-header__list">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    className="site-header__link"
                    aria-current={activeSection === item.id ? 'true' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-header__actions">
            {onOpenArchitecture && (
              <button
                type="button"
                onClick={onOpenArchitecture}
                className="btn btn-ghost site-header__resume"
                title="Explore System Architecture Visualizer"
              >
                <Cpu className="w-3.5 h-3.5 text-[#5cc8ff]" />
                <span>Arch</span>
              </button>
            )}

            {onOpenResume && (
              <button
                type="button"
                onClick={onOpenResume}
                className="btn btn-ghost site-header__resume"
                title="View or download résumé"
              >
                <span>Résumé</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#34e58c]" />
              </button>
            )}

            <button
              type="button"
              className="world-toggle site-header__toggle"
              aria-pressed={worldOn ? 'true' : 'false'}
              aria-disabled={probed && !capable ? 'true' : undefined}
              onClick={handleToggle3D}
              title={worldOn ? 'Switch to 2D circuit backdrop' : 'Enable interactive 3D world'}
            >
              <span className="world-toggle__label">
                3D<span className="sr-only"> scene</span>
              </span>
              <span className="world-toggle__track" aria-hidden="true">
                <span className="world-toggle__thumb" />
              </span>
            </button>

            <button
              type="button"
              className="btn btn-ghost btn-icon site-header__menu"
              aria-label="Menu"
              aria-expanded={mobileOpen ? 'true' : 'false'}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-menu"
        className="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        data-open={mobileOpen ? '' : undefined}
        aria-hidden={!mobileOpen}
      >
        <div className="mobile-menu__scrim" onClick={() => setMobileOpen(false)} aria-hidden="true" />
        <div className="mobile-menu__panel">
          <div className="mobile-menu__top">
            <img className="mobile-menu__logo" src="/images/monogram.svg" alt="SJ" width="72" height="15" />
            <button
              type="button"
              className="btn btn-ghost btn-icon"
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="mobile-menu__nav" aria-label="Sections">
            <ol className="mobile-menu__list">
              {navItems.map((item, idx) => (
                <li key={item.id} className="mobile-menu__item" style={{ '--i': idx }}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    className="mobile-menu__link"
                    aria-current={activeSection === item.id ? 'true' : undefined}
                  >
                    <span className="mobile-menu__num" aria-hidden="true">
                      {item.numeral}
                    </span>
                    <span className="mobile-menu__label">{item.label}</span>
                    <span className="mobile-menu__route" aria-hidden="true">
                      {item.route}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="mobile-menu__foot" style={{ '--i': navItems.length }}>
            <div className="flex flex-wrap gap-2 w-full">
              {onOpenResume && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenResume();
                  }}
                  className="btn btn-primary flex-1"
                >
                  <span>Résumé</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              )}
              {onOpenArchitecture && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenArchitecture();
                  }}
                  className="btn btn-ghost flex-1"
                >
                  <Cpu className="w-4 h-4" />
                  <span>Architectures</span>
                </button>
              )}
            </div>

            <ul className="mobile-menu__socials">
              <li>
                <a
                  className="btn btn-ghost btn-icon mobile-menu__social"
                  href="https://www.linkedin.com/in/somnath-jamadar"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </li>
              <li>
                <a
                  className="btn btn-ghost btn-icon mobile-menu__social"
                  href="https://github.com/somnath-jamadar09"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
              </li>
              <li>
                <a
                  className="btn btn-ghost btn-icon mobile-menu__social"
                  href="mailto:jamadarsomnath0930@gmail.com"
                  aria-label="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </li>
            </ul>
            <p className="mobile-menu__meta t-micro">Pune, India · IST (UTC+5:30)</p>
          </div>
        </div>
      </div>
    </>
  );
}
