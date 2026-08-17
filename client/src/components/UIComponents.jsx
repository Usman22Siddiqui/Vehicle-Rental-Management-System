import { IconFolderOff, IconAlertTriangle } from './Icons';

export function LoadingSpinner({ text = 'Loading...' }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', padding: 60, gap: 16,
    }}>
      <div style={{
        width: 40, height: 40, borderRadius: '50%',
        border: '3px solid var(--color-border)',
        borderTopColor: 'var(--color-accent-blue)',
        animation: 'spin 0.8s linear infinite',
      }} />
      <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>{text}</p>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

export function EmptyState({ icon, title = 'No data found', message = 'There are no items to display.' }) {
  return (
    <div className="animate-fade-in" style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', padding: 60, gap: 12, textAlign: 'center',
    }}>
      <div style={{ display: 'flex', justifyContent: 'center', opacity: 0.6, marginBottom: 8 }}>
        {icon || <IconFolderOff size={48} color="var(--color-text-muted)" />}
      </div>
      <h3 style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>{title}</h3>
      <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', maxWidth: 400 }}>{message}</p>
    </div>
  );
}

export function ErrorState({ message = 'Something went wrong', onRetry }) {
  return (
    <div className="animate-fade-in" style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', padding: 60, gap: 12, textAlign: 'center',
    }}>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 8 }}>
        <IconAlertTriangle size={48} color="var(--color-accent-rose)" />
      </div>
      <h3 style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--color-accent-rose)' }}>Error</h3>
      <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', maxWidth: 400 }}>{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="btn btn-primary btn-sm" style={{ marginTop: 8 }}>
          Try Again
        </button>
      )}
    </div>
  );
}

export function StatusBadge({ status }) {
  return <span className={`badge badge-${status}`}>{status}</span>;
}

export function Pagination({ pagination, onPageChange }) {
  if (!pagination || pagination.totalPages <= 1) return null;
  const { page, totalPages } = pagination;

  const pages = [];
  const start = Math.max(1, page - 2);
  const end = Math.min(totalPages, page + 2);
  for (let i = start; i <= end; i++) pages.push(i);

  return (
    <div className="pagination">
      <button className="pagination-btn" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
        ← Prev
      </button>
      {pages.map(p => (
        <button
          key={p}
          className={`pagination-btn ${p === page ? 'active' : ''}`}
          onClick={() => onPageChange(p)}
        >
          {p}
        </button>
      ))}
      <button className="pagination-btn" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>
        Next →
      </button>
    </div>
  );
}
