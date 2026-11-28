import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LockOpen, Upload } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import { mockAdminScores } from '../data/mockData';

export default function AdminScoresPage() {
  const navigate = useNavigate();
  const [rows, setRows] = useState(mockAdminScores);
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handleInteractivityChange = (id, value) => {
    const num = parseInt(value, 10);
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, interactivity: num } : row))
    );
    showToast(`Updated interactivity points (+${num}).`);
  };

  const roleBadgeClass = (role) => {
    if (role === 'Team Lead') return 'border-emerald text-emerald';
    if (role === 'Admin') return 'border-border text-text-primary';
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
              onClick={() =>
                showToast('Session 04 unlocked for attendance & task submissions.')
              }
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-on-primary text-[13px] font-medium hover:bg-primary-hover transition-colors"
            >
              <LockOpen className="w-4 h-4" />
              <span>Create / Unlock Session</span>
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
                3 Pending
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
                const total = row.attendance + row.tasks + row.interactivity;
                return (
                  <tr key={row.id} className="hover:bg-surface-high transition-colors">
                    <td className="py-4 px-6 text-[14px] text-text-primary">{row.name}</td>
                    <td className="py-4 px-6">
                      <span
                        className={`inline-block px-2 py-0.5 bg-background border text-[12px] ${roleBadgeClass(
                          row.role
                        )}`}
                      >
                        {row.role}
                      </span>
                    </td>
                    <td className="py-4 px-6 font-mono text-[14px] text-text-primary text-right">
                      {row.attendance}
                    </td>
                    <td className="py-4 px-6 font-mono text-[14px] text-text-primary text-right">
                      {row.tasks}
                    </td>
                    <td className="py-4 px-6 text-right">
                      <select
                        value={row.interactivity}
                        onChange={(e) => handleInteractivityChange(row.id, e.target.value)}
                        className="bg-background border border-border text-text-primary font-mono text-[14px] px-3 py-1.5 focus:outline-none focus:border-primary"
                      >
                        <option value={5}>+5</option>
                        <option value={10}>+10</option>
                        <option value={20}>+20</option>
                      </select>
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

        {toast && (
          <div className="fixed bottom-6 right-6 px-6 py-4 bg-surface border border-primary text-text-primary text-[14px] z-50">
            {toast}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
