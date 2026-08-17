import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { IconLock } from './Icons';

export default function ProtectedRoute({ children, roles }) {
  const { user, loading, isAuthenticated } = useAuth();

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <div className="skeleton" style={{ width: 48, height: 48, borderRadius: '50%' }} />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (roles && !roles.includes(user?.role)) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100vh', gap: 16 }}>
        <IconLock size={48} color="var(--color-accent-rose)" />
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Access Denied</h2>
        <p style={{ color: 'var(--color-text-muted)' }}>You don't have permission to view this page.</p>
        <a href="/" className="btn btn-primary">Go Home</a>
      </div>
    );
  }

  return children;
}
