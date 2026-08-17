import { useState, useEffect } from 'react';
import { requestsService } from '../../services/services';
import { LoadingSpinner, EmptyState, ErrorState, StatusBadge, Pagination } from '../../components/UIComponents';
import { IconClipboard } from '../../components/Icons';

export default function ManagerRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pagination, setPagination] = useState(null);
  const [page, setPage] = useState(1);

  useEffect(() => { fetchRequests(); }, [page]);

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const res = await requestsService.getAll({ page, limit: 20 });
      setRequests(res.data.requests);
      setPagination(res.data.pagination);
    } catch { setError('Failed to load requests.'); }
    finally { setLoading(false); }
  };

  return (
    <div className="animate-fade-in-up">
      <div className="page-header">
        <h1 className="page-title">Rental Requests</h1>
        <p className="page-subtitle">Requests for your vehicles</p>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {error ? <ErrorState message={error} onRetry={fetchRequests} /> :
         loading ? <LoadingSpinner /> :
         requests.length === 0 ? <EmptyState icon={<IconClipboard size={48} color="var(--color-text-muted)" />} title="No requests yet" message="When customers request your vehicles, they'll appear here." /> : (
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead><tr><th>Customer</th><th>Vehicle</th><th>Start</th><th>End</th><th>Status</th><th>Date</th></tr></thead>
              <tbody>
                {requests.map(req => (
                  <tr key={req.id}>
                    <td style={{ fontWeight: 500, color: 'var(--color-text-primary)' }}>{req.customer?.name}</td>
                    <td>{req.Vehicle?.name}</td>
                    <td>{req.startDate}</td>
                    <td>{req.endDate}</td>
                    <td><StatusBadge status={req.status} /></td>
                    <td>{new Date(req.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <Pagination pagination={pagination} onPageChange={setPage} />
    </div>
  );
}
