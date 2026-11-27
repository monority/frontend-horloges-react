import { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';

const AUTH_BENEFITS = [
  'Exclusive drops & early access',
  'Rewards program & VIP perks',
  'Free shipping on orders over $200',
];

const AUTH_STATS: Array<[string, string]> = [
  ['50K+', 'Customers'],
  ['200+', 'Products'],
  ['4.9', 'Rating'],
];

interface AuthShellProps {
  /** Left-panel heading (e.g. "Welcome back.") */
  heading: ReactNode;
  /** Right-column form content */
  children: ReactNode;
}

/**
 * Shared two-column shell for Login / Register — branding panel + form slot.
 */
export const AuthShell = ({ heading, children }: AuthShellProps) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex">
      {/* Left — branding (desktop) */}
      <div className="hidden lg:flex flex-1 flex-col justify-between p-16 border-r border-white/[0.06]">
        <button
          onClick={() => navigate('/')}
          className="text-white text-xl font-black tracking-[-0.02em] focus-visible:outline-none font-display"
        >
          HORLOGÉ
        </button>
        <div>
          {/* Decorative panel text — the page h1 lives in the form column */}
          <p className="text-white leading-tight mb-6 font-display" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            {heading}
          </p>
          <div className="space-y-3">
            {AUTH_BENEFITS.map((text) => (
              <div key={text} className="flex items-center gap-3">
                <span className="w-1 h-1 rounded-full bg-white/30" aria-hidden="true" />
                <span className="text-white/50 text-sm">{text}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex gap-10">
          {AUTH_STATS.map(([value, label]) => (
            <div key={label}>
              <p className="text-white font-bold text-xl font-display">{value}</p>
              <p className="text-white/50 text-xs tracking-widest uppercase mt-0.5">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right — form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-sm">
          <div className="lg:hidden mb-10">
            <p className="text-white text-xl font-black font-display">HORLOGÉ</p>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
};
