import { useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Upload, Download, Maximize2, Minimize2, FileArchive } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import { mockInteractiveHtml, mockMaterials, mockSessions } from '../data/mockData';

export default function SessionDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('materials');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const sandboxRef = useRef(null);

  const session =
    mockSessions.find((s) => s.id === id) ||
    mockSessions.find((s) => s.id === '2') ||
    mockSessions[0];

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

  const handleTaskFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setSubmitted(true);
    }
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col w-full">
        {/* Session Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-border">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-4">
              <span className="font-mono text-[13px] font-medium text-emerald uppercase tracking-wider">
                {session.code}
              </span>
              <span className="text-[12px] text-text-muted">
                Backend Committee · {session.root} Track
              </span>
            </div>
            <h1 className="text-[28px] font-semibold text-text-primary tracking-tight">
              {session.title}
            </h1>
          </div>

          <button
            type="button"
            onClick={() => navigate('/upload')}
            className="inline-flex items-center gap-2 bg-primary text-on-primary px-6 py-2.5 text-[13px] font-medium hover:bg-primary-hover transition-colors self-start md:self-auto"
          >
            <Upload className="w-4 h-4" />
            <span>Upload Content</span>
          </button>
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
                Approved Session Resources ({mockMaterials.length})
              </span>
              <span className="font-mono text-[13px] text-text-muted">UPDATED OCT 24</span>
            </div>

            {mockMaterials.map((item) => (
              <div
                key={item.id}
                className="bg-surface border border-border p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-primary/60 transition-colors"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="px-2.5 py-1 border border-border bg-background font-mono text-[13px] text-text-primary shrink-0">
                    {item.type}
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[16px] font-semibold text-text-primary truncate">
                      {item.filename}
                    </span>
                    <span className="text-[12px] text-text-muted">
                      {item.size} · {item.approvedBy}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {}}
                  className="inline-flex items-center gap-2 border border-border bg-transparent text-text-primary px-4 py-2 text-[13px] font-medium hover:border-primary transition-colors shrink-0 self-start sm:self-auto"
                >
                  <Download className="w-4 h-4" />
                  <span>Download</span>
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Interactive Explain (Sandboxed HTML Iframe) */}
        {activeTab === 'interactive' && (
          <div className="flex flex-col gap-6 pt-6">
            <div
              ref={sandboxRef}
              className="bg-surface border border-border flex flex-col"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-background">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-[13px] font-medium text-emerald">SANDBOX</span>
                  <span className="text-[13px] font-medium text-text-primary">
                    Express.js Request Lifecycle &amp; REST Routing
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

              <iframe
                title="Interactive Session Explainer"
                sandbox="allow-scripts allow-same-origin"
                srcDoc={mockInteractiveHtml}
                className="w-full h-[460px] bg-background border-0"
              />
            </div>
          </div>
        )}

        {/* Tab 3: Session Task (.zip Upload Box) */}
        {activeTab === 'task' && (
          <div className="flex flex-col gap-6 pt-6">
            <div className="bg-surface border border-border p-6 flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h2 className="text-[20px] font-semibold text-text-primary">
                  Task 02: Build a RESTful Task Manager API
                </h2>
                <span
                  className={`inline-flex items-center px-2.5 py-1 border bg-background text-[12px] font-medium self-start sm:self-auto ${
                    submitted
                      ? 'border-emerald text-emerald'
                      : 'border-amber text-amber'
                  }`}
                >
                  {submitted ? 'Submitted' : 'Pending'}
                </span>
              </div>

              <p className="text-[14px] text-text-muted leading-relaxed">
                Create an Express.js application exposing CRUD endpoints for{' '}
                <code className="font-mono text-text-primary">/api/tasks</code>. Include request
                validation middleware, proper HTTP status codes (200, 201, 400, 404), and a
                centralized error-handling middleware.
              </p>

              <div className="flex flex-wrap items-center gap-6 pt-3 border-t border-border text-[12px] text-text-muted">
                <span>
                  Format: <strong className="text-text-primary font-medium">.zip archive</strong>
                </span>
                <span>
                  Max Size: <strong className="text-text-primary font-medium">15 MB</strong>
                </span>
                <span>
                  Due: <strong className="text-text-primary font-medium">Nov 02, 23:59</strong>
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
                onChange={handleTaskFileChange}
                className="hidden"
              />
              <FileArchive className="w-8 h-8 text-text-muted" />
              <div className="flex flex-col gap-1">
                <span className="text-[16px] font-semibold text-text-primary">
                  {selectedFile ? selectedFile.name : 'Drag & drop your .zip file here'}
                </span>
                <span className="text-[12px] text-text-muted">
                  {selectedFile
                    ? `${(selectedFile.size / 1024).toFixed(1)} KB · Ready for review`
                    : 'or click to browse from your computer'}
                </span>
              </div>
            </label>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
