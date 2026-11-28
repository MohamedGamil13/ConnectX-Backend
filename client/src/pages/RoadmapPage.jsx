import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';
import { mockRoadmapRoots } from '../data/mockData';

export default function RoadmapPage() {
  const navigate = useNavigate();

  const totalNodes = mockRoadmapRoots.reduce((acc, root) => acc + root.nodes.length, 0);
  const completedNodes = mockRoadmapRoots.reduce(
    (acc, root) => acc + root.nodes.filter((n) => n.status === 'completed').length,
    0
  );
  const progressPercent = totalNodes > 0 ? Math.round((completedNodes / totalNodes) * 100) : 0;

  return (
    <DashboardLayout>
      <div className="flex flex-col w-full">
        {/* Curriculum Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-10 border-b border-border">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[13px] font-medium text-emerald uppercase tracking-widest">
              Curriculum Tree // Track 01
            </span>
            <h1 className="text-[28px] font-semibold text-text-primary tracking-tight">
              Backend Engineering Roadmap
            </h1>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex flex-col items-end gap-2">
              <span className="font-mono text-[14px] font-semibold text-text-primary">
                {String(completedNodes).padStart(2, '0')} / {String(totalNodes).padStart(2, '0')} SESSIONS
              </span>
              <div className="w-40 h-1 bg-surface-high overflow-hidden">
                <div
                  className="h-full bg-emerald transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* 3-Column Backend Roots Tree */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {mockRoadmapRoots.map((root) => {
            const rootCompleted = root.nodes.filter((n) => n.status === 'completed').length;
            return (
              <section key={root.id} className="flex flex-col gap-6">
                <div className="flex items-center justify-between pb-2 border-b border-border">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[13px] text-text-muted">{root.index}</span>
                    <h2 className="text-[16px] font-semibold text-text-primary">{root.title}</h2>
                  </div>
                  <span className="font-mono text-[14px] font-semibold text-emerald">
                    {rootCompleted}/{root.nodes.length}
                  </span>
                </div>

                <div className="relative flex flex-col gap-4 pl-4">
                  <div className="absolute left-[3px] top-4 bottom-4 w-px bg-border" />

                  {root.nodes.map((node) => {
                    const isCompleted = node.status === 'completed';
                    return (
                      <div
                        key={node.id}
                        onClick={() => {
                          if (isCompleted) navigate(`/sessions/${node.sessionNumber}`);
                        }}
                        className={`relative bg-surface border p-6 transition-colors ${
                          isCompleted
                            ? 'border-emerald hover:bg-surface-high cursor-pointer'
                            : 'border-border opacity-70 cursor-not-allowed'
                        }`}
                      >
                        <span
                          className={`absolute -left-[17px] top-7 w-2 h-2 ${
                            isCompleted ? 'bg-emerald' : 'bg-locked'
                          }`}
                        />
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <span
                            className={`font-mono text-[13px] font-medium ${
                              isCompleted ? 'text-emerald' : 'text-locked'
                            }`}
                          >
                            {node.sessionCode}
                          </span>
                          <span
                            className={`px-2 py-0.5 border bg-background text-[12px] font-medium ${
                              isCompleted
                                ? 'border-emerald text-emerald'
                                : 'border-border text-locked'
                            }`}
                          >
                            {isCompleted ? 'Completed' : 'Locked'}
                          </span>
                        </div>

                        <h3
                          className={`text-[16px] font-semibold ${
                            isCompleted ? 'text-text-primary' : 'text-text-muted'
                          }`}
                        >
                          {node.title}
                        </h3>
                        <p
                          className={`text-[12px] mt-1 ${
                            isCompleted ? 'text-text-muted' : 'text-locked'
                          }`}
                        >
                          {node.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}
