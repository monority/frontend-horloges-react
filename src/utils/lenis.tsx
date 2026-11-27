import { useEffect, ReactNode } from 'react';
import type Lenis from 'lenis';

/**
 * Smooth scroll as a progressive enhancement: the Lenis library is
 * dynamically imported after first render, off the critical loading path.
 */
export const LenisProvider = ({ children }: { children: ReactNode }) => {
  useEffect(() => {
    let lenis: Lenis | null = null;
    let raf = 0;
    let cancelled = false;

    import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return;
      lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1,
        syncTouch: false,
      });
      const tick = (time: number) => {
        lenis?.raf(time);
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      lenis?.destroy();
    };
  }, []);

  return <>{children}</>;
};
