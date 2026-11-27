import { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Nav from './Nav';
import Footer from './Footer';
import Toast from '../ui/Toast';
import { PageTransition } from '../ui/PageTransition';

// ── Layout ────────────────────────────────────────────────────────────────────
const Layout = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#0a0a0a' }}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] focus:bg-white focus:text-[#0a0a0a] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:tracking-widest focus:uppercase"
      >
        Skip to content
      </a>
      <Nav isScrolled={isScrolled} />
      <main className="flex-1" id="main-content">
        {!isHome && <div className="h-[86px]" aria-hidden="true" />}
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>
      <Footer />
      <Toast />
    </div>
  );
};

export default Layout;
