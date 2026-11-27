import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../store';
import PageMeta from '../components/ui/PageMeta';
import { DEMO_USERS } from '../data/demoUsers';
import { AuthShell } from '../components/auth/AuthShell';
import { EyeIcon, ArrowLeftIcon } from '../components/ui/icons';
import { FAKE_DELAY_MS } from '../config/constants';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { setUser } = useAuth();
  const redirectTo = location.state?.from?.pathname || '/';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    await new Promise((r) => setTimeout(r, FAKE_DELAY_MS)); // simulate network

    const match = DEMO_USERS.find(
      (u) => u.email === email.trim().toLowerCase() && u.password === password
    );

    if (match) {
      setUser({
        uid: `fake-${match.username}`,
        email: match.email,
        username: match.username,
        phone: '',
        address: '',
        role: 'user',
        createdAt: new Date().toISOString(),
        favorites: [],
      });
      navigate(redirectTo);
    } else {
      setError('Email or password is incorrect.');
    }

    setLoading(false);
  };

  return (
    <AuthShell heading={<>Welcome<br />back.</>}>
      <PageMeta title="Sign In" noIndex />

      <button
        onClick={() => navigate('/')}
        className="absolute top-6 left-6 z-20 flex items-center gap-2 text-white/50 text-xs tracking-[0.2em] uppercase hover:text-white transition-colors"
        aria-label="Back to home"
      >
        <ArrowLeftIcon size={14} strokeWidth={2} />
        Back
      </button>

      <p className="text-white/50 text-[11px] tracking-[0.25em] uppercase mb-3">Account</p>
      <h1 className="text-white mb-8 font-display" style={{ fontSize: '2rem' }}>Sign In</h1>

      {error && (
        <div role="alert" className="border border-accent/30 bg-accent/10 text-accent px-4 py-3 text-xs mb-6">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div>
          <label htmlFor="email" className="block text-white/50 text-[11px] tracking-[0.2em] uppercase mb-2">Email</label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required autoComplete="email" className="input w-full" />
        </div>
        <div>
          <label htmlFor="password" className="block text-white/50 text-[11px] tracking-[0.2em] uppercase mb-2">Password</label>
          <div className="relative">
            <input id="password" type={showPw ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required autoComplete="current-password" className="input w-full pr-10" />
            <button type="button" onClick={() => setShowPw(!showPw)} aria-label={showPw ? 'Hide password' : 'Show password'} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors">
              <EyeIcon open={showPw} />
            </button>
          </div>
        </div>
        <button type="submit" disabled={loading} className="w-full py-4 bg-white text-[#0a0a0a] text-xs font-bold tracking-[0.2em] uppercase hover:bg-white/90 transition-colors disabled:opacity-50 mt-2">
          {loading ? <><span aria-hidden="true">…</span><span className="sr-only">Signing in…</span></> : 'Sign In'}
        </button>
      </form>

      {/* Demo credentials */}
      <div className="mt-8 border border-white/[0.06] p-4 space-y-2">
        <p className="text-white/50 text-[10px] tracking-[0.2em] uppercase mb-3">Demo credentials</p>
        {DEMO_USERS.map((u) => (
          <button
            key={u.email}
            type="button"
            onClick={() => { setEmail(u.email); setPassword(u.password); }}
            className="w-full text-left group"
          >
            <div className="flex justify-between items-center">
              <span className="text-white/50 text-xs group-hover:text-white/70 transition-colors">{u.email}</span>
              <span className="text-white/50 text-[10px] group-hover:text-white/50 transition-colors">{u.password}</span>
            </div>
          </button>
        ))}
      </div>

      <p className="text-white/50 text-xs text-center mt-6">
        No account?{' '}
        <Link to="/register" className="text-white hover:text-white/70 transition-colors">Create one</Link>
      </p>
    </AuthShell>
  );
};

export default Login;
