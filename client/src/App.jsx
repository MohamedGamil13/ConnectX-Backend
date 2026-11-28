import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import RoadmapPage from './pages/RoadmapPage';
import SessionsHubPage from './pages/SessionsHubPage';
import SessionDetailPage from './pages/SessionDetailPage';
import UploadContentPage from './pages/UploadContentPage';
import AdminScoresPage from './pages/AdminScoresPage';
import AdminQueuePage from './pages/AdminQueuePage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/roadmap" element={<RoadmapPage />} />
        <Route path="/sessions" element={<SessionsHubPage />} />
        <Route path="/sessions/:id" element={<SessionDetailPage />} />
        <Route path="/upload" element={<UploadContentPage />} />
        <Route path="/admin/scores" element={<AdminScoresPage />} />
        <Route path="/admin/queue" element={<AdminQueuePage />} />
        <Route path="*" element={<Navigate to="/roadmap" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
