import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Upload, Download, Maximize2, Minimize2, FileArchive, Lock, CheckCircle2 } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import { mockInteractiveHtml, mockMaterials, mockSessions } from '../data/mockData';
import { buildApiUrl, buildFileUrl } from '../utils/api';

export default function SessionDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { authFetch, isAdmin, isAdminOrLead, token } = useAuth();

  const [session, setSession] = useState(null);
  const [lockedError, setLockedError] = useState('');
  const [materials, setMaterials] = useState([]);
  const [interactiveHtml, setInteractiveHtml] = useState(null);
  const [mySubmission, setMySubmission] = useState(null);
  const [allSubmissions, setAllSubmissions] = useState([]);
  const [gradeInputs, setGradeInputs] = useState({});

  const [activeTab, setActiveTab] = useState('materials');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadingTask, setUploadingTask] = useState(false);
  const [taskMessage, setTaskMessage] = useState('');
  const [gradingId, setGradingId] = useState(null);
  const sandboxRef = useRef(null);

  const loadSessionData = useCallback(async () => {
    try {
      const sRes = await authFetch(`/api/sessions/${id}`);
      if (sRes.status === 403) {
        const err = await sRes.json();
        setLockedError(err.message || 'This session is locked.');
        return;
      }
      if (!sRes.ok) throw new Error('Session fetch failed');
      const sData = await sRes.json();
      const loadedSession = sData.session;
      setSession(loadedSession);
      const realSessionId = loadedSession._id;

      const mRes = await authFetch(`/api/materials?sessionId=${realSessionId}`);
      if (mRes.ok) {
        const mData = await mRes.json();
        const all = mData.data || [];
        setMaterials(all.filter((m) => m.contentType !== 'interactive'));
        const htmls = all.filter((m) => m.contentType === 'interactive');
        setInteractiveHtml(htmls[htmls.length - 1] || null);
      }

      const subRes = await authFetch(`/api/tasks/${realSessionId}/my-submission`);
      if (subRes.ok) {
        const subData = await subRes.json();
        setMySubmission(subData.data);
      }

      if (isAdmin) {
        const allSubRes = await authFetch(`/api/tasks/${realSessionId}/submissions`);
        if (allSubRes.ok) {
          const allSubData = await allSubRes.json();
          const list = allSubData.data || [];
          setAllSubmissions(list);
          const initialGrades = {};
          list.forEach((item) => {
            initialGrades[item._id] = item.grade ?? '';
          });
          setGradeInputs(initialGrades);
        }
      }
    } catch {
      const fallback =
        mockSessions.find((s) => s.id === id) ||
        mockSessions.find((s) => s.id === '2') ||
        mockSessions[0];
      setSession({
        _id: fallback.id,
        sessionNumber: fallback.number,
        code: fallback.code,
        title: fallback.title,
        rootCategory: fallback.root,
        taskTitle: 'Task 02: Build a RESTful Task Manager API',
        taskPrompt:
          'Create an Express.js application exposing CRUD endpoints for /api/tasks. Include request validation middleware, proper HTTP status codes (200, 201, 400, 404), and a centralized error-handling middleware.',
        taskDueDate: 'Nov 02, 23:59',
      });
      setMaterials(
        mockMaterials.map((m) => ({
          _id: m.id,
          originalName: m.filename,
          fileType: m.type,
          sizeLabel: m.size,
          approvedByName: m.approvedBy,
          isMock: true,
        }))
      );
    }
  }, [id, authFetch, isAdmin]);

  useEffect(() => {
    loadSessionData();
  }, [loadSessionData]);

  const handleFullscreen = () => {
    if (!sandboxRef.current) return;
    if (!document.fullscreenElement) {
      sandboxRef.current
        .requestFullscreen()
        .then(() => setIsFullscreen(true))
        .catch(() => {});
    } else {
      document
        .exitFullscreen()
        .then(() => setIsFullscreen(false))
        .catch(() => {});
    }
  };

  const handleTaskFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.name.toLowerCase().endsWith('.zip')) {
      setTaskMessage('Error: Only .zip archives are accepted.');
      return;
    }

    setSelectedFile(file);
    setUploadingTask(true);
    setTaskMessage('');

    try {
      const targetId = session?._id || id;
      const formData = new FormData();
      formData.append('file', file);
      const res = await authFetch(`/api/tasks/${targetId}/submit`, {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Upload failed');
      setMySubmission(data.data);
      setTaskMessage('Task archive submitted successfully.');
    } catch (err) {
      setTaskMessage(`Error: ${err.message}`);
    } finally {
      setUploadingTask(false);
    }
  };

  const handleGradeSubmit = async (submissionId) => {
    const rawGrade = gradeInputs[submissionId];
    if (rawGrade === '' || rawGrade === undefined || Number.isNaN(Number(rawGrade))) return;
    setGradingId(submissionId);
    try {
      const res = await authFetch(`/api/submissions/${submissionId}/grade`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ grade: Number(rawGrade) }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Grading failed');
      setAllSubmissions((prev) =>
        prev.map((s) => (s._id === submissionId ? { ...s, grade: data.data.grade } : s))
      );
    } catch {
      // handled silently
    } finally {
      setGradingId(null);
    }
  };

  const formatFileSize = (bytes, fallbackLabel) => {
    if (fallbackLabel) return fallbackLabel;
    if (!bytes) return '—';
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const getExtBadge = (filename, fallbackType) => {
    if (fallbackType) return fallbackType;
    const ext = filename?.split('.').pop()?.toUpperCase();
    return ext || 'FILE';
  };

  if (lockedError) {
    return (
      <DashboardLayout>
        <div className="bg-surface border border-border p-10 flex flex-col items-center justify-center gap-4 text-center">
          <Lock className="w-8 h-8 text-locked" />
          <h1 className="text-[20px] font-semibold text-text-primary">Session Locked</h1>
          <p className="text-[14px] text-text-muted max-w-md">{lockedError}</p>
          <button
            type="button"
            onClick={() => navigate('/sessions')}
            className="mt-2 px-5 py-2 bg-primary text-on-primary text-[13px] font-medium hover:bg-primary-hover transition-colors"
          >
            Back to Sessions Hub
          </button>
        </div>
      </DashboardLayout>
    );
  }

  if (!session) {
    return (
      <DashboardLayout>
        <div className="py-12 text-center font-mono text-[13px] text-text-muted">
          Loading session...
        </div>
      </DashboardLayout>
    );
  }

  const sessionCode =
    session.code || `S_${String(session.sessionNumber || 1).padStart(2, '0')}`;
  const submitted = Boolean(mySubmission);

  return (
    <DashboardLayout>
      <div className="flex flex-col w-full">
        {/* Session Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-border">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-4">
              <span className="font-mono text-[13px] font-medium text-emerald uppercase tracking-wider">
                {sessionCode}
              </span>
              <span className="text-[12px] text-text-muted">
                Backend Committee · {session.rootCategory || session.root} Track
              </span>
            </div>
            <h1 className="text-[28px] font-semibold text-text-primary tracking-tight">
              {session.title}
            </h1>
          </div>

          {isAdminOrLead && (
            <button
              type="button"
              onClick={() => navigate('/upload')}
              className="inline-flex items-center gap-2 bg-primary text-on-primary px-6 py-2.5 text-[13px] font-medium hover:bg-primary-hover transition-colors self-start md:self-auto"
            >
              <Upload className="w-4 h-4" />
              <span>Upload Content</span>
            </button>
          )}
        </div>

        {/* 3-Tab Navigation */}
        <div className="flex items-center gap-10 border-b border-border mt-6" role="tablist">
          {[
            { id: 'materials', label: 'Materials' },
            { id: 'interactive', label: 'Interactive Explain' },
            { id: 'task', label: 'Session Task' },
          ].map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.id)}
                className={`pb-4 text-[13px] font-medium border-b-2 transition-colors ${
                  selected
                    ? 'text-text-primary border-primary'
                    : 'text-text-muted border-transparent hover:text-text-primary'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab 1: Materials */}
        {activeTab === 'materials' && (
          <div className="flex flex-col gap-4 pt-6">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[13px] font-medium text-text-muted">
                Approved Session Resources ({materials.length})
              </span>
              <span className="font-mono text-[13px] text-text-muted">VERIFIED ASSETS</span>
            </div>

            {materials.length === 0 ? (
              <div className="bg-surface border border-border p-8 text-center text-[14px] text-text-muted">
                No approved materials have been uploaded for this session yet.
              </div>
            ) : (
              materials.map((item) => (
                <div
                  key={item._id}
                  className="bg-surface border border-border p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-primary/60 transition-colors"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="px-2.5 py-1 border border-border bg-background font-mono text-[13px] text-text-primary shrink-0">
                      {getExtBadge(item.originalName, item.fileType)}
                    </span>
                    <div className="flex flex-col min-w-0">
                      <span className="text-[16px] font-semibold text-text-primary truncate">
                        {item.originalName}
                      </span>
                      <span className="text-[12px] text-text-muted">
                        {formatFileSize(item.size, item.sizeLabel)} · Uploaded by{' '}
                        {item.uploadedBy?.name || item.approvedByName || 'Admin'}
                      </span>
                    </div>
                  </div>

                  {item.isMock ? (
                    <button
                      type="button"
                      className="inline-flex items-center gap-2 border border-border bg-transparent text-text-primary px-4 py-2 text-[13px] font-medium hover:border-primary transition-colors shrink-0 self-start sm:self-auto"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download</span>
                    </button>
                  ) : (
                    <a
                      href={buildFileUrl(item.fileUrl, item.filename, 'materials')}
                      download={item.originalName}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 border border-border bg-transparent text-text-primary px-4 py-2 text-[13px] font-medium hover:border-primary transition-colors shrink-0 self-start sm:self-auto"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download</span>
                    </a>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 2: Interactive Explain (Sandboxed HTML Iframe) */}
        {activeTab === 'interactive' && (
          <div className="flex flex-col gap-6 pt-6">
            <div ref={sandboxRef} className="bg-surface border border-border flex flex-col">
              <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-background">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-[13px] font-medium text-emerald">SANDBOX</span>
                  <span className="text-[13px] font-medium text-text-primary">
                    {interactiveHtml ? interactiveHtml.originalName : `${session.title} — Interactive Explain`}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleFullscreen}
                  className="inline-flex items-center gap-1.5 border border-border bg-transparent text-text-primary px-4 py-1.5 text-[13px] font-medium hover:border-primary transition-colors"
                >
                  {isFullscreen ? (
                    <Minimize2 className="w-4 h-4" />
                  ) : (
                    <Maximize2 className="w-4 h-4" />
                  )}
                  <span>{isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}</span>
                </button>
              </div>

              {interactiveHtml ? (
                <iframe
                  title="Interactive Session Explainer"
                  sandbox="allow-scripts allow-same-origin"
                  src={`${buildApiUrl(`/api/materials/proxy/${interactiveHtml._id}`)}${token ? `?token=${encodeURIComponent(token)}` : ''}`}
                  className="w-full h-[500px] bg-background border-0"
                />
              ) : (
                <iframe
                  title="Interactive Session Explainer"
                  sandbox="allow-scripts allow-same-origin"
                  srcDoc={mockInteractiveHtml}
                  className="w-full h-[460px] bg-background border-0"
                />
              )}
            </div>
          </div>
        )}

        {/* Tab 3: Session Task (.zip Upload Box + Admin Grading) */}
        {activeTab === 'task' && (
          <div className="flex flex-col gap-6 pt-6">
            <div className="bg-surface border border-border p-6 flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h2 className="text-[20px] font-semibold text-text-primary">
                  {session.taskTitle || `Task ${String(session.sessionNumber || 1).padStart(2, '0')}: Session Deliverable`}
                </h2>
                <span
                  className={`inline-flex items-center px-2.5 py-1 border bg-background text-[12px] font-medium self-start sm:self-auto ${
                    submitted
                      ? 'border-emerald text-emerald'
                      : 'border-amber text-amber'
                  }`}
                >
                  {mySubmission?.grade !== null && mySubmission?.grade !== undefined
                    ? `Graded: ${mySubmission.grade} pts`
                    : submitted
                      ? 'Submitted'
                      : 'Pending'}
                </span>
              </div>

              <p className="text-[14px] text-text-muted leading-relaxed">
                {session.taskPrompt ||
                  'Complete the practical backend assignment for this session and upload your solution as a single .zip archive.'}
              </p>

              <div className="flex flex-wrap items-center gap-6 pt-3 border-t border-border text-[12px] text-text-muted">
                <span>
                  Format: <strong className="text-text-primary font-medium">.zip archive</strong>
                </span>
                <span>
                  Max Size: <strong className="text-text-primary font-medium">15 MB</strong>
                </span>
                <span>
                  Due:{' '}
                  <strong className="text-text-primary font-medium">
                    {session.taskDueDate
                      ? new Date(session.taskDueDate).toLocaleDateString()
                      : 'End of Week'}
                  </strong>
                </span>
              </div>
            </div>

            <label
              htmlFor="task-file-input"
              className="bg-background border border-dashed border-border p-10 flex flex-col items-center justify-center gap-4 text-center cursor-pointer hover:border-primary transition-colors"
            >
              <input
                id="task-file-input"
                type="file"
                accept=".zip"
                disabled={uploadingTask}
                onChange={handleTaskFileChange}
                className="hidden"
              />
              <FileArchive className="w-8 h-8 text-text-muted" />
              <div className="flex flex-col gap-1">
                <span className="text-[16px] font-semibold text-text-primary">
                  {uploadingTask
                    ? 'Uploading .zip archive...'
                    : mySubmission
                      ? mySubmission.originalName
                      : selectedFile
                        ? selectedFile.name
                        : 'Drag & drop your .zip file here'}
                </span>
                <span className="text-[12px] text-text-muted">
                  {mySubmission
                    ? `${formatFileSize(mySubmission.size)} · Submitted (click to replace)`
                    : 'or click to browse from your computer (.zip only)'}
                </span>
              </div>
            </label>

            {taskMessage && (
              <div
                className={`px-4 py-3 border bg-surface text-[13px] flex items-center gap-2 ${
                  taskMessage.startsWith('Error')
                    ? 'border-amber text-amber'
                    : 'border-emerald text-emerald'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{taskMessage}</span>
              </div>
            )}

            {/* Admin Grading Table */}
            {isAdmin && (
              <div className="bg-surface border border-border p-6 flex flex-col gap-4 mt-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-[16px] font-semibold text-text-primary">
                    Member Task Submissions ({allSubmissions.length})
                  </h3>
                  <span className="font-mono text-[12px] text-text-muted">ADMIN GRADING</span>
                </div>

                {allSubmissions.length === 0 ? (
                  <p className="text-[13px] text-text-muted">No submissions yet for this session.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-border text-[12px] text-text-muted">
                          <th className="py-3 pr-4">Member</th>
                          <th className="py-3 px-4">Archive</th>
                          <th className="py-3 px-4 text-right">Grade</th>
                          <th className="py-3 pl-4 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border text-[13px]">
                        {allSubmissions.map((sub) => (
                          <tr key={sub._id}>
                            <td className="py-3 pr-4 text-text-primary">
                              {sub.submittedBy?.name || 'Member'}
                            </td>
                            <td className="py-3 px-4">
                              <a
                                href={buildFileUrl(sub.fileUrl, sub.filename, 'tasks')}
                                download={sub.originalName}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 text-primary hover:underline font-mono text-[12px]"
                              >
                                <Download className="w-3.5 h-3.5" />
                                {sub.originalName}
                              </a>
                            </td>
                            <td className="py-3 px-4 text-right">
                              <input
                                type="number"
                                min="0"
                                max="100"
                                value={gradeInputs[sub._id] ?? ''}
                                onChange={(e) =>
                                  setGradeInputs((prev) => ({
                                    ...prev,
                                    [sub._id]: e.target.value,
                                  }))
                                }
                                placeholder="0-100"
                                className="w-20 bg-background border border-border px-2.5 py-1 text-right font-mono text-text-primary focus:outline-none focus:border-primary"
                              />
                            </td>
                            <td className="py-3 pl-4 text-right">
                              <button
                                type="button"
                                disabled={gradingId === sub._id}
                                onClick={() => handleGradeSubmit(sub._id)}
                                className="px-3 py-1 bg-primary text-on-primary text-[12px] font-medium hover:bg-primary-hover transition-colors disabled:opacity-50"
                              >
                                {gradingId === sub._id ? 'Saving...' : 'Save Grade'}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
