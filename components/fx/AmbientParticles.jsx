'use client';

import { useEffect, useRef } from 'react';

const PALETTE = [
  '#4285F4', // blue
  '#A855F7', // violet
  '#EA4335', // coral red
  '#FBBC04', // amber
  '#34A853', // green
  '#5F6368', // slate
];

/**
 * Antigravity-inspired atmospheric particle field: scattered multi-color
 * micro-dots and short strokes drifting smoothly with subtle pointer response.
 * Respects prefers-reduced-motion and pauses when scrolled offscreen.
 */
export default function AmbientParticles({ className = '', density = 1 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let raf = 0;
    let visible = true;
    const pointer = { x: -9999, y: -9999, active: false };

    const build = () => {
      const count = Math.round(Math.min(120, (width * height) / 12000) * density);
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.75,
        vy: (Math.random() - 0.5) * 0.75,
        va: (Math.random() - 0.5) * 0.015,
        len: 4 + Math.random() * 6,
        angle: Math.random() * Math.PI * 2,
        isStroke: Math.random() > 0.4,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        alpha: 0.35 + Math.random() * 0.4,
      }));
    };

    const draw = () => {
      if (!width || !height) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        if (!reduced) {
          // Subtle cursor repulsion within 120px
          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 1 && distSq < 14400) {
              const dist = Math.sqrt(distSq);
              const push = ((120 - dist) / 120) * 0.45;
              p.x += (dx / dist) * push;
              p.y += (dy / dist) * push;
            }
          }

          p.x += p.vx;
          p.y += p.vy;
          p.angle += p.va;

          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
          if (p.y < -12) p.y = height + 12;
          if (p.y > height + 12) p.y = -12;
        }

        ctx.globalAlpha = p.alpha;
        ctx.strokeStyle = p.color;
        ctx.fillStyle = p.color;

        if (p.isStroke) {
          ctx.lineWidth = 1.8;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + Math.cos(p.angle) * p.len, p.y + Math.sin(p.angle) * p.len);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.75, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      build();
      draw();
    };

    const loop = () => {
      if (!visible || reduced) {
        raf = 0;
        return;
      }
      draw();
      raf = window.requestAnimationFrame(loop);
    };

    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 && pointer.x <= rect.width && pointer.y >= 0 && pointer.y <= rect.height;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    resizeObserver?.observe(canvas);

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = Boolean(entry?.isIntersecting);
        if (visible && !reduced && !raf) {
          raf = window.requestAnimationFrame(loop);
        } else if (!visible && raf) {
          window.cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0.01 },
    );
    observer.observe(canvas);

    if (!reduced && !raf) {
      raf = window.requestAnimationFrame(loop);
    }

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      resizeObserver?.disconnect();
      observer.disconnect();
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [density]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
