import { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useUserAuth } from '../context/UserAuthContext';

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useUserAuth();
  const location = useLocation();

  if (loading) {
    return (
      <main className="np-auth-checking" aria-busy="true" aria-live="polite">
        <div className="np-status-card">
          <div className="np-spinner" aria-hidden="true" />
          <p className="np-status-title">Memeriksa sesi akun...</p>
        </div>
      </main>
    );
  }

  if (!user) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}

export function PublicOnlyRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useUserAuth();

  if (loading) {
    return (
      <main className="np-auth-checking" aria-busy="true" aria-live="polite">
        <div className="np-status-card">
          <div className="np-spinner" aria-hidden="true" />
          <p className="np-status-title">Memuat halaman...</p>
        </div>
      </main>
    );
  }

  if (user) {
    return <Navigate to="/home" replace />;
  }

  return <>{children}</>;
}

export default ProtectedRoute;
