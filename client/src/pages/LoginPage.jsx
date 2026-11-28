import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, user } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Already logged in
  if (user) {
    navigate('/roadmap', { replace: true });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await login(email.trim(), password);
      navigate('/roadmap');
    } catch (err) {
      setError(err.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen w-full bg-background flex items-center justify-center px-6 py-10">
      <div className="w-full max-w-md bg-surface border border-border p-10 flex flex-col items-center">
        <img
          src="/connectx-logo.png"
          alt="Connect X Logo"
          className="w-16 h-16 object-contain mb-6"
        />
        <h1 className="text-[20px] font-semibold text-text-primary text-center mb-8 tracking-tight">
          Connect X — Backend Committee
        </h1>

        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-6">
          <div className="flex flex-col w-full">
            <label htmlFor="email" className="text-[13px] font-medium text-text-muted mb-1.5">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="member@connectx.dev"
              className="w-full bg-background border border-border text-text-primary placeholder:text-locked text-[14px] px-4 py-2.5 focus:outline-none focus:border-primary transition-colors"
            />
          </div>

          <div className="flex flex-col w-full">
            <label htmlFor="password" className="text-[13px] font-medium text-text-muted mb-1.5">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full bg-background border border-border text-text-primary placeholder:text-locked text-[14px] px-4 py-2.5 focus:outline-none focus:border-primary transition-colors"
            />
          </div>

          {error && (
            <p className="text-[12px] text-red-400 font-medium border border-red-400/30 bg-red-900/10 px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary hover:bg-primary-hover text-on-primary text-[13px] font-medium py-2.5 px-6 mt-2 transition-colors disabled:opacity-60"
          >
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>

          {/* Demo credentials hint */}
          <div className="border border-border bg-surface p-3 flex flex-col gap-1">
            <p className="font-mono text-[11px] text-text-muted uppercase tracking-widest mb-1">Demo Credentials</p>
            <p className="font-mono text-[12px] text-text-muted">Admin: admin1@connectx.dev</p>
            <p className="font-mono text-[12px] text-text-muted">Lead: lead@connectx.dev</p>
            <p className="font-mono text-[12px] text-text-muted">Member: member1@connectx.dev</p>
            <p className="font-mono text-[12px] text-locked">Password: Password123!</p>
          </div>
        </form>
      </div>
    </main>
  );
}
