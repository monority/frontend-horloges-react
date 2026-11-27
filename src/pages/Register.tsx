import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../store';
import PageMeta from '../components/ui/PageMeta';
import { AuthShell } from '../components/auth/AuthShell';
import { EyeIcon, ArrowLeftIcon } from '../components/ui/icons';
import { FAKE_DELAY_MS } from '../config/constants';

const USERNAME_RE = /^[a-zA-Z0-9_]{3,20}$/;

const pwStrength = (pw: string): number => {
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[A-Z]/.test(pw)) s++;
  if (/[0-9]/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return s;
};

const STRENGTH_LABELS = ['', 'Weak', 'Fair', 'Good', 'Strong'];
const STRENGTH_COLORS = ['', 'bg-accent', 'bg-warning', 'bg-yellow-400', 'bg-success'];

const Register = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { setUser } = useAuth();
  const redirectTo = location.state?.from?.pathname || '/';

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const strength = pwStrength(password);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    const trimmed = username.trim();
    if (!USERNAME_RE.test(trimmed)) { setError('Username: 3-20 chars, letters/numbers/underscores.'); return; }
    if (password.length < 8) { setError('Password must be at least 8 characters.'); return; }
    if (strength < 2) { setError('Password too weak. Add uppercase, numbers, or symbols.'); return; }
    setLoading(true);

    await new Promise((r) => setTimeout(r, FAKE_DELAY_MS)); // simulate network

    // Demo only: the account is kept in the local session — there is no
    // backend, so credentials are discarded and can't be reused to log in.
    setUser({
      uid: `local-${Date.now()}`,
      email: email.trim().toLowerCase(),
      username: trimmed,
      phone: '',
      address: '',
      role: 'user',
      createdAt: new Date().toISOString(),
      favorites: [],
    });
    navigate(redirectTo);
    setLoading(false);
  };

  return (
    <AuthShell heading={<>Join the<br />community.</>}>
      <PageMeta title="Create Account" noIndex />

      <button
        onClick={() => navigate('/')}
        className="absolute top-6 left-6 z-20 flex items-center gap-2 text-white/50 text-xs tracking-[0.2em] uppercase hover:text-white transition-colors"
        aria-label="Back to home"
      >
        <ArrowLeftIcon size={14} strokeWidth={2} />
        Back
      </button>

      <p className="text-white/50 text-[11px] tracking-[0.25em] uppercase mb-3">Account</p>
      <h1 className="text-white mb-8 font-display" style={{ fontSize: '2rem' }}>Create Account</h1>

      {error && (
        <div role="alert" className="border border-accent/30 bg-accent/10 text-accent px-4 py-3 text-xs mb-6">{error}</div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div>
          <label htmlFor="username" className="block text-white/50 text-[11px] tracking-[0.2em] uppercase mb-2">Username</label>
          <input id="username" type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="johndoe" required autoComplete="username" maxLength={20} className="input w-full" />
          <p className="text-white/50 text-[10px] mt-1">3-20 chars, letters/numbers/underscores</p>
        </div>
        <div>
          <label htmlFor="email" className="block text-white/50 text-[11px] tracking-[0.2em] uppercase mb-2">Email</label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required autoComplete="email" className="input w-full" />
        </div>
        <div>
          <label htmlFor="password" className="block text-white/50 text-[11px] tracking-[0.2em] uppercase mb-2">Password</label>
          <div className="relative">
            <input id="password" type={showPw ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required minLength={8} autoComplete="new-password" className="input w-full pr-10" />
            <button type="button" onClick={() => setShowPw(!showPw)} aria-label={showPw ? 'Hide' : 'Show'} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors">
              <EyeIcon open={showPw} />
            </button>
          </div>
          {password.length > 0 && (
            <div className="mt-2">
              <div className="flex gap-1 mb-1" aria-hidden="true">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className={`h-0.5 flex-1 transition-colors ${i <= strength ? STRENGTH_COLORS[strength] : 'bg-white/10'}`} />
                ))}
              </div>
              <p role="status" className="text-white/50 text-[10px]">Strength: {STRENGTH_LABELS[strength] || 'Very weak'}</p>
            </div>
          )}
        </div>
        <button type="submit" disabled={loading} className="w-full py-4 bg-white text-[#0a0a0a] text-xs font-bold tracking-[0.2em] uppercase hover:bg-white/90 transition-colors disabled:opacity-50 mt-2">
          {loading ? <><span aria-hidden="true">…</span><span className="sr-only">Creating account…</span></> : 'Create Account'}
        </button>
      </form>

      <p className="text-white/50 text-xs text-center mt-8">
        Already have an account?{' '}
        <Link to="/login" state={location.state} className="text-white hover:text-white/70 transition-colors">Sign in</Link>
      </p>
    </AuthShell>
  );
};

export default Register;
