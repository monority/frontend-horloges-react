import { useState, useRef, useCallback, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { createPortal } from 'react-dom';
import { useAppStore } from '../../store';
import { CartIcon, HeartIcon, SearchIcon, UserIcon, CloseIcon, MenuIcon } from '../ui/icons';

const NAV_LINKS = [
  { label: "Men's", path: '/shop/men' },
  { label: "Women's", path: '/shop/women' },
  { label: 'New In', path: '/shop/new' },
  { label: 'Sale', path: '/shop/sale', highlight: true },
];

const Nav = ({ isScrolled }: { isScrolled: boolean }) => {
  const navigate = useNavigate();
  const location = useLocation();
  // Scalar selectors — Nav must not re-render on unrelated user/store changes
  const cartCount = useAppStore((s) => s.cart.items.reduce((t, i) => t + i.quantity, 0));
  const isAuthenticated = useAppStore((s) => s.isAuthenticated);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  const isHome = location.pathname === '/';
  const scrolled = isScrolled || mobileOpen || !isHome;

  const isActive = useCallback(
    (path: string) =>
      path === '/shop'
        ? location.pathname === '/shop'
        : location.pathname.startsWith(path),
    [location.pathname]
  );

  const go = useCallback((path: string) => {
    navigate(path);
    setMobileOpen(false);
  }, [navigate]);

  const handleSearch = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    navigate(`/search?q=${encodeURIComponent(q)}`);
    setSearchOpen(false);
    setSearchQuery('');
    setMobileOpen(false);
  }, [searchQuery, navigate]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  // Escape closes the menu, focus returns to the hamburger
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      hamburgerRef.current?.focus();
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
          ? 'bg-[#0a0a0a]/95 backdrop-blur-md border-b border-white/[0.06]'
          : 'bg-gradient-to-b from-black/60 to-transparent'
          }`}
      >
        {/* Announcement strip — always dark, always visible */}
        <div className="border-b border-white/[0.06]">
          <div className="container flex items-center justify-center py-2 gap-6">
            <span className="text-white/50 text-[10px] tracking-[0.25em] uppercase">Free Shipping Over $200</span>
            <span className="w-px h-3 bg-white/10" aria-hidden="true" />
            <span className="text-white/50 text-[10px] tracking-[0.25em] uppercase">SS 2026 Collection</span>
            <span className="w-px h-3 bg-white/10 hidden sm:block" aria-hidden="true" />
            <span className="text-white/50 text-[10px] tracking-[0.25em] uppercase hidden sm:block">30-Day Returns</span>
          </div>
        </div>

        {/* Main bar */}
        <div className="container">
          <div className="flex items-center justify-between h-14">

            {/* Logo */}
            <button
              onClick={() => navigate('/')}
              className="flex-shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/30"
              aria-label="HORLOGÉ home"
            >
              <span className="text-white text-lg font-black tracking-[-0.02em] font-display">
                HORLOGÉ
              </span>
            </button>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.path}
                  onClick={() => navigate(link.path)}
                  className={`text-[11px] font-semibold tracking-[0.2em] uppercase transition-colors duration-200 ${isActive(link.path)
                    ? 'text-white'
                    : link.highlight
                      ? 'text-accent hover:text-red-400'
                      : 'text-white/70 hover:text-white'
                    }`}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-0.5">

              {/* Search */}
              {searchOpen ? (
                <form onSubmit={handleSearch} className="flex items-center gap-2 mr-1">
                  <input
                    ref={searchRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search..."
                    className="h-8 w-32 sm:w-48 px-3 text-xs bg-white/5 border border-white/10 text-white placeholder:text-white/50 focus:outline-none focus:border-white/30 transition-colors"
                    autoComplete="off"
                    aria-label="Search products"
                    onBlur={() => { if (!searchQuery) setSearchOpen(false); }}
                  />
                  <button
                    type="button"
                    onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                    className="w-8 h-8 flex items-center justify-center text-white/50 hover:text-white transition-colors"
                    aria-label="Close search"
                  >
                    <CloseIcon size={13} />
                  </button>
                </form>
              ) : (
                <button
                  onClick={() => { setSearchOpen(true); setTimeout(() => searchRef.current?.focus(), 50); }}
                  className="w-10 h-10 flex items-center justify-center text-white/70 hover:text-white transition-colors"
                  aria-label="Search"
                >
                  <SearchIcon />
                </button>
              )}

              <button
                onClick={() => navigate('/favorites')}
                className="hidden md:flex w-10 h-10 items-center justify-center text-white/70 hover:text-white transition-colors"
                aria-label="Favorites"
              >
                <HeartIcon />
              </button>

              <button
                onClick={() => navigate(isAuthenticated ? '/profile' : '/login')}
                className="hidden md:flex w-10 h-10 items-center justify-center text-white/70 hover:text-white transition-colors"
                aria-label={isAuthenticated ? 'My account' : 'Sign in'}
              >
                <UserIcon />
              </button>

              <button
                onClick={() => navigate('/cart')}
                className="relative w-10 h-10 flex items-center justify-center text-white/70 hover:text-white transition-colors"
                aria-label={`Cart${cartCount > 0 ? `, ${cartCount} items` : ''}`}
              >
                <CartIcon />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 min-w-[14px] h-[14px] px-0.5 text-[9px] font-bold text-white bg-accent rounded-full flex items-center justify-center leading-none">
                    {cartCount > 9 ? '9+' : cartCount}
                  </span>
                )}
              </button>

              {/* Mobile hamburger */}
              <button
                ref={hamburgerRef}
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden w-10 h-10 flex items-center justify-center text-white/70 hover:text-white transition-colors ml-1"
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu - rendered via portal */}
        {mobileOpen && createPortal(
          <div
            className="fixed inset-0 z-[100] bg-[#0a0a0a] overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            data-lenis-prevent
          >
            {/* Close button */}
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-4 right-4 w-12 h-12 flex items-center justify-center text-white/70 hover:text-white z-10"
              aria-label="Close menu"
            >
              <CloseIcon size={24} />
            </button>

            <div className="min-h-screen flex flex-col px-6 py-20">

              {/* Search */}
              <form onSubmit={handleSearch} className="relative mb-8">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full h-12 pl-10 pr-4 bg-white/5 border border-white/10 text-white text-base focus:outline-none focus:border-white/30 placeholder:text-white/50"
                  autoComplete="off"
                  aria-label="Search products"
                />
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50">
                  <SearchIcon size={18} />
                </span>
              </form>

              {/* Links */}
              <nav className="flex-1" aria-label="Mobile navigation">
                {NAV_LINKS.map((link, i) => (
                  <button
                    key={link.path}
                    onClick={() => go(link.path)}
                    className={`flex items-end justify-between w-full py-6 border-b border-white/10 text-left transition-colors ${isActive(link.path) ? 'text-white' : link.highlight ? 'text-red-400' : 'text-white/70 hover:text-white'
                      }`}
                  >
                    <span
                      className="font-black leading-none font-display"
                      style={{ fontSize: 'clamp(2rem, 10vw, 3rem)' }}
                    >
                      {link.label}
                    </span>
                    <span className="text-xs tracking-[0.2em] uppercase text-white/50 mb-2">
                      0{i + 1}
                    </span>
                  </button>
                ))}
              </nav>

              {/* Bottom actions */}
              <div className="pt-8 flex flex-col gap-4">
                {isAuthenticated ? (
                  <button
                    onClick={() => go('/profile')}
                    className="w-full py-4 bg-white text-[#0a0a0a] text-sm font-bold tracking-[0.15em] uppercase hover:bg-white/90 transition-colors"
                  >
                    My Profile
                  </button>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => go('/register')}
                      className="py-4 bg-white text-[#0a0a0a] text-sm font-bold tracking-[0.15em] uppercase hover:bg-white/90 transition-colors"
                    >
                      Join Free
                    </button>
                    <button
                      onClick={() => go('/login')}
                      className="py-4 border border-white/20 text-white text-sm tracking-[0.15em] uppercase hover:bg-white/5 transition-colors"
                    >
                      Sign In
                    </button>
                  </div>
                )}
                <div className="flex items-center justify-center gap-8 pt-4 border-t border-white/10">
                  <button
                    onClick={() => go('/favorites')}
                    className="text-white/70 hover:text-white flex items-center gap-2 text-sm tracking-wide uppercase transition-colors"
                  >
                    <HeartIcon /> Wishlist
                  </button>
                  <button
                    onClick={() => go('/cart')}
                    className="text-white/70 hover:text-white flex items-center gap-2 text-sm tracking-wide uppercase transition-colors"
                  >
                    <CartIcon /> Cart {cartCount > 0 && `(${cartCount})`}
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
      </header>

    </>
  );
};

export default Nav;
