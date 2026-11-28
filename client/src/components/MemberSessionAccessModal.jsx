import { useState } from 'react';
import { X, Lock, LockOpen, Check, Minus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function MemberSessionAccessModal({
  member,
  sessions,
  onClose,
  onUnlockedChange,
}) {
  const { authFetch } = useAuth();
  const [busySession, setBusySession] = useState(null);
  const [error, setError] = useState('');

  if (!member) return null;

  const unlockedSet = new Set(member.unlockedSessions || []);
  const attendanceMap = member.attendanceBySession || {};

  const handleToggle = async (sessionNumber, isIndividuallyUnlocked) => {
    setBusySession(sessionNumber);
    setError('');
    try {
      const url = isIndividuallyUnlocked
        ? `/api/users/${member._id}/unlock-session/${sessionNumber}`
        : `/api/users/${member._id}/unlock-session`;
      const res = await authFetch(url, {
        method: isIndividuallyUnlocked ? 'DELETE' : 'POST',
        headers: isIndividuallyUnlocked ? {} : { 'Content-Type': 'application/json' },
        body: isIndividuallyUnlocked ? undefined : JSON.stringify({ sessionNumber }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to update session access');
      onUnlockedChange(member._id, data.data.unlockedSessions || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusySession(null);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] bg-surface border border-border flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-border flex items-start justify-between gap-4 bg-background">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[12px] text-emerald uppercase tracking-widest">
              MEMBER SESSION ACCESS // OVERRIDE
            </span>
            <h2 className="text-[20px] font-semibold text-text-primary">{member.name}</h2>
            <span className="font-mono text-[12px] text-text-muted">{member.email}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 border border-border text-text-muted hover:text-text-primary hover:border-primary transition-colors"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {error && (
          <div className="mx-6 mt-4 px-4 py-2.5 bg-background border border-amber text-[13px] text-amber">
            {error}
          </div>
        )}

        {/* 13 Sessions List */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="border border-border divide-y divide-border">
            {sessions.map((s) => {
              const attendedVal = attendanceMap[s.sessionNumber];
              const isGlobalOpen = Boolean(s.globalUnlocked ?? s.isUnlocked);
              const isIndividuallyUnlocked = unlockedSet.has(s.sessionNumber);
              const isBusy = busySession === s.sessionNumber;

              return (
                <div
                  key={s._id || s.sessionNumber}
                  className="px-4 py-3.5 bg-background/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="font-mono text-[12px] text-text-muted shrink-0">
                      S{String(s.sessionNumber).padStart(2, '0')}
                    </span>
                    <span className="text-[14px] font-medium text-text-primary truncate">
                      {s.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 flex-wrap">
                    {/* Attendance Badge */}
                    {attendedVal === true ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 border border-emerald text-emerald bg-background font-mono text-[11px]">
                        <Check className="w-3 h-3" />
                        Attended
                      </span>
                    ) : attendedVal === false ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 border border-red-400/50 text-red-400 bg-background font-mono text-[11px]">
                        <X className="w-3 h-3" />
                        Missed
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 border border-border text-text-muted bg-background font-mono text-[11px]">
                        <Minus className="w-3 h-3" />
                        Unmarked
                      </span>
                    )}

                    {/* Lock Status Badge */}
                    {isGlobalOpen ? (
                      <span className="px-2.5 py-1 border border-emerald/60 text-emerald font-mono text-[11px]">
                        Global Open
                      </span>
                    ) : isIndividuallyUnlocked ? (
                      <span className="px-2.5 py-1 border border-amber text-amber font-mono text-[11px]">
                        Individually Unlocked
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 border border-border text-locked font-mono text-[11px]">
                        <Lock className="w-3 h-3" />
                        Locked
                      </span>
                    )}

                    {/* Individual Unlock Toggle Button */}
                    {!isGlobalOpen && (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleToggle(s.sessionNumber, isIndividuallyUnlocked)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium border transition-colors disabled:opacity-50 ${
                          isIndividuallyUnlocked
                            ? 'border-border text-text-muted hover:border-amber hover:text-amber'
                            : 'bg-primary text-on-primary border-primary hover:bg-primary-hover'
                        }`}
                      >
                        <LockOpen className="w-3.5 h-3.5" />
                        <span>
                          {isBusy
                            ? 'Saving...'
                            : isIndividuallyUnlocked
                              ? 'Revoke Unlock'
                              : 'Unlock for Member'}
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
