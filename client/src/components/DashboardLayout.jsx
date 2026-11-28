import { useEffect, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Map, Terminal, ShieldCheck, CalendarCheck2, Upload, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function DashboardLayout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [liveScores, setLiveScores] = useState(null);
  const navigate = useNavigate();
  const { user, logout, authFetch, isAdmin, isAdminOrLead } = useAuth();

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    authFetch('/api/scores/me')
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (!cancelled && payload?.data?.scores) {
          setLiveScores(payload.data.scores);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [user, authFetch]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const initials = user
    ? user.name
        .split(' ')
        .map((p) => p[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'CX';

  const scores = liveScores || user?.scores || { attendance: 0, tasks: 0, interactivity: 0, total: 0 };

  const navItems = [
    { to: '/roadmap', label: 'Roadmap', icon: Map },
    { to: '/sessions', label: 'Sessions', icon: Terminal },
    ...(isAdminOrLead ? [{ to: '/upload', label: 'Upload', icon: Upload }] : []),
    ...(isAdmin
      ? [
          { to: '/admin/scores', label: 'Admin', icon: ShieldCheck },
          { to: '/admin/attendance', label: 'Attendance', icon: CalendarCheck2 },
        ]
      : []),
  ];

  return (
    <div className="min-h-screen bg-background text-text-primary">
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Fixed Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-full w-60 bg-surface border-r border-border z-50 flex flex-col transition-transform duration-200 lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-16 px-6 flex items-center justify-between border-b border-border">
          <div className="flex items-center gap-3">
            <img
              src="/connectx-logo.png"
              alt="Connect X Logo"
              className="w-7 h-7 object-contain"
            />
            <span className="text-[15px] font-semibold text-text-primary tracking-tight">
              Connect X Backend
            </span>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden text-text-muted hover:text-text-primary"
            aria-label="Close navigation"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex-1 px-4 py-6 flex flex-col gap-1">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2.5 text-[13px] font-medium transition-colors border ${
                  isActive
                    ? 'bg-surface-high text-text-primary border-border'
                    : 'text-text-muted border-transparent hover:bg-surface-high hover:text-text-primary'
                }`
              }
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-border">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2 text-[13px] font-medium text-text-muted hover:text-text-primary hover:bg-surface-high transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Container */}
      <div className="lg:pl-60">
        {/* Top Bar */}
        <header className="fixed top-0 left-0 lg:left-60 right-0 h-16 bg-surface-low border-b border-border z-30 px-4 lg:px-8 flex items-center justify-between lg:justify-end gap-6">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="lg:hidden text-text-muted hover:text-text-primary"
            aria-label="Open navigation"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-5">
            <div className="hidden md:flex items-center px-4 py-1.5 bg-surface border border-border font-mono text-[13px] font-semibold text-text-muted">
              Total: {scores.total} pts | Attendance: {scores.attendance} | Tasks:{' '}
              {scores.tasks} | Interactivity: {scores.interactivity}
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[13px] font-medium text-text-primary">
                {user?.name || 'Guest'}
              </span>
              <div className="w-8 h-8 bg-surface border border-border flex items-center justify-center font-mono text-[12px] font-semibold text-primary">
                {initials}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="pt-16 min-h-screen bg-background">
          <div className="max-w-[1120px] mx-auto px-4 sm:px-8 py-10">{children}</div>
        </main>
      </div>
    </div>
  );
}
