import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LockOpen, Upload, CalendarCheck2 } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import MemberSessionAccessModal from '../components/MemberSessionAccessModal';
import { useAuth } from '../context/AuthContext';
import { mockAdminScores } from '../data/mockData';

export default function AdminScoresPage() {
  const navigate = useNavigate();
  const { authFetch } = useAuth();
  const [rows, setRows] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [attendanceByUser, setAttendanceByUser] = useState({});
  const [selectedMemberId, setSelectedMemberId] = useState(null);
  const [pendingCount, setPendingCount] = useState(0);
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const fetchScoresAndPending = useCallback(async () => {
    try {
      const [scoresRes, pendingRes, matrixRes] = await Promise.all([
        authFetch('/api/scores/all'),
        authFetch('/api/materials/pending'),
        authFetch('/api/attendance/matrix'),
      ]);
      if (!scoresRes.ok) throw new Error('Failed to fetch scores');
      const scoresData = await scoresRes.json();
      setRows(scoresData.data || []);

      if (pendingRes.ok) {
        const pendingData = await pendingRes.json();
        setPendingCount((pendingData.data || []).length);
      }
      if (matrixRes.ok) {
        const matrixData = await matrixRes.json();
        setSessions(matrixData.data?.sessions || []);
        const attMap = {};
        (matrixData.data?.members || []).forEach((m) => {
          attMap[m._id] = m.attendanceBySession || {};
        });
        setAttendanceByUser(attMap);
      }
    } catch {
      setRows(
        mockAdminScores.map((r) => ({
          _id: r.id,
          name: r.name,
          role: r.role,
          attendance: r.attendance,
          tasks: r.tasks,
          interactivity: r.interactivity,
          total: r.attendance + r.tasks + r.interactivity,
          isMock: true,
        }))
      );
      setPendingCount(3);
    }
  }, [authFetch]);

  useEffect(() => {
    fetchScoresAndPending();
  }, [fetchScoresAndPending]);

  const handleAwardInteractivity = async (row, value) => {
    const points = Number(value);
    if (![5, 10, 20].includes(points)) return;

    if (row.isMock) {
      setRows((prev) =>
        prev.map((r) =>
          r._id === row._id
            ? { ...r, interactivity: r.interactivity + points, total: r.total + points }
            : r
        )
      );
      showToast(`Awarded +${points} interactivity pts to ${row.name}.`);
      return;
    }

    try {
      const res = await authFetch(`/api/scores/${row._id}/interactivity`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ points }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to award points');

      const updated = data.data.scores;
      setRows((prev) =>
        prev.map((r) =>
          r._id === row._id
            ? {
                ...r,
                attendance: updated.attendance,
                tasks: updated.tasks,
                interactivity: updated.interactivity,
                total: updated.total,
              }
            : r
        )
      );
      showToast(`Awarded +${points} interactivity pts to ${row.name}.`);
    } catch (err) {
      showToast(`Error: ${err.message}`);
    }
  };

  const formatRoleLabel = (role) => {
    if (role === 'team_lead' || role === 'Team Lead') return 'Team Lead';
    if (role === 'admin' || role === 'Admin') return 'Admin';
    return 'Member';
  };

  const roleBadgeClass = (role) => {
    const label = formatRoleLabel(role);
    if (label === 'Team Lead') return 'border-emerald text-emerald';
    if (label === 'Admin') return 'border-border text-text-primary';
    return 'border-border text-text-muted';
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col w-full gap-10">
        {/* Top Action Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[13px] text-text-muted uppercase tracking-wider">
              Committee Management
            </span>
            <h1 className="text-[28px] font-semibold text-text-primary tracking-tight">
              Admin Scores &amp; Attendance
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => navigate('/sessions')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-on-primary text-[13px] font-medium hover:bg-primary-hover transition-colors"
            >
              <LockOpen className="w-4 h-4" />
              <span>Manage / Unlock Sessions</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('/admin/attendance')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-surface text-text-primary border border-border text-[13px] font-medium hover:border-emerald transition-colors"
            >
              <CalendarCheck2 className="w-4 h-4" />
              <span>Attendance Matrix</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('/admin/queue')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-surface text-text-primary border border-border text-[13px] font-medium hover:border-primary transition-colors"
            >
              <Upload className="w-4 h-4" />
              <span>Import Attendance (Excel / Google Sheets)</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('/admin/queue')}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-surface text-text-primary border border-border text-[13px] font-medium hover:border-amber transition-colors"
            >
              <span>Pending Approvals</span>
              <span className="px-2 py-0.5 bg-background text-amber border border-amber font-mono text-[13px]">
                {pendingCount} Pending
              </span>
            </button>
          </div>
        </div>

        {/* Full-Width Committee Table */}
        <div className="w-full bg-surface border border-border overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border bg-surface-high">
                <th className="py-4 px-6 text-[13px] font-medium text-text-muted">Member Name</th>
                <th className="py-4 px-6 text-[13px] font-medium text-text-muted">Role</th>
                <th className="py-4 px-6 text-[13px] font-medium text-text-muted text-right">
                  Attendance Score
                </th>
                <th className="py-4 px-6 text-[13px] font-medium text-text-muted text-right">
                  Tasks Score
                </th>
                <th className="py-4 px-6 text-[13px] font-medium text-text-muted text-right">
                  Interactivity Points
                </th>
                <th className="py-4 px-6 text-[13px] font-medium text-text-muted text-right">
                  Total Score
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map((row) => {
                const total =
                  row.total ?? (row.attendance || 0) + (row.tasks || 0) + (row.interactivity || 0);
                return (
                  <tr key={row._id} className="hover:bg-surface-high transition-colors">
                    <td className="py-4 px-6 text-[14px] text-text-primary">
                      <button
                        type="button"
                        onClick={() => !row.isMock && setSelectedMemberId(row._id)}
                        className="text-left hover:text-emerald transition-colors"
                        title="Click to manage member session unlocks"
                      >
                        {row.name}
                      </button>
                    </td>
                    <td className="py-4 px-6">
                      <span
                        className={`inline-block px-2 py-0.5 bg-background border text-[12px] ${roleBadgeClass(
                          row.role
                        )}`}
                      >
                        {formatRoleLabel(row.role)}
                      </span>
                    </td>
                    <td className="py-4 px-6 font-mono text-[14px] text-text-primary text-right">
                      {row.attendance}
                    </td>
                    <td className="py-4 px-6 font-mono text-[14px] text-text-primary text-right">
                      {row.tasks}
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="inline-flex items-center gap-3">
                        <span className="font-mono text-[14px] text-text-primary">
                          {row.interactivity}
                        </span>
                        <select
                          value=""
                          onChange={(e) => {
                            if (e.target.value) {
                              handleAwardInteractivity(row, e.target.value);
                            }
                          }}
                          aria-label={`Award interactivity points to ${row.name}`}
                          className="bg-background border border-border text-text-primary font-mono text-[13px] px-2.5 py-1.5 focus:outline-none focus:border-primary cursor-pointer"
                        >
                          <option value="">+ Award</option>
                          <option value={5}>+5</option>
                          <option value={10}>+10</option>
                          <option value={20}>+20</option>
                        </select>
                      </div>
                    </td>
                    <td className="py-4 px-6 font-mono text-[14px] font-semibold text-emerald text-right">
                      {total}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {selectedMemberId && (
          <MemberSessionAccessModal
            member={(() => {
              const found = rows.find((r) => r._id === selectedMemberId);
              if (!found) return null;
              return {
                ...found,
                attendanceBySession: attendanceByUser[found._id] || {},
              };
            })()}
            sessions={sessions}
            onClose={() => setSelectedMemberId(null)}
            onUnlockedChange={(memberId, updatedUnlocked) => {
              setRows((prev) =>
                prev.map((r) =>
                  r._id === memberId ? { ...r, unlockedSessions: updatedUnlocked } : r
                )
              );
            }}
          />
        )}

        {toast && (
          <div className="fixed bottom-6 right-6 px-6 py-4 bg-surface border border-primary text-text-primary text-[14px] z-50">
            {toast}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
