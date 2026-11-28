import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus('');

    setTimeout(() => {
      setLoading(false);
      setStatus('Session verified. Redirecting...');
      setTimeout(() => {
        navigate('/roadmap');
      }, 300);
    }, 400);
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

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary hover:bg-primary-hover text-on-primary text-[13px] font-medium py-2.5 px-6 mt-2 transition-colors disabled:opacity-60"
          >
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>

          {status && (
            <p className="text-[12px] text-emerald text-center font-medium">{status}</p>
          )}
        </form>
      </div>
    </main>
  );
}
