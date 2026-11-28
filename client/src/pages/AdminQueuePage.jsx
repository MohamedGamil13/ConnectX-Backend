import { useCallback, useEffect, useState } from 'react';
import { Download, Upload } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import { mockPendingApprovals } from '../data/mockData';
import { buildFileUrl } from '../utils/api';

export default function AdminQueuePage() {
  const { authFetch } = useAuth();
  const [approvals, setApprovals] = useState([]);
  const [xlsxFile, setXlsxFile] = useState(null);
  const [xlsxFileName, setXlsxFileName] = useState('Select .xlsx / .csv file');
  const [sheetsUrl, setSheetsUrl] = useState('');
  const [importStatus, setImportStatus] = useState('');
  const [importing, setImporting] = useState(false);

  const [nodeName, setNodeName] = useState('');
  const [nodeRoot, setNodeRoot] = useState('Logic');
  const [nodeSessionNumber, setNodeSessionNumber] = useState(1);
  const [nodeStatus, setNodeStatus] = useState('');
  const [addingNode, setAddingNode] = useState(false);

  const fetchPending = useCallback(async () => {
    try {
      const res = await authFetch('/api/materials/pending');
      if (!res.ok) throw new Error('Failed to fetch pending');
      const data = await res.json();
      setApprovals(data.data || []);
    } catch {
      setApprovals(
        mockPendingApprovals.map((item) => ({
          _id: item.id,
          sessionCode: item.sessionCode,
          originalName: item.filename,
          fileType: item.fileType,
          uploaderName: item.uploader,
          status: item.status,
          isMock: true,
        }))
      );
    }
  }, [authFetch]);

  useEffect(() => {
    fetchPending();
  }, [fetchPending]);

  const pendingCount = approvals.filter((item) => item.status === 'pending').length;

  const handleDecision = async (item, decision) => {
    if (item.isMock) {
      setApprovals((prev) =>
        prev.map((x) => (x._id === item._id ? { ...x, status: decision } : x))
      );
      return;
    }

    const endpoint =
      decision === 'approved'
        ? `/api/materials/${item._id}/approve`
        : `/api/materials/${item._id}/reject`;

    try {
      const res = await authFetch(endpoint, { method: 'PATCH' });
      if (!res.ok) throw new Error('Action failed');
      setApprovals((prev) =>
        prev.map((x) => (x._id === item._id ? { ...x, status: decision } : x))
      );
    } catch {
      // ignore
    }
  };

  const handleAttendanceImport = async (e) => {
    e.preventDefault();
    if (!xlsxFile && !sheetsUrl.trim()) {
      setImportStatus('Error: Select an .xlsx/.csv file or enter a Google Sheets CSV URL.');
      return;
    }

    setImporting(true);
    setImportStatus('');
    try {
      let res;
      if (xlsxFile) {
        const formData = new FormData();
        formData.append('file', xlsxFile);
        res = await authFetch('/api/attendance/import', {
          method: 'POST',
          body: formData,
        });
      } else {
        res = await authFetch('/api/attendance/import', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sheetsUrl: sheetsUrl.trim() }),
        });
      }
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Import failed');
      const { imported = 0, skipped = 0 } = data.data || {};
      setImportStatus(`Attendance synced: ${imported} imported, ${skipped} skipped.`);
      setXlsxFile(null);
      setXlsxFileName('Select .xlsx / .csv file');
      setSheetsUrl('');
    } catch (err) {
      setImportStatus(`Error: ${err.message}`);
    } finally {
      setImporting(false);
    }
  };

  const handleAddNode = async (e) => {
    e.preventDefault();
    if (!nodeName.trim()) return;
    setAddingNode(true);
    setNodeStatus('');
    try {
      const res = await authFetch('/api/roadmap/nodes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: nodeName.trim(),
          rootCategory: nodeRoot,
          sessionNumber: Number(nodeSessionNumber) || 1,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to add node');
      setNodeStatus('Node added to roadmap.');
      setNodeName('');
      setTimeout(() => setNodeStatus(''), 3000);
    } catch (err) {
      setNodeStatus(`Error: ${err.message}`);
    } finally {
      setAddingNode(false);
    }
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

          {approvals.length === 0 ? (
            <div className="bg-surface border border-border p-8 text-center text-[14px] text-text-muted">
              No pending material approvals in the queue.
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {approvals.map((item) => {
                const isPending = item.status === 'pending';
                const isApproved = item.status === 'approved';
                const sessionCode =
                  item.sessionCode ||
                  `S_${String(item.sessionId?.sessionNumber || 1).padStart(2, '0')}`;
                const fileExt =
                  item.fileType ||
                  item.originalName?.split('.').pop()?.toUpperCase() ||
                  'FILE';
                const uploader = item.uploadedBy?.name || item.uploaderName || 'Team Lead';
                const previewHref = buildFileUrl(
                  item.fileUrl,
                  item.filename,
                  item.contentType === 'interactive' ? 'html' : 'materials'
                );

                return (
                  <div
                    key={item._id}
                    className="bg-surface border border-border p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:border-text-muted transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4 min-w-0">
                      <span className="font-mono text-[13px] text-text-muted shrink-0">
                        {sessionCode}
                      </span>
                      <div className="flex flex-col gap-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[16px] font-semibold text-text-primary truncate">
                            {item.originalName}
                          </span>
                          <span className="px-2 py-0.5 border border-border font-mono text-[13px] text-text-muted">
                            {fileExt}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 text-[12px] text-text-muted">
                          <span>
                            Uploader:{' '}
                            <strong className="text-text-primary font-medium">{uploader}</strong>
                          </span>
                          <span>•</span>
                          {item.isMock ? (
                            <span className="inline-flex items-center gap-1 text-text-primary">
                              <Download className="w-3.5 h-3.5" />
                              <span>Preview / Download</span>
                            </span>
                          ) : (
                            <a
                              href={previewHref}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-text-primary hover:underline"
                            >
                              <Download className="w-3.5 h-3.5" />
                              <span>Preview / Download</span>
                            </a>
                          )}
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
                          onClick={() => handleDecision(item, 'approved')}
                          className="px-4 py-2 border border-emerald text-emerald text-[13px] font-medium hover:bg-emerald hover:text-on-primary transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          Approve
                        </button>
                        <button
                          type="button"
                          disabled={!isPending}
                          onClick={() => handleDecision(item, 'rejected')}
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
          )}
        </section>

        {/* Attendance Import & Add Roadmap Node */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-surface border border-border p-6 flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <h2 className="text-[16px] font-semibold text-text-primary">Attendance Import</h2>
              <p className="text-[12px] text-text-muted">
                Upload an .xlsx/.csv sheet or paste a public Google Sheets CSV export URL.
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
                    if (f) {
                      setXlsxFile(f);
                      setXlsxFileName(f.name);
                    }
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
                  Google Sheets CSV Export URL
                </label>
                <input
                  id="sheets-url"
                  type="url"
                  value={sheetsUrl}
                  onChange={(e) => setSheetsUrl(e.target.value)}
                  placeholder="https://docs.google.com/spreadsheets/d/.../export?format=csv"
                  className="w-full bg-background border border-border px-4 py-2 text-[14px] text-text-primary placeholder:text-locked focus:outline-none focus:border-primary"
                />
              </div>

              <div className="flex items-center justify-between pt-1 gap-4">
                {importStatus ? (
                  <span
                    className={`text-[12px] ${
                      importStatus.startsWith('Error') ? 'text-amber' : 'text-emerald'
                    }`}
                  >
                    {importStatus}
                  </span>
                ) : (
                  <span />
                )}
                <button
                  type="submit"
                  disabled={importing}
                  className="px-6 py-2 bg-primary text-on-primary text-[13px] font-medium hover:bg-primary-hover transition-colors disabled:opacity-50 shrink-0"
                >
                  {importing ? 'Importing...' : 'Import Attendance'}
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                      <option value="External Services & Systems">
                        External Services &amp; Systems
                      </option>
                      <option value="Data">Data</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="node-session"
                      className="text-[13px] font-medium text-text-muted"
                    >
                      Mapped Session #
                    </label>
                    <input
                      id="node-session"
                      type="number"
                      min="1"
                      value={nodeSessionNumber}
                      onChange={(e) => setNodeSessionNumber(e.target.value)}
                      className="w-full bg-background border border-border px-4 py-2 text-[14px] font-mono text-text-primary focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                {nodeStatus ? (
                  <span
                    className={`text-[12px] ${
                      nodeStatus.startsWith('Error') ? 'text-amber' : 'text-emerald'
                    }`}
                  >
                    {nodeStatus}
                  </span>
                ) : (
                  <span />
                )}
                <button
                  type="submit"
                  disabled={addingNode}
                  className="px-6 py-2 bg-primary text-on-primary text-[13px] font-medium hover:bg-primary-hover transition-colors disabled:opacity-50"
                >
                  {addingNode ? 'Adding...' : 'Add Node'}
                </button>
              </div>
            </form>
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
