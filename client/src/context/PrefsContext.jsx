import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';

const SOFTWARE_RENDERERS = /swiftshader|llvmpipe|softpipe|basic render|software|mesa offscreen/i;
let glCapableCache;

export function probeWebGL() {
  if (glCapableCache !== undefined) return glCapableCache;
  if (typeof window !== 'undefined' && typeof window.__sjGL === 'boolean') {
    glCapableCache = window.__sjGL;
    return glCapableCache;
  }
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: true }) ||
               canvas.getContext('webgl', { failIfMajorPerformanceCaveat: true });
    if (!gl) {
      glCapableCache = false;
      return false;
    }
    let renderer = String(gl.getParameter(gl.RENDERER));
    if (/webkit webgl|^mozilla$/i.test(renderer)) {
      const dbg = gl.getExtension('WEBGL_debug_renderer_info');
      if (dbg) renderer = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL));
    }
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const forced = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('forceWorld');
    glCapableCache = forced || !SOFTWARE_RENDERERS.test(renderer);
    return glCapableCache;
  } catch {
    glCapableCache = false;
    return false;
  }
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const isSaveData = () =>
  typeof navigator !== 'undefined' && navigator.connection?.saveData === true;

const hasFinePointer = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;

function detectTier() {
  if (typeof window === 'undefined') return 'high';
  const coarse = window.matchMedia?.('(pointer: coarse)').matches;
  const cores = navigator.hardwareConcurrency ?? 8;
  const mem = navigator.deviceMemory ?? 8;
  const shortSide = Math.min(window.screen.width, window.screen.height);
  return coarse || cores <= 4 || mem <= 4 || shortSide < 640 ? 'low' : 'high';
}

// Shared mutable store read at 60fps by Three.js WorldCanvas without triggering React re-renders
export const scrollStore = {
  index: 0,
  progress: 0,
  velocity: 0,
  pointer: { x: 0, y: 0 },
  stations: [],
  active: 'core',
  hoveredSkillRing: null,
  heroStarted: false,
  lenis: null,
};

const busTarget = typeof window !== 'undefined' ? new EventTarget() : null;

export const eventBus = {
  emit(name, detail) {
    busTarget?.dispatchEvent(new CustomEvent(name, { detail }));
  },
  on(name, fn) {
    if (!busTarget) return () => {};
    const handler = (e) => fn(e.detail);
    busTarget.addEventListener(name, handler);
    return () => busTarget.removeEventListener(name, handler);
  },
};

export const showToast = (message, tone = 'info', duration = 3200) => {
  eventBus.emit('toast', { message, tone, duration });
};

const PrefsContext = createContext(null);
const STORAGE_KEY = 'sj-3d';

function readStoredToggle() {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === 'on' || val === 'off' ? val : null;
  } catch {
    return null;
  }
}

export const SECTIONS = [
  { id: 'home', label: 'Home', route: '/', station: 'core' },
  { id: 'about', label: 'About', route: '/about', station: 'identity', numeral: '01', eyebrow: '01 — GET /about' },
  { id: 'skills', label: 'Skills', route: '/skills', station: 'stack', numeral: '02', eyebrow: '02 — GET /skills' },
  { id: 'work', label: 'Work', route: '/work', station: 'deploys', numeral: '03', eyebrow: '03 — GET /deployments' },
  { id: 'experience', label: 'Experience', route: '/experience', station: 'commits', numeral: '04', eyebrow: '04 — git log --graph' },
  { id: 'honors', label: 'Honors', route: '/honors', station: 'honors', numeral: '05', eyebrow: '05 — GET /honors' },
  { id: 'education', label: 'Education', route: '/education', station: 'foundation', numeral: '06', eyebrow: '06 — SELECT * FROM education' },
  { id: 'contact', label: 'Contact', route: '/contact', station: 'response', numeral: '07', eyebrow: '07 — POST /contact' },
];

export function PrefsProvider({ children }) {
  const [state, setState] = useState({
    mounted: false,
    reducedMotion: false,
    finePointer: false,
    tier: 'high',
    capable: false,
    probed: false,
    toggle: null,
    failed: false,
  });

  useEffect(() => {
    return eventBus.on('world:fallback', () => {
      setState((prev) => ({ ...prev, failed: true }));
    });
  }, []);

  useEffect(() => {
    const rmMedia = window.matchMedia('(prefers-reduced-motion: reduce)');
    const fpMedia = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => {
      setState((prev) => ({
        ...prev,
        mounted: true,
        reducedMotion: prefersReducedMotion(),
        finePointer: hasFinePointer(),
        tier: detectTier(),
        toggle: prev.mounted ? prev.toggle : readStoredToggle(),
      }));
    };
    update();
    rmMedia.addEventListener('change', update);
    fpMedia.addEventListener('change', update);
    return () => {
      rmMedia.removeEventListener('change', update);
      fpMedia.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const runProbe = () => {
      if (cancelled) return;
      cancelled = true;
      setState((prev) => ({ ...prev, capable: probeWebGL(), probed: true }));
    };
    if (typeof window.__sjGL === 'boolean') {
      runProbe();
      return;
    }
    const rIC = window.requestIdleCallback ?? ((cb) => setTimeout(cb, 250));
    const cIC = window.cancelIdleCallback ?? clearTimeout;
    const handle = rIC(runProbe, { timeout: 1500 });
    return () => {
      cancelled = true;
      cIC(handle);
    };
  }, []);

  const setToggle = useCallback((val) => {
    try {
      if (val) localStorage.setItem(STORAGE_KEY, val);
      else localStorage.removeItem(STORAGE_KEY);
    } catch {}
    setState((prev) => ({
      ...prev,
      toggle: val,
      failed: val !== 'on' ? prev.failed : false,
    }));
  }, []);

  const value = useMemo(() => {
    const { mounted, reducedMotion, capable, toggle, failed } = state;
    const defaultAllowed = !reducedMotion && !isSaveData();
    const worldOn = mounted && !failed && toggle !== 'off' && capable && (toggle === 'on' || defaultAllowed);
    const motion = mounted && !reducedMotion;
    return { ...state, worldOn, motion, setToggle };
  }, [state, setToggle]);

  useEffect(() => {
    if (!state.mounted) return;
    const ds = document.documentElement.dataset;
    ds.tier = state.tier;
    if (state.probed || state.toggle === 'off' || state.failed) {
      ds.world = value.worldOn ? 'on' : 'off';
    }
    ds.motion = value.motion ? 'on' : 'off';
    ds.pointer = state.finePointer ? 'fine' : 'coarse';
  }, [state.mounted, state.tier, state.finePointer, state.probed, state.toggle, state.failed, value.worldOn, value.motion]);

  return <PrefsContext.Provider value={value}>{children}</PrefsContext.Provider>;
}

export function usePrefs() {
  const ctx = useContext(PrefsContext);
  if (!ctx) throw new Error('usePrefs must be used within PrefsProvider');
  return ctx;
}
