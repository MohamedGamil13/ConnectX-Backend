import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import { mockSessions } from '../data/mockData';

export default function SessionsHubPage() {
  const navigate = useNavigate();
  const { authFetch, isAdmin } = useAuth();
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [unlocking, setUnlocking] = useState(null);
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const fetchSessions = useCallback(async () => {
    try {
      const res = await authFetch('/api/sessions');
      if (!res.ok) throw new Error('API error');
      const data = await res.json();
      setSessions(data.sessions);
    } catch {
      setSessions(mockSessions.map((s) => ({
        _id: s.id,
        sessionNumber: s.number,
        title: s.title,
        rootCategory: s.root,
        isUnlocked: s.unlocked,
        taskOpened: s.status === 'completed',
      })));
    } finally {
      setLoading(false);
    }
  }, [authFetch]);

  useEffect(() => { fetchSessions(); }, [fetchSessions]);

  const handleUnlock = async (session) => {
    setUnlocking(session._id);
    try {
      const res = await authFetch(`/api/sessions/${session._id}/unlock`, { method: 'PATCH' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setSessions((prev) =>
        prev.map((s) => (s._id === session._id ? { ...s, isUnlocked: true } : s))
      );
      showToast(`Session ${session.sessionNumber} unlocked.`);
    } catch (err) {
      showToast(`Error: ${err.message}`);
    } finally {
      setUnlocking(null);
    }
  };

  const unlockedCount = sessions.filter((s) => s.isUnlocked).length;

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <span className="font-mono text-[13px] text-text-muted tracking-widest animate-pulse">
            LOADING SESSIONS...
          </span>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="flex flex-col w-full">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b border-border">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[13px] text-text-muted uppercase tracking-widest">
              Curriculum // Backend Committee
            </span>
            <h1 className="text-[28px] font-semibold text-text-primary tracking-tight">
              Sessions Hub
            </h1>
          </div>
          <span className="font-mono text-[14px] font-semibold text-text-muted">
            {unlockedCount} / {sessions.length} UNLOCKED
          </span>
        </div>

        {/* Session Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-10">
          {sessions.map((session) => {
            if (!session.isUnlocked) {
              return (
                <article
                  key={session._id}
                  className="flex flex-col justify-between bg-background border border-border p-6 min-h-[240px] opacity-75"
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[13px] text-locked">
                        SESSION {String(session.sessionNumber).padStart(2, '0')}
                      </span>
                      <Lock className="w-5 h-5 text-locked" />
                    </div>
                    <p className="text-[14px] text-locked">
                      Locked until previous session task is opened by Admin
                    </p>
                  </div>
                  <div className="pt-6 mt-6 border-t border-border flex items-center justify-between">
                    <span className="text-[12px] text-locked">Locked</span>
                    {isAdmin ? (
                      <button
                        type="button"
                        onClick={() => handleUnlock(session)}
                        disabled={unlocking === session._id}
                        className="px-4 py-2 bg-primary text-on-primary text-[13px] font-medium hover:bg-primary-hover transition-colors disabled:opacity-60"
                      >
                        {unlocking === session._id ? 'Unlocking...' : 'Unlock Session'}
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="px-4 py-2 bg-surface border border-border text-locked text-[13px] font-medium cursor-not-allowed"
                      >
                        Locked
                      </button>
                    )}
                  </div>
                </article>
              );
            }

            return (
              <article
                key={session._id}
                className="flex flex-col justify-between bg-surface border border-border hover:border-primary transition-colors p-6 min-h-[240px]"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[13px] text-text-muted">
                      SESSION {String(session.sessionNumber).padStart(2, '0')}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 border border-emerald text-emerald text-[12px] font-medium">
                      <span className="w-1.5 h-1.5 bg-emerald" />
                      {session.rootCategory}
                    </span>
                  </div>
                  <h2 className="text-[16px] font-semibold text-text-primary leading-snug">
                    {session.title}
                  </h2>
                </div>
                <div className="pt-6 mt-6 border-t border-border flex items-center justify-between">
                  <span className={`text-[12px] font-medium ${session.taskOpened ? 'text-text-muted' : 'text-emerald'}`}>
                    {session.taskOpened ? 'Completed' : 'In Progress'}
                  </span>
                  <button
                    type="button"
                    onClick={() => navigate(`/sessions/${session._id}`)}
                    className="px-4 py-2 bg-primary text-on-primary hover:bg-primary-hover text-[13px] font-medium transition-colors"
                  >
                    Open Session
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {toast && (
          <div className="fixed bottom-6 right-6 px-6 py-4 bg-surface border border-primary text-text-primary text-[14px] z-50">
            {toast}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
