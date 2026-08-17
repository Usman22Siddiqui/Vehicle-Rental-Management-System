import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import VehicleCard from '../components/VehicleCard';
import { vehiclesService } from '../services/services';
import { IconShield, IconZap, IconStar } from '../components/Icons';

export default function Home() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    vehiclesService.getAll({ limit: 6, sort: 'newest' })
      .then(res => setVehicles(res.data.vehicles))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Hero Section */}
      <section style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center',
        position: 'relative', overflow: 'hidden',
        padding: '120px 24px 80px',
      }}>
        {/* Animated background elements */}
        <div style={{
          position: 'absolute', top: '20%', left: '10%',
          width: 300, height: 300, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(59,130,246,0.15), transparent 70%)',
          animation: 'float 6s ease-in-out infinite',
        }} />
        <div style={{
          position: 'absolute', bottom: '20%', right: '10%',
          width: 400, height: 400, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(139,92,246,0.1), transparent 70%)',
          animation: 'float 8s ease-in-out infinite reverse',
        }} />

        <div className="page-container" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
          <div style={{ maxWidth: 800 }}>
            <div className="animate-fade-in-up" style={{
              display: 'inline-block', padding: '6px 16px', borderRadius: 'var(--radius-full)',
              background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.2)',
              fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-accent-blue)',
              marginBottom: 24,
            }}>
              PREMIUM VEHICLE RENTAL PLATFORM
            </div>

            <h1 className="animate-fade-in-up" style={{
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 900,
              lineHeight: 1.1, marginBottom: 24,
            }}>
              <span>Drive Your </span>
              <span style={{
                background: 'var(--gradient-primary)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              }}>Dream Car</span>
              <br />
              <span>Today</span>
            </h1>

            <p className="animate-fade-in-up" style={{
              fontSize: '1.15rem', color: 'var(--color-text-secondary)',
              maxWidth: 600, marginBottom: 40, lineHeight: 1.7,
            }}>
              Discover an exceptional fleet of premium vehicles. From luxury sedans to powerful sports cars,
              find the perfect ride for every occasion with seamless booking and competitive prices.
            </p>

            <div className="animate-fade-in-up" style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <Link to="/vehicles" className="btn btn-primary btn-lg">
                Browse Vehicles →
              </Link>
              <Link to="/register" className="btn btn-secondary btn-lg">
                Create Account
              </Link>
            </div>

            {/* Stats */}
            <div className="animate-fade-in-up" style={{
              display: 'flex', gap: 48, marginTop: 64, flexWrap: 'wrap',
            }}>
              {[
                { number: '50+', label: 'Premium Vehicles' },
                { number: '1000+', label: 'Happy Customers' },
                { number: '24/7', label: 'Support Available' },
              ].map((stat, i) => (
                <div key={i}>
                  <div style={{
                    fontSize: '2rem', fontWeight: 800,
                    background: 'var(--gradient-primary)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                  }}>
                    {stat.number}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Vehicles */}
      <section style={{ padding: '80px 24px', position: 'relative' }}>
        <div className="page-container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 className="animate-fade-in-up" style={{ fontSize: '2.25rem', fontWeight: 800, marginBottom: 12 }}>
              Featured <span style={{
                background: 'var(--gradient-primary)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              }}>Vehicles</span>
            </h2>
            <p style={{ color: 'var(--color-text-muted)', maxWidth: 500, margin: '0 auto' }}>
              Explore our handpicked selection of premium vehicles available for rent.
            </p>
          </div>

          {loading ? (
            <div className="grid-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="skeleton" style={{ height: 380, borderRadius: 'var(--radius-lg)' }} />
              ))}
            </div>
          ) : (
            <div className="grid-3">
              {vehicles.map(vehicle => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>
          )}

          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <Link to="/vehicles" className="btn btn-primary btn-lg">
              View All Vehicles →
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '80px 24px' }}>
        <div className="page-container">
          <div className="grid-3">
            {[
              { icon: <IconShield size={32} color="var(--color-accent-blue)" />, title: 'Secure Booking', desc: 'JWT-authenticated platform with role-based access ensuring your data is always safe.' },
              { icon: <IconZap size={32} color="var(--color-accent-violet)" />, title: 'Instant Approval', desc: 'Quick rental request processing with real-time status updates and notifications.' },
              { icon: <IconStar size={32} color="var(--color-accent-emerald)" />, title: 'Premium Fleet', desc: 'Curated selection of luxury, sports, and electric vehicles maintained to the highest standards.' },
            ].map((feature, i) => (
              <div key={i} className="glass-card animate-fade-in-up" style={{ textAlign: 'center', padding: 32 }}>
                <div style={{
                  display: 'flex', justifyContent: 'center', marginBottom: 16,
                  animation: 'float 3s ease-in-out infinite',
                  animationDelay: `${i * 0.5}s`,
                }}>{feature.icon}</div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: 8 }}>{feature.title}</h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid var(--color-border)',
        padding: '40px 24px',
        textAlign: 'center',
        color: 'var(--color-text-muted)',
        fontSize: '0.85rem',
      }}>
        <div className="page-container">
          <p>© {new Date().getFullYear()} AutoRent — Premium Vehicle Rental Platform</p>
        </div>
      </footer>
    </div>
  );
}
