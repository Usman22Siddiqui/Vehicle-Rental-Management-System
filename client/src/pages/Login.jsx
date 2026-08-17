import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { IconKey } from '../components/Icons';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [globalError, setGlobalError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setGlobalError('');

    // Client-side validation
    const newErrors = {};
    if (!email) newErrors.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = 'Invalid email format.';
    if (!password) newErrors.password = 'Password is required.';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      const user = await login(email, password);
      navigate(`/dashboard/${user.role}`);
    } catch (err) {
      const msg = err.response?.data?.error || 'Login failed. Please try again.';
      setGlobalError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '120px 24px 60px', position: 'relative',
    }}>
      {/* Background decoration */}
      <div style={{
        position: 'absolute', top: '30%', left: '20%',
        width: 300, height: 300, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(59,130,246,0.1), transparent 70%)',
        filter: 'blur(40px)',
      }} />

      <div className="animate-fade-in-up" style={{
        width: '100%', maxWidth: 440,
        background: 'var(--gradient-card)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-xl)',
        padding: '48px 40px',
        backdropFilter: 'blur(20px)',
        position: 'relative',
      }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{
            width: 56, height: 56, borderRadius: 16,
            background: 'var(--gradient-primary)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 16px',
            boxShadow: 'var(--shadow-glow-blue)', color: '#ffffff'
          }}>
            <IconKey size={24} color="#ffffff" />
          </div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: 4 }}>Welcome Back</h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>Sign in to your account</p>
        </div>

        {/* Global error */}
        {globalError && (
          <div style={{
            padding: '12px 16px', borderRadius: 'var(--radius-md)',
            background: 'rgba(244, 63, 94, 0.1)',
            border: '1px solid rgba(244, 63, 94, 0.3)',
            color: 'var(--color-accent-rose)',
            fontSize: '0.85rem', marginBottom: 20, textAlign: 'center',
          }}>
            {globalError}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              className={`form-input ${errors.email ? 'error' : ''}`}
              placeholder="you@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
            {errors.email && <p className="form-error">{errors.email}</p>}
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              className={`form-input ${errors.password ? 'error' : ''}`}
              placeholder="Enter your password"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
            {errors.password && <p className="form-error">{errors.password}</p>}
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
            style={{ width: '100%', marginTop: 8, padding: '14px' }}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: 24, color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
          Don't have an account?{' '}
          <Link to="/register" style={{ color: 'var(--color-accent-blue)', fontWeight: 600 }}>Create one</Link>
        </p>

        {/* Demo credentials */}
        <div style={{
          marginTop: 24, padding: '16px',
          borderRadius: 'var(--radius-md)',
          background: 'var(--color-bg-glass)',
          border: '1px solid var(--color-border)',
        }}>
          <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: 8, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5 }}>
            Demo Accounts
          </p>
          {[
            { role: 'Admin', email: 'admin@rental.com', pass: 'Admin@123' },
            { role: 'Manager', email: 'john@rental.com', pass: 'Manager@123' },
            { role: 'Customer', email: 'mike@rental.com', pass: 'Customer@123' },
          ].map(demo => (
            <button
              key={demo.role}
              type="button"
              onClick={() => { setEmail(demo.email); setPassword(demo.pass); }}
              style={{
                display: 'block', width: '100%', textAlign: 'left',
                padding: '6px 10px', marginBottom: 4,
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.78rem', color: 'var(--color-text-secondary)',
                cursor: 'pointer', transition: 'background 0.15s',
                background: 'transparent', border: 'none',
              }}
              onMouseEnter={e => e.target.style.background = 'var(--color-bg-glass-hover)'}
              onMouseLeave={e => e.target.style.background = 'transparent'}
            >
              <strong style={{ color: 'var(--color-accent-blue)' }}>{demo.role}:</strong> {demo.email}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
