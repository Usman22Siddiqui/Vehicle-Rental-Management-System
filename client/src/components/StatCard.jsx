export default function StatCard({ title, value, icon, gradient, subtitle }) {
  return (
    <div className="animate-fade-in-up" style={{
      background: 'var(--gradient-card)',
      border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-lg)',
      padding: '24px',
      position: 'relative',
      overflow: 'hidden',
      transition: 'all var(--transition-normal)',
      cursor: 'default',
    }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.borderColor = 'var(--color-border-hover)';
        e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.borderColor = 'var(--color-border)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Background glow */}
      <div style={{
        position: 'absolute', top: -20, right: -20,
        width: 100, height: 100,
        borderRadius: '50%',
        background: gradient || 'var(--gradient-primary)',
        opacity: 0.1,
        filter: 'blur(30px)',
      }} />

      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', position: 'relative' }}>
        <div>
          <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: 0.5, fontWeight: 600 }}>
            {title}
          </p>
          <h3 style={{ fontSize: '2rem', fontWeight: 800, marginTop: 4, lineHeight: 1 }}>
            {value}
          </h3>
          {subtitle && (
            <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: 8 }}>
              {subtitle}
            </p>
          )}
        </div>
        <div style={{
          width: 48, height: 48,
          borderRadius: 'var(--radius-md)',
          background: gradient || 'var(--gradient-primary)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.4rem',
          boxShadow: 'var(--shadow-sm)',
        }}>
          {icon}
        </div>
      </div>
    </div>
  );
}
