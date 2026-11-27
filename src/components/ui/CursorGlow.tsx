import { useEffect, useRef } from 'react';

/**
 * Subtle radial glow that follows the cursor — dark theme only.
 * Purely decorative, pointer-events: none, disabled under reduced motion.
 * CSS transition provides the trailing feel — no framer-motion in the shell.
 */
export const CursorGlow = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current;
    if (!el) return;

    el.dataset.active = 'true';
    const move = (e: MouseEvent) => {
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
    };
    window.addEventListener('mousemove', move, { passive: true });
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return <div ref={ref} className="cursor-glow" aria-hidden="true" />;
};
