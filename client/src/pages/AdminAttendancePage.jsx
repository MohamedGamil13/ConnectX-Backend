import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, Search } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import MemberSessionAccessModal from '../components/MemberSessionAccessModal';
import { useAuth } from '../context/AuthContext';

export default function AdminAttendancePage() {
  const navigate = useNavigate();
  const { authFetch } = useAuth();
  const [sessions, setSessions] = useState([]);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedMemberId, setSelectedMemberId] = useState(null);

  const fetchMatrix = useCallback(async () => {
    try {
      const res = await authFetch('/api/attendance/matrix');
      if (!res.ok) throw new Error('Failed to load attendance matrix');
      const payload = await res.json();
      setSessions(payload.data?.sessions || []);
      setMembers(payload.data?.members || []);
    } catch {
      setSessions([]);
      setMembers([]);
    } finally {
      setLoading(false);
    }
  }, [authFetch]);

  useEffect(() => {
    fetchMatrix();
  }, [fetchMatrix]);

  const handleUnlockedChange = (memberId, updatedUnlocked) => {
    setMembers((prev) =>
      prev.map((m) =>
        m._id === memberId ? { ...m, unlockedSessions: updatedUnlocked } : m
      )
    );
  };

  const filteredMembers = members.filter((m) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      m.name?.toLowerCase().includes(q) || m.email?.toLowerCase().includes(q)
    );
  });

  const selectedMember = members.find((m) => m._id === selectedMemberId) || null;

  return (
    <DashboardLayout>
      <div className="flex flex-col w-full gap-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-border">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[13px] text-text-muted uppercase tracking-widest">
              ADMIN // ATTENDANCE MATRIX
            </span>
            <h1 className="text-[28px] font-semibold text-text-primary tracking-tight">
              Committee Attendance Matrix
            </h1>
            <p className="text-[13px] text-text-muted">
              Click any member row to inspect missed sessions and grant individual session unlocks.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('/admin/queue')}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-on-primary text-[13px] font-medium hover:bg-primary-hover transition-colors self-start md:self-auto"
          >
            <Upload className="w-4 h-4" />
            <span>Import Attendance Sheet</span>
          </button>
        </div>

        {/* Search */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter by name or email..."
              className="w-full bg-surface border border-border pl-10 pr-4 py-2 text-[13px] text-text-primary placeholder:text-locked focus:outline-none focus:border-primary"
            />
          </div>

          <span className="font-mono text-[13px] text-text-muted">
            {filteredMembers.length} MEMBERS · {sessions.length || 13} SESSIONS
          </span>
        </div>

        {/* Matrix Table */}
        {loading ? (
          <div className="py-16 text-center font-mono text-[13px] text-text-muted animate-pulse">
            LOADING ATTENDANCE MATRIX...
          </div>
        ) : (
          <div className="w-full bg-surface border border-border overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border bg-surface-high">
                  <th className="py-3.5 px-4 text-[12px] font-medium text-text-muted sticky left-0 bg-surface-high z-10 min-w-[210px]">
                    Member
                  </th>
                  <th className="py-3.5 px-3 text-[12px] font-medium text-text-muted text-right whitespace-nowrap">
                    Attended
                  </th>
                  <th className="py-3.5 px-3 text-[12px] font-medium text-text-muted text-right whitespace-nowrap">
                    Rate
                  </th>
                  {sessions.map((s) => (
                    <th
                      key={s._id || s.sessionNumber}
                      title={s.title}
                      className="py-3.5 px-2.5 font-mono text-[12px] font-medium text-text-muted text-center whitespace-nowrap"
                    >
                      S{String(s.sessionNumber).padStart(2, '0')}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredMembers.map((member) => (
                  <tr
                    key={member._id}
                    onClick={() => setSelectedMemberId(member._id)}
                    className="hover:bg-surface-high cursor-pointer transition-colors"
                  >
                    <td className="py-3.5 px-4 sticky left-0 bg-surface z-10">
                      <div className="flex flex-col">
                        <span className="text-[13px] font-medium text-text-primary">
                          {member.name}
                        </span>
                        <span className="font-mono text-[11px] text-text-muted">
                          {member.email}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-3 font-mono text-[13px] text-text-primary text-right">
                      {member.attendedCount}
                    </td>
                    <td className="py-3.5 px-3 font-mono text-[13px] text-emerald text-right">
                      {member.attendancePercent}%
                    </td>
                    {sessions.map((s) => {
                      const val = member.attendanceBySession?.[s.sessionNumber];
                      return (
                        <td key={s.sessionNumber} className="py-3.5 px-2 text-center">
                          {val === true ? (
                            <span className="inline-flex items-center justify-center w-6 h-6 border border-emerald text-emerald bg-background font-mono text-[12px]">
                              ✓
                            </span>
                          ) : val === false ? (
                            <span className="inline-flex items-center justify-center w-6 h-6 border border-red-400/40 text-red-400 bg-background font-mono text-[12px]">
                              ✗
                            </span>
                          ) : (
                            <span className="font-mono text-[12px] text-locked">—</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {selectedMember && (
          <MemberSessionAccessModal
            member={selectedMember}
            sessions={sessions}
            onClose={() => setSelectedMemberId(null)}
            onUnlockedChange={handleUnlockedChange}
          />
        )}
      </div>
    </DashboardLayout>
  );
}
