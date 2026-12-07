import React, { useEffect, useRef } from 'react';
import { usePrefs } from '../context/PrefsContext';

export default function CustomCursor() {
  const { finePointer, reducedMotion } = usePrefs();
  const rootRef = useRef(null);
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    if (!finePointer || reducedMotion) return;
    const root = rootRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;
    const labelEl = labelRef.current;
    if (!root || !ring || !dot || !labelEl) return;

    let tx = -100;
    let ty = -100;
    let rx = -100;
    let ry = -100;
    let rafId = 0;

    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!root.hasAttribute('data-visible')) root.setAttribute('data-visible', '');

      const target = e.target?.closest?.('[data-cursor], a, button');
      const custom = target?.getAttribute?.('data-cursor');
      if (custom === 'drag') {
        root.setAttribute('data-state', 'drag');
        labelEl.textContent = 'DRAG';
      } else if (custom === 'open') {
        root.setAttribute('data-state', 'open');
        labelEl.textContent = 'OPEN';
      } else if (target) {
        root.setAttribute('data-state', 'link');
        labelEl.textContent = '';
      } else {
        root.removeAttribute('data-state');
        labelEl.textContent = '';
      }
    };

    const onDown = () => root.setAttribute('data-pressed', '');
    const onUp = () => root.removeAttribute('data-pressed');
    const onLeave = () => root.removeAttribute('data-visible');

    const loop = () => {
      rx += (tx - rx) * 0.22;
      ry += (ty - ry) * 0.22;
      dot.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [finePointer, reducedMotion]);

  if (!finePointer || reducedMotion) return null;

  return (
    <div ref={rootRef} className="cursor" aria-hidden="true">
      <div ref={ringRef} className="cursor__ring">
        <div className="cursor__ring-shape">
          <span ref={labelRef} className="cursor__label" />
        </div>
      </div>
      <div ref={dotRef} className="cursor__dot">
        <div className="cursor__dot-shape" />
      </div>
    </div>
  );
}
