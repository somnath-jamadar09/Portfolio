import React from 'react';
import { SECTIONS, scrollStore } from '../context/PrefsContext';

export default function ChapterRail({ activeSection }) {
  const handleJump = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (scrollStore.lenis) {
      scrollStore.lenis.scrollTo(el, { duration: 1.1 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="chapter-rail" aria-label="Chapters">
      <ol className="chapter-rail__list">
        {SECTIONS.map((sec) => {
          const isCurrent = activeSection === sec.id;
          return (
            <li key={sec.id}>
              <button
                type="button"
                className="chapter-rail__btn"
                aria-label={`${sec.label} section`}
                aria-current={isCurrent ? 'true' : undefined}
                onClick={() => handleJump(sec.id)}
              >
                <span className="chapter-rail__pill" aria-hidden="true">
                  <span className="chapter-rail__route">{sec.route}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
