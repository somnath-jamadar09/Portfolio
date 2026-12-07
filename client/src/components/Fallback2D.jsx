import React, { useEffect, useRef } from 'react';
import { usePrefs } from '../context/PrefsContext';

const GRID = 56;
const TAU = Math.PI * 2;
const COLORS = [
  [52, 229, 140],
  [92, 200, 255],
];

const rand = (min, max) => min + Math.random() * (max - min);
const snap = (cell) => cell * GRID + 0.5;
const smoothstep = (edge0, edge1, x) => {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
};

function CircuitCanvas({ animate, low }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let rafId = 0;
    let lastTs = 0;
    const traces = [];

    const targetCount = () => {
      const base = ((w * h) / 1296000) * 60;
      return Math.round(Math.min(60, Math.max(24, base)) * (low ? 0.7 : 1));
    };

    const spawnTrace = (trace, randomPos) => {
      const horiz = Math.random() < 0.25;
      trace.len = rand(18, 56);
      trace.alpha = rand(0.22, 0.55);
      trace.r = rand(1, 1.7);
      trace.color = COLORS[Math.random() < 0.68 ? 0 : 1];
      trace.turned = false;
      trace.run = Infinity;

      if (horiz) {
        const right = Math.random() < 0.5;
        trace.dx = right ? 1 : -1;
        trace.dy = 0;
        trace.speed = rand(30, 80);
        trace.y = snap(Math.floor(rand(0, Math.ceil(h / GRID))));
        trace.x = randomPos ? rand(0, w) : right ? -trace.len - rand(0, w * 0.3) : w + trace.len + rand(0, w * 0.3);
      } else {
        trace.dx = 0;
        trace.dy = 1;
        trace.speed = rand(22, 64);
        trace.x = snap(Math.floor(rand(0, Math.ceil(w / GRID) + 1)));
        trace.y = randomPos ? rand(0, h) : -trace.len - rand(0, h * 0.5);
      }
      return trace;
    };

    const stepTrace = (t, dt) => {
      const dist = t.speed * dt;
      const vert = t.dy !== 0;
      const cur = vert ? t.y : t.x;
      const dir = vert ? t.dy : t.dx;
      const next = cur + dist * dir;
      const c0 = Math.floor((cur - 0.5) / GRID);
      const c1 = Math.floor((next - 0.5) / GRID);

      if (c0 !== c1 && (vert ? Math.random() < 0.1 : Math.random() < 0.3)) {
        const junction = snap(dir > 0 ? c1 : c0);
        const rem = Math.abs(next - junction);
        if (vert) t.y = junction;
        else t.x = junction;
        t.pdx = t.dx;
        t.pdy = t.dy;
        if (vert) {
          t.dx = Math.random() < 0.5 ? 1 : -1;
          t.dy = 0;
        } else {
          t.dx = 0;
          t.dy = 1;
        }
        t.x += t.dx * rem;
        t.y += t.dy * rem;
        t.run = rem;
        t.turned = true;
        return;
      }

      if (vert) t.y = next;
      else t.x = next;
      t.run += dist;
    };

    const isOffscreen = (t) =>
      t.dy > 0 ? t.y > h + t.len : t.dx > 0 ? t.x > w + t.len : t.x < -t.len;

    const vignette = (x, y) => {
      const nx = (x - w * 0.6) / (w * 0.8);
      const ny = (y - h * 0.3) / (h * 0.6);
      return 1 - 0.7 * smoothstep(0.2, 0.95, Math.hypot(nx, ny));
    };

    const drawSegment = (rgb, x1, y1, x2, y2, a1, a2) => {
      if (a1 <= 0.002) return;
      const grad = ctx.createLinearGradient(x1, y1, x2, y2);
      grad.addColorStop(0, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${a1.toFixed(3)})`);
      grad.addColorStop(1, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${Math.max(0, a2).toFixed(3)})`);
      ctx.strokeStyle = grad;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    };

    const drawAll = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1.25;
      ctx.lineCap = 'round';
      for (const t of traces) {
        const a = t.alpha * vignette(t.x, t.y);
        const seg = Math.min(t.len, t.run);
        const tx = t.x - t.dx * seg;
        const ty = t.y - t.dy * seg;
        const tailA = a * (1 - seg / t.len);
        drawSegment(t.color, t.x, t.y, tx, ty, a, tailA);
        if (t.turned && seg < t.len) {
          const rem = t.len - seg;
          drawSegment(t.color, tx, ty, tx - t.pdx * rem, ty - t.pdy * rem, tailA, 0);
        }
        const [r, g, b] = t.color;
        ctx.fillStyle = `rgba(${r},${g},${b},${(a * 0.16).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(t.x, t.y, t.r * 3.4, 0, TAU);
        ctx.fill();

        ctx.fillStyle = `rgba(${r},${g},${b},${Math.min(1, a * 1.5).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(t.x, t.y, t.r, 0, TAU);
        ctx.fill();
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = targetCount();
      while (traces.length < n) traces.push(spawnTrace({}, true));
      traces.length = n;
      if (!rafId) drawAll();
    };

    const frame = (ts) => {
      rafId = requestAnimationFrame(frame);
      const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0;
      lastTs = ts;
      for (const t of traces) {
        stepTrace(t, dt);
        if (isOffscreen(t)) spawnTrace(t, false);
      }
      drawAll();
    };

    const start = () => {
      if (!rafId && animate && !document.hidden) {
        lastTs = 0;
        rafId = requestAnimationFrame(frame);
      }
    };
    const stop = () => {
      cancelAnimationFrame(rafId);
      rafId = 0;
    };
    const onVis = () => (document.hidden ? stop() : start());

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    start();
    document.addEventListener('visibilitychange', onVis);

    return () => {
      stop();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [animate, low]);

  return <canvas ref={canvasRef} className="fallback2d" />;
}

export default function Fallback2D() {
  const { mounted, probed, worldOn, motion, tier } = usePrefs();
  return (
    <div className="backdrop fallback2d-host" aria-hidden="true">
      {mounted && probed && !worldOn && <CircuitCanvas animate={motion} low={tier === 'low'} />}
    </div>
  );
}
