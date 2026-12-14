'use client';

import { useEffect, useRef } from 'react';

/**
 * Pointer-driven 3D tilt for physical-feeling panels. Only engages for fine
 * pointers and never under reduced-motion. Children sit on the tilted plane.
 */
export default function Tilt({
  children,
  className = '',
  max = 4,
  scale = 1.012,
  glare = false,
  ...props
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia?.('(pointer: fine)').matches;
    if (reduced || !fine) return undefined;

    let frame = 0;
    let targetX = 0;
    let targetY = 0;

    const apply = () => {
      frame = 0;
      el.style.transform = `perspective(1100px) rotateX(${targetX.toFixed(2)}deg) rotateY(${targetY.toFixed(2)}deg) scale(${scale})`;
      if (glare) {
        el.style.setProperty('--tilt-lx', `${((targetY / max + 1) / 2) * 100}%`);
        el.style.setProperty('--tilt-ly', `${((-targetX / max + 1) / 2) * 100}%`);
      }
    };

    const onMove = (event) => {
      const rect = el.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      targetY = (px - 0.5) * 2 * max;
      targetX = -(py - 0.5) * 2 * max;
      if (!frame) frame = window.requestAnimationFrame(apply);
    };

    const reset = () => {
      targetX = 0;
      targetY = 0;
      if (!frame) frame = window.requestAnimationFrame(apply);
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', reset);
    el.addEventListener('pointercancel', reset);

    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', reset);
      el.removeEventListener('pointercancel', reset);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [max, scale, glare]);

  return (
    <div
      ref={ref}
      className={`will-change-transform ${className}`}
      style={{
        transformStyle: 'preserve-3d',
        transition: 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      {...props}
    >
      {children}
    </div>
  );
}
