import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { vehiclesService, requestsService } from '../services/services';
import { useAuth } from '../context/AuthContext';
import { LoadingSpinner, ErrorState } from '../components/UIComponents';
import { IconGear, IconFuel, IconTag, IconUser } from '../components/Icons';

const API_URL = 'http://localhost:5000';

export default function VehicleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Rental form
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [formErrors, setFormErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');

  useEffect(() => {
    vehiclesService.getById(id)
      .then(res => setVehicle(res.data))
      .catch(() => setError('Vehicle not found.'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleRequestSubmit = async (e) => {
    e.preventDefault();
    setFormErrors({});
    setSuccess('');

    const errs = {};
    const today = new Date().toISOString().split('T')[0];
    if (!startDate) errs.startDate = 'Start date is required.';
    else if (startDate < today) errs.startDate = 'Start date must be in the future.';
    if (!endDate) errs.endDate = 'End date is required.';
    else if (endDate <= startDate) errs.endDate = 'End date must be after start date.';

    if (Object.keys(errs).length > 0) {
      setFormErrors(errs);
      return;
    }

    setSubmitting(true);
    try {
      await requestsService.create({ vehicleId: Number(id), startDate, endDate });
      setSuccess('Rental request submitted successfully! You can track it in your dashboard.');
      setStartDate('');
      setEndDate('');
    } catch (err) {
      const data = err.response?.data;
      if (data?.fields) {
        setFormErrors(data.fields);
      }
      setFormErrors(prev => ({ ...prev, general: data?.error || 'Failed to submit request.' }));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div style={{ paddingTop: 120 }}><LoadingSpinner /></div>;
  if (error) return <div style={{ paddingTop: 120 }}><ErrorState message={error} onRetry={() => navigate('/vehicles')} /></div>;

  const imageUrl = vehicle.imageUrl
    ? `${API_URL}${vehicle.imageUrl}`
    : 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&h=500&fit=crop';

  const totalDays = startDate && endDate ? Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24)) : 0;
  const totalCost = totalDays > 0 ? (totalDays * Number(vehicle.dailyPrice)).toFixed(2) : '0.00';

  return (
    <div style={{ minHeight: '100vh', paddingTop: 100 }}>
      <div className="page-container" style={{ maxWidth: 1200 }}>
        <button onClick={() => navigate(-1)} className="btn btn-secondary btn-sm" style={{ marginBottom: 24 }}>
          ← Back
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 32, alignItems: 'start' }}>
          {/* Left — Vehicle Info */}
          <div className="animate-fade-in-up">
            {/* Image */}
            <div style={{
              borderRadius: 'var(--radius-xl)', overflow: 'hidden',
              border: '1px solid var(--color-border)',
              marginBottom: 32, position: 'relative',
            }}>
              <img src={imageUrl} alt={vehicle.name} style={{ width: '100%', height: 400, objectFit: 'cover' }}
                onError={e => { e.target.src = 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&h=500&fit=crop'; }} />
              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                padding: '40px 24px 24px',
                background: 'linear-gradient(to top, rgba(10,14,26,0.95), transparent)',
              }}>
                <span className={`badge badge-${vehicle.availabilityStatus}`}>{vehicle.availabilityStatus}</span>
              </div>
            </div>

            {/* Details */}
            <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: 8 }}>{vehicle.name}</h1>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '1rem', marginBottom: 24 }}>
              {vehicle.brand} · {vehicle.model} · {vehicle.year}
            </p>

            {/* Specs Grid */}
            <div style={{
              display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 16,
              marginBottom: 32,
            }}>
              {[
                { label: 'Transmission', value: vehicle.transmission, icon: <IconGear size={22} color="var(--color-accent-blue)" /> },
                { label: 'Fuel Type', value: vehicle.fuelType, icon: <IconFuel size={22} color="var(--color-accent-violet)" /> },
                { label: 'Category', value: vehicle.Category?.name, icon: <IconTag size={22} color="var(--color-accent-emerald)" /> },
                { label: 'Manager', value: vehicle.manager?.name, icon: <IconUser size={22} color="var(--color-accent-cyan)" /> },
              ].map((spec, i) => (
                <div key={i} className="glass-card" style={{ padding: 16, textAlign: 'center' }}>
                  <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 8 }}>{spec.icon}</div>
                  <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: 0.5 }}>{spec.label}</p>
                  <p style={{ fontSize: '0.95rem', fontWeight: 600, textTransform: 'capitalize', marginTop: 4 }}>{spec.value || 'N/A'}</p>
                </div>
              ))}
            </div>

            {/* Description */}
            {vehicle.description && (
              <div className="card">
                <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 12, color: 'var(--color-text-primary)' }}>
                  Description
                </h3>
                <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.7, fontSize: '0.95rem' }}>
                  {vehicle.description}
                </p>
              </div>
            )}
          </div>

          {/* Right — Rental Form */}
          <div className="animate-slide-in" style={{ position: 'sticky', top: 100 }}>
            <div style={{
              background: 'var(--gradient-card)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-xl)',
              padding: 32,
              backdropFilter: 'blur(20px)',
            }}>
              {/* Price */}
              <div style={{ textAlign: 'center', marginBottom: 24, paddingBottom: 24, borderBottom: '1px solid var(--color-border)' }}>
                <div style={{
                  fontSize: '2.5rem', fontWeight: 900,
                  background: 'var(--gradient-primary)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                }}>
                  ${Number(vehicle.dailyPrice).toFixed(0)}
                </div>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>per day</p>
              </div>

              {/* Request Form */}
              {user?.role === 'customer' ? (
                <form onSubmit={handleRequestSubmit}>
                  {success && (
                    <div style={{
                      padding: '12px 16px', borderRadius: 'var(--radius-md)',
                      background: 'rgba(16, 185, 129, 0.1)',
                      border: '1px solid rgba(16, 185, 129, 0.3)',
                      color: 'var(--color-accent-emerald)',
                      fontSize: '0.85rem', marginBottom: 16,
                    }}>{success}</div>
                  )}

                  {formErrors.general && (
                    <div style={{
                      padding: '12px 16px', borderRadius: 'var(--radius-md)',
                      background: 'rgba(244, 63, 94, 0.1)',
                      border: '1px solid rgba(244, 63, 94, 0.3)',
                      color: 'var(--color-accent-rose)',
                      fontSize: '0.85rem', marginBottom: 16,
                    }}>{formErrors.general}</div>
                  )}

                  <div className="form-group">
                    <label className="form-label">Start Date</label>
                    <input type="date" className={`form-input ${formErrors.startDate ? 'error' : ''}`}
                      value={startDate} onChange={e => setStartDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]} />
                    {formErrors.startDate && <p className="form-error">{formErrors.startDate}</p>}
                  </div>

                  <div className="form-group">
                    <label className="form-label">End Date</label>
                    <input type="date" className={`form-input ${formErrors.endDate ? 'error' : ''}`}
                      value={endDate} onChange={e => setEndDate(e.target.value)}
                      min={startDate || new Date().toISOString().split('T')[0]} />
                    {formErrors.endDate && <p className="form-error">{formErrors.endDate}</p>}
                  </div>

                  {totalDays > 0 && (
                    <div style={{
                      padding: 16, borderRadius: 'var(--radius-md)',
                      background: 'var(--color-bg-glass)',
                      border: '1px solid var(--color-border)',
                      marginBottom: 20,
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: '0.85rem' }}>
                        <span style={{ color: 'var(--color-text-muted)' }}>{totalDays} days × ${Number(vehicle.dailyPrice).toFixed(2)}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.1rem' }}>
                        <span>Total</span>
                        <span style={{
                          background: 'var(--gradient-primary)',
                          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                        }}>${totalCost}</span>
                      </div>
                    </div>
                  )}

                  <button type="submit" className="btn btn-primary" disabled={submitting}
                    style={{ width: '100%', padding: 14 }}>
                    {submitting ? 'Submitting...' : 'Request Rental'}
                  </button>
                </form>
              ) : isAuthenticated ? (
                <div style={{ textAlign: 'center', padding: 20, color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                  <p>Only customers can submit rental requests.</p>
                </div>
              ) : (
                <div style={{ textAlign: 'center' }}>
                  <p style={{ color: 'var(--color-text-muted)', marginBottom: 16, fontSize: '0.9rem' }}>
                    Sign in as a customer to request this vehicle
                  </p>
                  <button onClick={() => navigate('/login')} className="btn btn-primary" style={{ width: '100%' }}>
                    Login to Request
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <style>{`
          @media (max-width: 900px) {
            .page-container > div:last-child { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </div>
  );
}
