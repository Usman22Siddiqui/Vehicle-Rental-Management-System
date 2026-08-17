import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import { IconCar } from './Icons';

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getDashboardPath = () => {
    if (!user) return '/';
    return `/dashboard/${user.role}`;
  };

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: 'rgba(10, 14, 26, 0.85)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid var(--color-border)',
    }}>
      <div style={{
        maxWidth: 1400, margin: '0 auto', padding: '0 24px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72,
      }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 12,
            background: 'var(--gradient-primary)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: 'var(--shadow-glow-blue)', color: '#fff'
          }}>
            <IconCar size={20} color="#ffffff" />
          </div>
          <span style={{
            fontSize: '1.25rem', fontWeight: 800,
            background: 'var(--gradient-primary)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>AutoRent</span>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }} className="desktop-nav">
          <Link to="/vehicles" className="btn btn-secondary btn-sm">Browse Vehicles</Link>
          {isAuthenticated ? (
            <>
              <Link to={getDashboardPath()} className="btn btn-secondary btn-sm">Dashboard</Link>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginLeft: 8 }}>
                <div style={{
                  padding: '4px 14px', borderRadius: 'var(--radius-full)',
                  background: 'var(--color-bg-glass)',
                  border: '1px solid var(--color-border)',
                  fontSize: '0.8rem', color: 'var(--color-text-secondary)',
                }}>
                  <span style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>{user?.name}</span>
                  <span style={{ margin: '0 6px', opacity: 0.3 }}>|</span>
                  <span style={{ textTransform: 'capitalize', color: 'var(--color-accent-blue)' }}>{user?.role}</span>
                </div>
                <button onClick={handleLogout} className="btn btn-sm" style={{
                  color: 'var(--color-accent-rose)',
                  border: '1px solid rgba(244,63,94,0.3)',
                  borderRadius: 'var(--radius-md)',
                }}>Logout</button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary btn-sm">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Register</Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: 'none', flexDirection: 'column', gap: 4, padding: 8,
            color: 'var(--color-text-primary)',
          }}
          className="mobile-menu-btn"
        >
          <span style={{ width: 20, height: 2, background: 'currentColor', borderRadius: 2 }} />
          <span style={{ width: 20, height: 2, background: 'currentColor', borderRadius: 2 }} />
          <span style={{ width: 20, height: 2, background: 'currentColor', borderRadius: 2 }} />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          padding: '16px 24px', borderTop: '1px solid var(--color-border)',
          display: 'flex', flexDirection: 'column', gap: 8,
          background: 'rgba(10, 14, 26, 0.95)',
        }} className="mobile-menu">
          <Link to="/vehicles" className="btn btn-secondary" onClick={() => setMenuOpen(false)}>Browse Vehicles</Link>
          {isAuthenticated ? (
            <>
              <Link to={getDashboardPath()} className="btn btn-secondary" onClick={() => setMenuOpen(false)}>Dashboard</Link>
              <button onClick={() => { handleLogout(); setMenuOpen(false); }} className="btn btn-danger">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary" onClick={() => setMenuOpen(false)}>Login</Link>
              <Link to="/register" className="btn btn-primary" onClick={() => setMenuOpen(false)}>Register</Link>
            </>
          )}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
