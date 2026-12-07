'use client';

import { useEffect, useRef } from 'react';

const GLYPHS = '.:/{}<>=#';

/**
 * Code-glyph dependency astrolabe rendered on a DPR-capped canvas.
 * Draws an inclined orbital lattice and AST radial rays from code characters,
 * fading cleanly into the surrounding page surface with zero hard edges.
 */
export default function HeroCartographyCanvas() {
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
    let lastDraw = 0;
    let phase = 0;
    let visible = true;
    let isDark = document.documentElement.classList.contains('dark');

    const getPalette = () =>
      isDark
        ? {
            bg: '#090d14',
            baseGlyph: 'rgba(153, 169, 189, ',
            accentGlyph: 'rgba(45, 212, 191, ',
            line: 'rgba(45, 212, 191, 0.22)',
            ring: 'rgba(153, 169, 189, 0.14)',
            nodeCore: '#2dd4bf',
            nodeOuter: '#edf3f8',
          }
        : {
            bg: '#f4f6f8',
            baseGlyph: 'rgba(66, 82, 104, ',
            accentGlyph: 'rgba(15, 118, 110, ',
            line: 'rgba(15, 118, 110, 0.20)',
            ring: 'rgba(66, 82, 104, 0.14)',
            nodeCore: '#0f766e',
            nodeOuter: '#0b131e',
          };

    // Precompute deterministic glyph cells for current canvas size
    let cells = [];
    let orbitalNodes = [];
    let width = 0;
    let height = 0;
    let dpr = 1;

    const buildField = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.floor(rect.width);
      height = Math.floor(rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);

      const cell = 11;
      const cols = Math.floor(width / cell);
      const rows = Math.floor(height / cell);

      // Center the dependency astrolabe on the right half on desktop, centered on narrow viewports
      const cx = width >= 960 ? width * 0.68 : width * 0.52;
      const cy = height * 0.48;
      const radius = Math.min(width * 0.34, height * 0.44, 290);

      cells = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const px = c * cell + cell * 0.5;
          const py = r * cell + cell * 0.5;

          // Keep left headline zone calm and clear on desktop
          const leftFade =
            width >= 960
              ? Math.max(0, Math.min(1, (px - width * 0.34) / (width * 0.24)))
              : 0.45;
          if (leftFade <= 0.02) continue;

          // Elliptical / inclined coordinate transform for Messier-31 / AST orbital field
          const dx = px - cx;
          const dy = py - cy;
          const angle = -0.34;
          const rx = dx * Math.cos(angle) - dy * Math.sin(angle);
          const ry = (dx * Math.sin(angle) + dy * Math.cos(angle)) * 1.48;
          const dist = Math.sqrt(rx * rx + ry * ry);
          const normDist = dist / Math.max(radius, 1);

          if (normDist > 1.38) continue;

          // Concentric dependency rings + spiral arm density
          const theta = Math.atan2(ry, rx);
          const spiral = Math.pow(
            0.5 + 0.5 * Math.cos(theta * 2 - normDist * 5.2),
            2.2,
          );
          const ring1 = Math.exp(-Math.pow((normDist - 0.38) / 0.075, 2));
          const ring2 = Math.exp(-Math.pow((normDist - 0.72) / 0.065, 2));
          const ring3 = Math.exp(-Math.pow((normDist - 1.04) / 0.055, 2));
          const core = Math.exp(-Math.pow(normDist / 0.24, 2));
          const radialEnvelope = Math.exp(-Math.pow(normDist / 0.92, 2.4));

          const intensity = Math.min(
            1,
            (core * 0.85 + (ring1 * 0.6 + ring2 * 0.52 + ring3 * 0.38) + spiral * radialEnvelope * 0.55) *
              leftFade,
          );

          if (intensity < 0.09) continue;

          const isAccent =
            core > 0.42 ||
            ring2 > 0.65 ||
            ((c * 7 + r * 13) % 19 === 0 && intensity > 0.32);

          cells.push({
            x: px,
            y: py,
            intensity,
            isAccent,
            seed: ((c * 31 + r * 17) % 97) / 97,
            baseIdx: Math.min(
              GLYPHS.length - 1,
              Math.floor(intensity * (GLYPHS.length - 1)),
            ),
          });
        }
      }

      // Compute clean vector anchor nodes on the rings
      orbitalNodes = [
        { angle: -2.4, rRatio: 0.72, label: 'impact' },
        { angle: -0.65, rRatio: 0.38, label: 'ast' },
        { angle: 0.45, rRatio: 0.98, label: 'lcov' },
        { angle: 2.1, rRatio: 0.72, label: 'remote' },
      ].map((n) => {
        const lx = Math.cos(n.angle) * radius * n.rRatio;
        const ly = (Math.sin(n.angle) * radius * n.rRatio) / 1.48;
        const inv = 0.34;
        return {
          x: cx + lx * Math.cos(inv) - ly * Math.sin(inv),
          y: cy + lx * Math.sin(inv) + ly * Math.cos(inv),
        };
      });

      orbitalNodes.cx = cx;
      orbitalNodes.cy = cy;
      orbitalNodes.radius = radius;
    };

    const draw = (step) => {
      if (!width || !height) return;
      const palette = getPalette();

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Subtle hairline astrolabe ellipses
      if (orbitalNodes.radius) {
        const { cx, cy, radius } = orbitalNodes;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(0.34);
        ctx.scale(1, 1 / 1.48);

        [0.38, 0.72, 1.04].forEach((ratio, idx) => {
          ctx.beginPath();
          ctx.arc(0, 0, radius * ratio, 0, Math.PI * 2);
          ctx.strokeStyle = idx === 1 ? palette.line : palette.ring;
          ctx.lineWidth = 1;
          ctx.stroke();
        });
        ctx.restore();

        // Hairline dependency spokes connecting core to outer nodes
        ctx.strokeStyle = palette.line;
        ctx.lineWidth = 1;
        for (const node of orbitalNodes) {
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(node.x, node.y);
          ctx.stroke();
        }
      }

      // Render code glyphs
      ctx.font = '500 10px "Fira Code", ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        const pulse = prefersReducedMotion
          ? 0
          : Math.sin(cell.seed * 62 + step * 0.45) > 0.92
            ? 1
            : 0;
        const idx = Math.min(GLYPHS.length - 1, cell.baseIdx + pulse);
        const alpha = Math.min(0.92, cell.intensity * (isDark ? 0.78 : 0.68) + pulse * 0.18);

        ctx.fillStyle = `${cell.isAccent ? palette.accentGlyph : palette.baseGlyph}${alpha.toFixed(2)})`;
        ctx.fillText(GLYPHS[idx], cell.x, cell.y);
      }

      // Render precision intersection nodes
      if (orbitalNodes.cx) {
        ctx.fillStyle = palette.nodeCore;
        ctx.beginPath();
        ctx.arc(orbitalNodes.cx, orbitalNodes.cy, 4, 0, Math.PI * 2);
        ctx.fill();

        for (const node of orbitalNodes) {
          ctx.fillStyle = palette.bg;
          ctx.beginPath();
          ctx.arc(node.x, node.y, 4.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = palette.nodeCore;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(node.x, node.y, 3.5, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      ctx.restore();
    };

    buildField();
    draw(0);

    const onResize = () => {
      buildField();
      draw(phase);
    };

    const onThemeChange = () => {
      isDark = document.documentElement.classList.contains('dark');
      draw(phase);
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

    if (!prefersReducedMotion) {
      const fpsInterval = 1000 / 8;
      const tick = (now) => {
        animFrame = requestAnimationFrame(tick);
        if (!visible || now - lastDraw < fpsInterval) return;
        lastDraw = now;
        phase += 1;
        draw(phase);
      };
      animFrame = requestAnimationFrame(tick);
    }

    return () => {
      if (animFrame) cancelAnimationFrame(animFrame);
      observer.disconnect();
      classObserver.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('theme-change', onThemeChange);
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
