import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Code2,
  FileText,
  Upload,
} from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import { mockSessions } from '../data/mockData';

const AVAILABLE_NODES = [
  'Node & Express',
  'REST APIs',
  'SQL',
  'Authentication',
  'PostgreSQL',
  'Docker',
  'Redis',
];

export default function UploadContentPage() {
  const { authFetch, user, isAdmin } = useAuth();
  const [sessions, setSessions] = useState([]);
  const [targetSession, setTargetSession] = useState('');
  const [contentType, setContentType] = useState('material');
  const [selectedNodes, setSelectedNodes] = useState(['Node & Express', 'REST APIs']);
  const [file, setFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [uploadResult, setUploadResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    authFetch('/api/sessions')
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        const list = data.sessions || [];
        setSessions(list);
        if (list.length > 0) setTargetSession(list[0]._id);
      })
      .catch(() => {
        const fallback = mockSessions.map((s) => ({
          _id: s.id,
          sessionNumber: s.number,
          title: s.title,
        }));
        setSessions(fallback);
        if (fallback.length > 0) setTargetSession(fallback[0]._id);
      });
  }, [authFetch]);

  const toggleNode = (node) => {
    setSelectedNodes((prev) =>
      prev.includes(node) ? prev.filter((item) => item !== node) : [...prev, node]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setUploadResult(null);

    if (!file) {
      setErrorMsg('Please select a file to upload.');
      return;
    }
    if (!targetSession) {
      setErrorMsg('Please select a target session.');
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('sessionId', targetSession);
      formData.append('contentType', contentType);
      formData.append('nodes', JSON.stringify(selectedNodes));

      const res = await authFetch('/api/materials', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Upload failed');

      setUploadResult(data.data);
      setFile(null);
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="w-full max-w-[720px] mx-auto flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 font-mono text-[13px] text-text-muted uppercase">
            <span>CURRICULUM_UPLOAD</span>
            <span className="text-locked">/</span>
            <span>{user?.role?.toUpperCase() || 'TEAM_LEAD'}</span>
          </div>
          <h1 className="text-[28px] font-semibold text-text-primary tracking-tight">
            Upload Session Material
          </h1>
          <p className="text-[14px] text-text-muted">
            Publish technical documentation, slide decks, or interactive HTML explainers to the
            Backend Committee portal.
          </p>
        </div>

        <div className="bg-surface border border-border p-6 md:p-10 flex flex-col gap-6">
          {!isAdmin && (
            <div className="bg-background border border-amber px-4 py-3.5 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber shrink-0 mt-0.5" />
              <p className="text-[14px] text-amber">
                Team Lead uploads require Admin approval via Gmail before appearing to members.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            {/* Target Session */}
            <div className="flex flex-col gap-2">
              <label htmlFor="targetSession" className="text-[13px] font-medium text-text-primary">
                Target Session
              </label>
              <div className="relative">
                <select
                  id="targetSession"
                  value={targetSession}
                  onChange={(e) => setTargetSession(e.target.value)}
                  className="w-full appearance-none bg-background border border-border text-text-primary text-[14px] px-4 py-3 pr-10 focus:outline-none focus:border-primary transition-colors cursor-pointer"
                >
                  {sessions.map((s) => (
                    <option key={s._id} value={s._id}>
                      Session {String(s.sessionNumber).padStart(2, '0')} — {s.title}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-5 h-5 text-text-muted absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Content Type */}
            <div className="flex flex-col gap-2">
              <span className="text-[13px] font-medium text-text-primary">Content Type</span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setContentType('material');
                    setFile(null);
                  }}
                  className={`text-left p-4 border flex flex-col gap-1 transition-colors ${
                    contentType === 'material'
                      ? 'bg-surface-high border-primary'
                      : 'bg-background border-border hover:border-text-muted'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="text-[13px] font-medium text-text-primary">
                      Session Material
                    </span>
                    <FileText
                      className={`w-4 h-4 ${
                        contentType === 'material' ? 'text-primary' : 'text-text-muted'
                      }`}
                    />
                  </div>
                  <span className="font-mono text-[13px] text-text-muted">
                    [DOC / PPT / PDF / ZIP]
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setContentType('interactive');
                    setFile(null);
                  }}
                  className={`text-left p-4 border flex flex-col gap-1 transition-colors ${
                    contentType === 'interactive'
                      ? 'bg-surface-high border-primary'
                      : 'bg-background border-border hover:border-text-muted'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="text-[13px] font-medium text-text-primary">
                      Interactive Explain
                    </span>
                    <Code2
                      className={`w-4 h-4 ${
                        contentType === 'interactive' ? 'text-primary' : 'text-text-muted'
                      }`}
                    />
                  </div>
                  <span className="font-mono text-[13px] text-text-muted">[HTML]</span>
                </button>
              </div>
            </div>

            {/* Roadmap Nodes */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-medium text-text-primary">Roadmap Nodes</span>
                <span className="font-mono text-[13px] text-text-muted">
                  {selectedNodes.length} selected
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {AVAILABLE_NODES.map((node) => {
                  const selected = selectedNodes.includes(node);
                  return (
                    <button
                      key={node}
                      type="button"
                      onClick={() => toggleNode(node)}
                      className={`px-4 py-1.5 border text-[13px] font-medium transition-colors ${
                        selected
                          ? 'bg-primary text-on-primary border-primary'
                          : 'bg-background text-text-muted border-border hover:border-text-muted'
                      }`}
                    >
                      {node}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* File Upload */}
            <div className="flex flex-col gap-2">
              <span className="text-[13px] font-medium text-text-primary">File Upload</span>
              <label
                htmlFor="upload-file-input"
                className="bg-background border border-dashed border-border hover:border-primary p-10 flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors text-center"
              >
                <input
                  id="upload-file-input"
                  type="file"
                  accept={
                    contentType === 'interactive'
                      ? '.html,.htm'
                      : '.doc,.docx,.ppt,.pptx,.pdf,.zip'
                  }
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                  className="hidden"
                />
                <Upload className="w-7 h-7 text-text-muted" />
                <span className="text-[13px] font-medium text-text-primary">
                  {file ? file.name : 'Click to browse or drag and drop'}
                </span>
                <span className="font-mono text-[13px] text-text-muted">
                  {file
                    ? `${(file.size / (1024 * 1024)).toFixed(2)} MB — Ready for submission`
                    : contentType === 'interactive'
                      ? 'Accepted: .HTML (Single-file interactive explain, Max 15MB)'
                      : 'Accepted: .DOC, .PPT, .PDF, .ZIP (Max 50MB)'}
                </span>
              </label>
            </div>

            {errorMsg && (
              <div className="bg-background border border-amber px-4 py-3 text-[13px] text-amber">
                {errorMsg}
              </div>
            )}

            {/* Submit */}
            <div className="pt-2 flex flex-col gap-4">
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-primary text-on-primary hover:bg-primary-hover text-[13px] font-medium py-3 px-6 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <span>
                  {submitting
                    ? 'Uploading...'
                    : isAdmin
                      ? 'Publish Material'
                      : 'Submit for Approval'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {uploadResult && (
                <div className="bg-background border border-emerald px-4 py-3.5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald shrink-0" />
                    <span className="text-[14px] text-emerald">
                      {uploadResult.status === 'approved'
                        ? 'Material approved & published immediately.'
                        : 'Upload queued. Admin notification dispatched via Gmail.'}
                    </span>
                  </div>
                  <span className="font-mono text-[13px] text-emerald uppercase">
                    {uploadResult.status}
                  </span>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}
