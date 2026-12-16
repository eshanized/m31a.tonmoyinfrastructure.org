'use client';

import { useEffect, useRef } from 'react';

/**
 * An ambient violet/cyan light that follows the reader through the Afterhours interface.
 * It follows with damped motion so it feels like light over paper, never a
 * hard spotlight. Disabled for touch pointers and reduced-motion users.
 */
export default function CursorGlow() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia?.('(pointer: fine)').matches;
    if (reduced || !fine) return undefined;

    let tx = window.innerWidth / 2;
    let ty = window.innerHeight * 0.3;
    let x = tx;
    let y = ty;
    let raf = 0;
    let running = false;

    const tick = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      el.style.transform = `translate3d(${x - 280}px, ${y - 280}px, 0)`;
      if (Math.abs(tx - x) > 0.4 || Math.abs(ty - y) > 0.4) {
        raf = window.requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const onMove = (event) => {
      tx = event.clientX;
      ty = event.clientY;
      if (!running) {
        running = true;
        raf = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={ref} className="cursor-glow" aria-hidden="true" />;
}
