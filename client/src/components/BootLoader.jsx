import React, { useEffect, useState, useRef } from 'react';
import { eventBus, scrollStore } from '../context/PrefsContext';

const STAGES = [
  'resolving dependencies',
  'connecting to database',
  'starting Spring & Node APIs',
  'compiling 3D scene',
  'ready',
];

export default function BootLoader() {
  const [visible, setVisible] = useState(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.dataset.boot === 'on';
  });
  const [leaving, setLeaving] = useState(false);
  const [pct, setPct] = useState(0);
  const [stageIdx, setStageIdx] = useState(0);
  const dismissedRef = useRef(false);

  useEffect(() => {
    if (!visible) {
      scrollStore.heroStarted = true;
      document.documentElement.classList.add('hero-ready');
      eventBus.emit('hero:start');
      return;
    }

    const dismiss = () => {
      if (dismissedRef.current) return;
      dismissedRef.current = true;
      try {
        sessionStorage.setItem('sj-seen', '1');
      } catch {}
      setPct(100);
      setStageIdx(STAGES.length - 1);
      setLeaving(true);
      document.documentElement.classList.add('hero-ready');
      scrollStore.heroStarted = true;
      eventBus.emit('hero:start');
      setTimeout(() => {
        delete document.documentElement.dataset.boot;
        setVisible(false);
      }, 650);
    };

    let progress = 0;
    let worldReady = false;
    const unsubReady = eventBus.on('world:ready', () => {
      worldReady = true;
    });

    const interval = setInterval(() => {
      progress += worldReady ? 8 : 4;
      const clamped = Math.min(100, progress);
      setPct(clamped);
      setStageIdx(Math.min(STAGES.length - 1, Math.floor((clamped / 100) * (STAGES.length - 0.1))));
      if (clamped >= 100) {
        clearInterval(interval);
        setTimeout(dismiss, 220);
      }
    }, 45);

    const failsafe = setTimeout(dismiss, 2800);

    const onSkip = () => dismiss();
    window.addEventListener('pointerdown', onSkip, { once: true });
    window.addEventListener('keydown', onSkip, { once: true });

    return () => {
      clearInterval(interval);
      clearTimeout(failsafe);
      unsubReady();
      window.removeEventListener('pointerdown', onSkip);
      window.removeEventListener('keydown', onSkip);
    };
  }, [visible]);

  if (!visible) return null;

  const paddedPct = String(pct).padStart(3, '0');
  const stepNum = `0${stageIdx + 1}/0${STAGES.length}`;

  return (
    <div
      className="boot-loader"
      data-live="true"
      data-leaving={leaving ? 'true' : undefined}
      role="dialog"
      aria-label="Loading portfolio"
    >
      <div className="boot-loader__stage">
        <div className="boot-loader__mark">
          <img src="/images/monogram.svg" alt="" width="200" height="40" decoding="async" />
        </div>
        <p className="boot-loader__log" aria-hidden="true">
          <span className="boot-loader__prompt">&gt;</span>
          <span className="boot-loader__step">{stepNum}</span>
          <span className="boot-loader__line">
            <span className="boot-loader__text scramble">{STAGES[stageIdx]}</span>
            <span className="boot-loader__caret" />
          </span>
        </p>
        <p className="boot-loader__narration">Warming up the stack…</p>
        <div className="boot-loader__meter">
          <div
            className="boot-loader__bar"
            role="progressbar"
            aria-label="Loading portfolio"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={pct}
            style={{ '--p': pct / 100 }}
          >
            <span className="boot-loader__fill" />
            <span className="boot-loader__head" />
          </div>
          <div className="boot-loader__meta" aria-hidden="true">
            <span>Loading portfolio</span>
            <span className="boot-loader__pct">{pct}%</span>
          </div>
        </div>
      </div>

      <div className="boot-loader__foot">
        <span aria-hidden="true">Pune, India · IST (UTC+5:30)</span>
        <span>Click or press any key to skip</span>
      </div>

      <div className="boot-loader__big" aria-hidden="true">
        {paddedPct}
      </div>
    </div>
  );
}
