import { Link } from 'react-router-dom';
import { IconFuel, IconGear } from './Icons';

const API_URL = 'http://localhost:5000';

export default function VehicleCard({ vehicle }) {
  const imageUrl = vehicle.imageUrl
    ? `${API_URL}${vehicle.imageUrl}`
    : `https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&h=260&fit=crop`;

  return (
    <Link to={`/vehicles/${vehicle.id}`} style={{ textDecoration: 'none' }}>
      <div className="animate-fade-in-up" style={{
        background: 'var(--gradient-card)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        transition: 'all var(--transition-normal)',
        cursor: 'pointer',
      }}
        onMouseEnter={e => {
          e.currentTarget.style.transform = 'translateY(-6px)';
          e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.3)';
          e.currentTarget.style.boxShadow = '0 12px 40px rgba(59, 130, 246, 0.15)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.borderColor = 'var(--color-border)';
          e.currentTarget.style.boxShadow = 'none';
        }}
      >
        {/* Image */}
        <div style={{
          height: 200, position: 'relative', overflow: 'hidden',
          background: 'var(--color-bg-tertiary)',
        }}>
          <img
            src={imageUrl}
            alt={vehicle.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
            onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
            onMouseLeave={e => e.target.style.transform = 'scale(1)'}
            onError={e => { e.target.src = 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&h=260&fit=crop'; }}
          />
          {/* Gradient overlay */}
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0, height: '50%',
            background: 'linear-gradient(to top, rgba(10,14,26,0.9), transparent)',
          }} />
          {/* Category badge */}
          {vehicle.Category && (
            <span style={{
              position: 'absolute', top: 12, left: 12,
              padding: '4px 12px', borderRadius: 'var(--radius-full)',
              background: 'rgba(59, 130, 246, 0.2)', backdropFilter: 'blur(10px)',
              border: '1px solid rgba(59, 130, 246, 0.3)',
              fontSize: '0.7rem', fontWeight: 600, color: 'var(--color-accent-blue)',
              textTransform: 'uppercase', letterSpacing: 0.5,
            }}>
              {vehicle.Category.name}
            </span>
          )}
          {/* Availability */}
          <span className={`badge badge-${vehicle.availabilityStatus}`} style={{
            position: 'absolute', top: 12, right: 12,
          }}>
            {vehicle.availabilityStatus}
          </span>
        </div>

        {/* Content */}
        <div style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 4 }}>{vehicle.name}</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 12 }}>
            {vehicle.brand} · {vehicle.model} · {vehicle.year}
          </p>

          {/* Specs */}
          <div style={{ display: 'flex', gap: 12, marginBottom: 16, flexWrap: 'wrap' }}>
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              padding: '4px 10px', borderRadius: 'var(--radius-sm)',
              background: 'var(--color-bg-glass)', border: '1px solid var(--color-border)',
              fontSize: '0.75rem', color: 'var(--color-text-secondary)', textTransform: 'capitalize',
            }}>
              <IconFuel size={14} /> {vehicle.fuelType}
            </span>
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              padding: '4px 10px', borderRadius: 'var(--radius-sm)',
              background: 'var(--color-bg-glass)', border: '1px solid var(--color-border)',
              fontSize: '0.75rem', color: 'var(--color-text-secondary)', textTransform: 'capitalize',
            }}>
              <IconGear size={14} /> {vehicle.transmission}
            </span>
          </div>

          {/* Price */}
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <div>
              <span style={{
                fontSize: '1.5rem', fontWeight: 800,
                background: 'var(--gradient-primary)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              }}>
                ${Number(vehicle.dailyPrice).toFixed(0)}
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>/day</span>
            </div>
            <span style={{
              fontSize: '0.8rem', color: 'var(--color-accent-blue)', fontWeight: 600,
            }}>View Details →</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
