import { MotionConfig } from 'framer-motion';
import { ReactNode } from 'react';

/**
 * Lazy-loaded provider — keeps framer-motion out of the eager shell graph.
 * Its only shell-level job is to honor prefers-reduced-motion globally.
 */
export const MotionProvider = ({ children }: { children: ReactNode }) => (
  <MotionConfig reducedMotion="user">{children}</MotionConfig>
);
