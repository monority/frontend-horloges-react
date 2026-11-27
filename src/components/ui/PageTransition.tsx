import { useLocation } from 'react-router-dom';
import { ReactNode } from 'react';

/**
 * Page transition — entrance-only, CSS-driven.
 * The keyed wrapper remounts on navigation and plays `pageEnter`:
 * no exit animation (the old page unmounts instantly, so the
 * scroll-to-top in Layout never jumps a visible outgoing page, and
 * two pages never stack during an overlap — the AnimatePresence
 * "sync" trap). Keeps framer-motion out of the app shell.
 */
export const PageTransition = ({ children }: { children: ReactNode }) => {
  const { pathname } = useLocation();
  return (
    <div key={pathname} className="page-enter">
      {children}
    </div>
  );
};
