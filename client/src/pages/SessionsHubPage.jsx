import { useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import { mockSessions } from '../data/mockData';

export default function SessionsHubPage() {
  const navigate = useNavigate();
  const unlockedCount = mockSessions.filter((s) => s.unlocked).length;

  return (
    <DashboardLayout>
      <div className="flex flex-col w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b border-border">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[13px] text-text-muted uppercase tracking-widest">
              Curriculum // Backend Committee
            </span>
            <h1 className="text-[28px] font-semibold text-text-primary tracking-tight">
              Sessions Hub
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-mono text-[14px] font-semibold text-text-muted">
              {unlockedCount} / {mockSessions.length} UNLOCKED
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-10">
          {mockSessions.map((session) => {
            if (!session.unlocked) {
              return (
                <article
                  key={session.id}
                  className="flex flex-col justify-between bg-background border border-border p-6 min-h-[240px] opacity-75"
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[13px] text-locked">{session.code}</span>
                      <Lock className="w-5 h-5 text-locked" />
                    </div>
                    <p className="text-[14px] text-locked">{session.lockReason}</p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-border flex items-center justify-between">
                    <span className="text-[12px] text-locked">Locked</span>
                    <button
                      type="button"
                      disabled
                      className="px-4 py-2 bg-surface border border-border text-locked text-[13px] font-medium cursor-not-allowed"
                    >
                      Locked
                    </button>
                  </div>
                </article>
              );
            }

            const isCompleted = session.status === 'completed';

            return (
              <article
                key={session.id}
                className="flex flex-col justify-between bg-surface border border-border hover:border-primary transition-colors p-6 min-h-[240px]"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[13px] text-text-muted">{session.code}</span>
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 border border-emerald text-emerald text-[12px] font-medium">
                      <span className="w-1.5 h-1.5 bg-emerald" />
                      {session.root}
                    </span>
                  </div>
                  <h2 className="text-[16px] font-semibold text-text-primary leading-snug">
                    {session.title}
                  </h2>
                </div>

                <div className="pt-6 mt-6 border-t border-border flex items-center justify-between">
                  <span
                    className={`text-[12px] font-medium ${
                      isCompleted ? 'text-text-muted' : 'text-emerald'
                    }`}
                  >
                    {isCompleted ? 'Completed' : 'In Progress'}
                  </span>
                  <button
                    type="button"
                    onClick={() => navigate(`/sessions/${session.id}`)}
                    className="px-4 py-2 bg-primary text-on-primary hover:bg-primary-hover text-[13px] font-medium transition-colors"
                  >
                    Open Session
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}
