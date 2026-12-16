'use client';

import { useEffect, useRef } from 'react';

/**
 * Sparse multi-depth starfield. The layers shift against the pointer to give
 * the hero real depth; brighter stars are rare and hand-placed. Renders a
 * static field under reduced-motion and pauses when scrolled out of view.
 */
export default function Starfield({ className = '', density = 1, warp = false, theme = 'auto' }) {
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
    let stars = [];
    let raf = 0;
    let last = 0;
    let visible = true;
    let isDark =
      theme === 'dark'
        ? true
        : theme === 'light'
          ? false
          : document.documentElement.classList.contains('dark');

    const pointer = { x: 0, y: 0, tx: 0, ty: 0, active: false };

    const build = () => {
      const count = Math.round(Math.min(220, (width * height) / 8200) * density);
      stars = Array.from({ length: count }, (_, i) => {
        const depth = 0.25 + Math.random() * 0.75;
        const bright = Math.random() > 0.88;
        return {
          x: Math.random(),
          y: Math.random(),
          depth,
          r: bright ? 1.15 + Math.random() * 0.65 : 0.35 + Math.random() * 0.75,
          bright,
          accentStar: Math.random() > 0.8,
          phase: Math.random() * Math.PI * 2,
          twinkle: 0.4 + Math.random() * 0.9,
          speed: warp ? 0.12 + Math.random() * 0.5 : 0,
          i,
        };
      });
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
      if (reduced) draw(0);
    };

    const draw = (t) => {
      if (!width || !height) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const base = isDark ? [244, 242, 255] : [30, 25, 48];
      const accent = isDark ? [205, 255, 101] : [105, 76, 241];

      // Ease pointer offset for a calm parallax
      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;

      for (const star of stars) {
        const depth = star.depth;
        let x = star.x * width + pointer.x * 18 * depth;
        let y = star.y * height + pointer.y * 12 * depth;

        if (warp) {
          y = (star.y + ((t * 0.001 * star.speed) % 1.35)) % 1;
          const py = y * height + pointer.y * 12 * depth;
          const streak = isDark ? 5 + depth * 15 : 4 + depth * 8;
          const alpha = 0.05 + depth * 0.2;
          ctx.strokeStyle = `rgba(${base.join(',')}, ${alpha})`;
          ctx.lineWidth = star.bright ? 1.1 : 0.6;
          ctx.beginPath();
          ctx.moveTo(x, py);
          ctx.lineTo(x, py - streak * (0.5 + star.twinkle));
          ctx.stroke();
          continue;
        }

        const twinkle = reduced
          ? 1
          : 0.66 + Math.sin(t * 0.00042 * star.twinkle + star.phase) * 0.34;
        const alpha = (0.1 + depth * 0.52) * twinkle * (star.bright ? 1.4 : 1);
        const rgb = star.accentStar ? accent : base;

        if (star.bright) {
          ctx.fillStyle = `rgba(${rgb.join(',')}, ${Math.min(alpha, 0.9)})`;
          ctx.fillRect(x - star.r / 2, y, star.r, star.r);
          ctx.fillRect(x, y - star.r / 2, star.r, star.r);
        } else {
          ctx.fillStyle = `rgba(${rgb.join(',')}, ${Math.min(alpha, 0.75)})`;
          ctx.beginPath();
          ctx.arc(x, y, star.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const tick = (now) => {
      raf = window.requestAnimationFrame(tick);
      if (!visible) return;
      if (now - last < 32) return;
      last = now;
      draw(now);
    };

    const onPointerMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.ty = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.tx = 0;
      pointer.ty = 0;
      pointer.active = false;
    };

    const onTheme = () => {
      if (theme !== 'auto') return;
      isDark = document.documentElement.classList.contains('dark');
      if (reduced) draw(0);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('theme-change', onTheme);

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0 },
    );
    observer.observe(canvas);

    if (!reduced) raf = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('theme-change', onTheme);
      observer.disconnect();
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [density, theme, warp]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
