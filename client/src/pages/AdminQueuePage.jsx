import { useState } from 'react';
import { Download, Upload } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import { mockPendingApprovals } from '../data/mockData';

export default function AdminQueuePage() {
  const [approvals, setApprovals] = useState(mockPendingApprovals);
  const [xlsxFileName, setXlsxFileName] = useState('Select .xlsx file');
  const [sheetsUrl, setSheetsUrl] = useState('');
  const [importSuccess, setImportSuccess] = useState(false);
  const [nodeName, setNodeName] = useState('');
  const [nodeRoot, setNodeRoot] = useState('Logic');
  const [nodeAdded, setNodeAdded] = useState(false);

  const pendingCount = approvals.filter((item) => item.status === 'pending').length;

  const handleDecision = (id, decision) => {
    setApprovals((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: decision } : item))
    );
  };

  const handleAttendanceImport = (e) => {
    e.preventDefault();
    setImportSuccess(true);
    setTimeout(() => setImportSuccess(false), 3000);
  };

  const handleAddNode = (e) => {
    e.preventDefault();
    if (!nodeName.trim()) return;
    setNodeAdded(true);
    setNodeName('');
    setTimeout(() => setNodeAdded(false), 3000);
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col w-full gap-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-border">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[13px] text-text-muted uppercase tracking-widest">
              ADMIN // QUEUE &amp; IMPORTS
            </span>
            <h1 className="text-[28px] font-semibold text-text-primary tracking-tight">
              Approval Queue &amp; Attendance
            </h1>
          </div>

          <div className="px-4 py-1.5 bg-surface border border-border font-mono text-[14px] font-semibold text-amber">
            PENDING: {pendingCount}
          </div>
        </div>

        {/* Pending Approvals */}
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[16px] font-semibold text-text-primary">Pending Approvals</h2>
            <span className="text-[12px] text-text-muted">Team Lead session deliverables</span>
          </div>

          <div className="flex flex-col gap-4">
            {approvals.map((item) => {
              const isPending = item.status === 'pending';
              const isApproved = item.status === 'approved';
              return (
                <div
                  key={item.id}
                  className="bg-surface border border-border p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:border-text-muted transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 min-w-0">
                    <span className="font-mono text-[13px] text-text-muted shrink-0">
                      {item.sessionCode}
                    </span>
                    <div className="flex flex-col gap-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[16px] font-semibold text-text-primary truncate">
                          {item.filename}
                        </span>
                        <span className="px-2 py-0.5 border border-border font-mono text-[13px] text-text-muted">
                          {item.fileType}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-[12px] text-text-muted">
                        <span>
                          Uploader:{' '}
                          <strong className="text-text-primary font-medium">{item.uploader}</strong>
                        </span>
                        <span>•</span>
                        <button
                          type="button"
                          onClick={() => {}}
                          className="inline-flex items-center gap-1 text-text-primary hover:underline"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Preview / Download</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                    <span
                      className={`px-2.5 py-1 border bg-background text-[13px] font-medium ${
                        isPending
                          ? 'border-amber text-amber'
                          : isApproved
                            ? 'border-emerald text-emerald'
                            : 'border-border text-text-muted'
                      }`}
                    >
                      {isPending ? 'Pending' : isApproved ? 'Approved' : 'Rejected'}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={!isPending}
                        onClick={() => handleDecision(item.id, 'approved')}
                        className="px-4 py-2 border border-emerald text-emerald text-[13px] font-medium hover:bg-emerald hover:text-on-primary transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        disabled={!isPending}
                        onClick={() => handleDecision(item.id, 'rejected')}
                        className="px-4 py-2 border border-border text-text-muted text-[13px] font-medium hover:border-primary hover:text-text-primary transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Attendance Import & Add Roadmap Node */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-surface border border-border p-6 flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <h2 className="text-[16px] font-semibold text-text-primary">Attendance Import</h2>
              <p className="text-[12px] text-text-muted">
                Upload an .xlsx sheet or paste a Google Sheets URL to sync session attendance.
              </p>
            </div>

            <form onSubmit={handleAttendanceImport} className="flex flex-col gap-4">
              <label className="flex flex-col items-center justify-center gap-2 p-6 bg-background border border-border cursor-pointer hover:border-text-muted transition-colors">
                <Upload className="w-6 h-6 text-text-muted" />
                <span className="text-[13px] font-medium text-text-primary">{xlsxFileName}</span>
                <input
                  type="file"
                  accept=".xlsx,.xls,.csv"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) setXlsxFileName(f.name);
                  }}
                  className="hidden"
                />
              </label>

              <div className="flex items-center gap-2">
                <div className="h-px flex-1 bg-border" />
                <span className="font-mono text-[13px] text-text-muted">OR</span>
                <div className="h-px flex-1 bg-border" />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="sheets-url" className="text-[13px] font-medium text-text-muted">
                  Google Sheets Link
                </label>
                <input
                  id="sheets-url"
                  type="url"
                  value={sheetsUrl}
                  onChange={(e) => setSheetsUrl(e.target.value)}
                  placeholder="https://docs.google.com/spreadsheets/d/..."
                  className="w-full bg-background border border-border px-4 py-2 text-[14px] text-text-primary placeholder:text-locked focus:outline-none focus:border-primary"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                {importSuccess ? (
                  <span className="text-[12px] text-emerald">
                    Attendance synced successfully.
                  </span>
                ) : (
                  <span />
                )}
                <button
                  type="submit"
                  className="px-6 py-2 bg-primary text-on-primary text-[13px] font-medium hover:bg-primary-hover transition-colors"
                >
                  Import Attendance
                </button>
              </div>
            </form>
          </div>

          <div className="bg-surface border border-border p-6 flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <h2 className="text-[16px] font-semibold text-text-primary">Add Roadmap Node</h2>
              <p className="text-[12px] text-text-muted">
                Append a new curriculum topic directly to a backend track root.
              </p>
            </div>

            <form onSubmit={handleAddNode} className="flex flex-col gap-4 flex-1 justify-between">
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <label htmlFor="node-name" className="text-[13px] font-medium text-text-muted">
                    Node Name
                  </label>
                  <input
                    id="node-name"
                    type="text"
                    required
                    value={nodeName}
                    onChange={(e) => setNodeName(e.target.value)}
                    placeholder="e.g. Redis Caching Patterns"
                    className="w-full bg-background border border-border px-4 py-2 text-[14px] text-text-primary placeholder:text-locked focus:outline-none focus:border-primary"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="node-root" className="text-[13px] font-medium text-text-muted">
                    Track Root
                  </label>
                  <select
                    id="node-root"
                    value={nodeRoot}
                    onChange={(e) => setNodeRoot(e.target.value)}
                    className="w-full bg-background border border-border px-4 py-2 text-[14px] text-text-primary focus:outline-none focus:border-primary"
                  >
                    <option value="Logic">Logic</option>
                    <option value="External Services & Systems">External Services &amp; Systems</option>
                    <option value="Data">Data</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                {nodeAdded ? (
                  <span className="text-[12px] text-emerald">Node added to roadmap.</span>
                ) : (
                  <span />
                )}
                <button
                  type="submit"
                  className="px-6 py-2 bg-primary text-on-primary text-[13px] font-medium hover:bg-primary-hover transition-colors"
                >
                  Add Node
                </button>
              </div>
            </form>
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
