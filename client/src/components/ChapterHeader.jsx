import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePrefs } from '../context/PrefsContext';

gsap.registerPlugin(ScrollTrigger);

export default function ChapterHeader({
  id,
  numeral,
  eyebrow,
  title,
  narration,
  rightSlot = null,
}) {
  const blockRef = useRef(null);
  const { motion } = usePrefs();

  useEffect(() => {
    const el = blockRef.current;
    if (!el || !motion) return;

    const ctx = gsap.context(() => {
      const words = el.querySelectorAll('[data-word]');
      const numEl = el.querySelector('[data-chapter-numeral]');
      const eyEl = el.querySelector('[data-chapter-eyebrow]');
      const narEl = el.querySelector('[data-chapter-narration]');

      gsap.from([numEl, eyEl].filter(Boolean), {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true,
        },
      });

      if (words.length) {
        gsap.from(words, {
          rotateX: -75,
          y: 28,
          opacity: 0,
          duration: 0.75,
          stagger: 0.055,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        });
      }

      if (narEl) {
        gsap.from(narEl, {
          y: 16,
          opacity: 0,
          duration: 0.7,
          delay: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        });
      }
    }, el);

    return () => ctx.revert();
  }, [motion]);

  const titleWords = title.split(' ');

  return (
    <div
      className="chapter-wrap relative mb-8 md:mb-12 lg:mb-16 grid items-end gap-6 lg:gap-8 lg:grid-cols-[1fr_auto] text-center lg:text-left"
      style={{ perspective: '1200px' }}
    >
      <div ref={blockRef} className="chapter-block relative flex flex-col items-center lg:items-start" data-chapter-block="true">
        <div className="t-numeral mb-3 md:mb-5" data-chapter-numeral="true" aria-hidden="true">
          {numeral}
        </div>
        <p className="t-eyebrow mb-3" data-chapter-eyebrow="true">
          {eyebrow}
        </p>
        <h2 id={id} className="t-h2 max-w-[18ch] mx-auto lg:mx-0" data-chapter-title="true">
          {titleWords.map((word, idx) => (
            <span key={idx}>
              <span className="inline-block" data-word="true" style={{ transformOrigin: '50% 100%' }}>
                {word}
              </span>
              {idx < titleWords.length - 1 ? ' ' : ''}
            </span>
          ))}
        </h2>
        {narration && (
          <p className="t-narration mt-4 max-w-[46ch] mx-auto lg:mx-0" data-chapter-narration="true">
            {narration}
          </p>
        )}
      </div>
      {rightSlot && <div className="relative mx-auto lg:mx-0 w-full max-w-[320px] lg:w-auto">{rightSlot}</div>}
    </div>
  );
}
