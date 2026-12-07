'use client';

import { useEffect, useRef } from 'react';

const RAMP = ' .,:;~=+*#%@';
const CODE_TOKENS = ['{', '}', '<', '>', '/', '=', '#', ':', ';'];

/**
 * Full-bleed animated ASCII canvas for the M31A hero background.
 * Renders a continuous 3D-projected undulating topographic wave and orbital
 * M31A spiral lattice in JetBrains Mono glyphs, with subtle pointer illumination,
 * automatic off-screen pause via IntersectionObserver, theme reactivity,
 * and static fallback for prefers-reduced-motion.
 */
export default function HeroAsciiCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let animFrame = 0;
    let lastTime = 0;
    let t = 0;
    let visible = true;
    let isDark = document.documentElement.classList.contains('dark');
    let width = 0;
    let height = 0;
    let dpr = 1;
    let cols = 0;
    let rows = 0;

    const cellW = 11;
    const cellH = 16;

    const pointer = { x: -9999, y: -9999, active: false };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.floor(rect.width);
      height = Math.floor(rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      cols = Math.ceil(width / cellW);
      rows = Math.ceil(height / cellH);
    };

    const drawFrame = (timeSec) => {
      if (!width || !height) return;

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      ctx.font = '500 12px "JetBrains Mono", ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const isDesktop = width >= 960;
      const cx = isDesktop ? width * 0.75 : width * 0.50;
      const cy = isDesktop ? height * 0.50 : height * 0.54;
      const scale = Math.min(width, height) * (isDesktop ? 0.44 : 0.48);

      for (let r = 0; r < rows; r++) {
        const py = r * cellH + cellH * 0.5;
        const ny = (py - cy) / Math.max(scale, 1);

        for (let c = 0; c < cols; c++) {
          const px = c * cellW + cellW * 0.5;
          const nx = (px - cx) / Math.max(scale, 1);

          // Left readability mask so hero headline & download buttons remain crystal clear
          const textMask = isDesktop
            ? Math.max(0.06, Math.min(1, (px - width * 0.28) / (width * 0.30)))
            : Math.max(0.14, Math.min(0.82, (py - height * 0.12) / (height * 0.65)));

          // Inclined 3D Andromeda M31 logarithmic spiral + sharp orbital ring + topographic wave
          const cosA = 0.89;
          const sinA = -0.45;
          const rx = nx * cosA - ny * sinA;
          const ry = (nx * sinA + ny * cosA) * 1.65;
          const dist = Math.sqrt(rx * rx + ry * ry);
          const angle = Math.atan2(ry, rx);

          // High-contrast 2-arm logarithmic galaxy spiral
          const spiralWave =
            0.5 + 0.5 * Math.cos(angle * 2 - Math.log(dist + 0.18) * 4.2 + timeSec * 0.85);
          const spiralArms = Math.pow(spiralWave, 3.0);

          // Fine outer orbital ring & inner accretion halo
          const orbitRing =
            Math.exp(-Math.pow((dist - 1.04) / 0.085, 2)) *
            (0.65 + 0.35 * Math.sin(angle * 4 - timeSec * 1.3));
          const coreHalo = Math.exp(-Math.pow(dist / 0.26, 2));

          // Subtle background ASCII grid flow across the entire stage
          const stream =
            0.5 +
            0.5 *
              Math.sin(nx * 2.4 + timeSec * 0.6) *
              Math.cos(ny * 2.1 - timeSec * 0.45);
          const radialEnvelope = Math.exp(-Math.pow(dist / 1.45, 2));

          // Subtle pointer proximity boost
          let pointerBoost = 0;
          if (pointer.active) {
            const pdx = px - pointer.x;
            const pdy = py - pointer.y;
            const pDist = Math.sqrt(pdx * pdx + pdy * pdy);
            if (pDist < 150) {
              pointerBoost = (1 - pDist / 150) * 0.5;
            }
          }

          const rawEnergy =
            spiralArms * 0.72 * radialEnvelope +
            orbitRing * 0.44 +
            coreHalo * 0.75 +
            stream * 0.16 +
            pointerBoost;

          const energy = Math.min(1, rawEnergy * textMask);

          if (energy < 0.09) continue;

          // Pick ASCII glyph or occasional syntax token along bright crests
          let glyph;
          if (energy > 0.70 && (c * 13 + r * 7) % 9 === 0) {
            glyph = CODE_TOKENS[(c + r + Math.floor(timeSec * 2)) % CODE_TOKENS.length];
          } else {
            const idx = Math.min(
              RAMP.length - 1,
              Math.max(1, Math.floor(energy * (RAMP.length - 1))),
            );
            glyph = RAMP[idx];
          }

          const isCore = energy > 0.78;
          const isAccent =
            energy > 0.40 || pointerBoost > 0.14 || (orbitRing > 0.35 && textMask > 0.5);

          const alpha = isDark
            ? Math.min(0.95, 0.18 + energy * 0.77)
            : Math.min(0.88, 0.14 + energy * 0.74);

          if (isDark) {
            if (isCore) {
              ctx.fillStyle = `rgba(226, 232, 240, ${alpha.toFixed(2)})`;
            } else {
              ctx.fillStyle = isAccent
                ? `rgba(140, 207, 126, ${alpha.toFixed(2)})`
                : `rgba(148, 163, 184, ${(alpha * 0.52).toFixed(2)})`;
            }
          } else {
            ctx.fillStyle = isAccent
              ? `rgba(43, 110, 34, ${alpha.toFixed(2)})`
              : `rgba(66, 82, 104, ${(alpha * 0.52).toFixed(2)})`;
          }

          ctx.fillText(glyph, px, py);
        }
      }

      ctx.restore();
    };

    resize();
    drawFrame(0);

    const onResize = () => {
      resize();
      drawFrame(t);
    };

    const onThemeChange = () => {
      isDark = document.documentElement.classList.contains('dark');
      drawFrame(t);
    };

    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 &&
        pointer.x <= rect.width &&
        pointer.y >= 0 &&
        pointer.y <= rect.height;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.05 },
    );
    observer.observe(canvas);

    const classObserver = new MutationObserver(onThemeChange);
    classObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    window.addEventListener('resize', onResize);
    window.addEventListener('theme-change', onThemeChange);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);

    if (!prefersReducedMotion) {
      const fpsInterval = 1000 / 24;
      const tick = (now) => {
        animFrame = requestAnimationFrame(tick);
        if (!visible || now - lastTime < fpsInterval) return;
        lastTime = now;
        t += 0.042;
        drawFrame(t);
      };
      animFrame = requestAnimationFrame(tick);
    }

    return () => {
      if (animFrame) cancelAnimationFrame(animFrame);
      observer.disconnect();
      classObserver.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('theme-change', onThemeChange);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
