import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Wraps any route that needs authentication.
 * Optionally accepts `requireAdmin` or `requireAdminOrLead` to restrict by role.
 */
export default function ProtectedRoute({ children, requireAdmin = false, requireAdminOrLead = false }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <span className="font-mono text-[13px] text-text-muted tracking-widest">LOADING...</span>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (requireAdmin && user.role !== 'admin') {
    return <Navigate to="/roadmap" replace />;
  }

  if (requireAdminOrLead && !['admin', 'team_lead'].includes(user.role)) {
    return <Navigate to="/roadmap" replace />;
  }

  return children;
}
