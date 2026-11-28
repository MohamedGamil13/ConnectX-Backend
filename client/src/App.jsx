import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import RoadmapPage from './pages/RoadmapPage';
import SessionsHubPage from './pages/SessionsHubPage';
import SessionDetailPage from './pages/SessionDetailPage';
import UploadContentPage from './pages/UploadContentPage';
import AdminScoresPage from './pages/AdminScoresPage';
import AdminQueuePage from './pages/AdminQueuePage';
import AdminAttendancePage from './pages/AdminAttendancePage';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<LoginPage />} />

          {/* Protected: all logged-in users */}
          <Route
            path="/roadmap"
            element={
              <ProtectedRoute>
                <RoadmapPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/sessions"
            element={
              <ProtectedRoute>
                <SessionsHubPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/sessions/:id"
            element={
              <ProtectedRoute>
                <SessionDetailPage />
              </ProtectedRoute>
            }
          />

          {/* Protected: admin or team_lead can upload */}
          <Route
            path="/upload"
            element={
              <ProtectedRoute requireAdminOrLead>
                <UploadContentPage />
              </ProtectedRoute>
            }
          />

          {/* Protected: admin only */}
          <Route
            path="/admin/scores"
            element={
              <ProtectedRoute requireAdmin>
                <AdminScoresPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/queue"
            element={
              <ProtectedRoute requireAdmin>
                <AdminQueuePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/attendance"
            element={
              <ProtectedRoute requireAdmin>
                <AdminAttendancePage />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/roadmap" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
