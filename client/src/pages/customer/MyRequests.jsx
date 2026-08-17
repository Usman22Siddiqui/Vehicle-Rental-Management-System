import { useState, useEffect } from 'react';
import { requestsService } from '../../services/services';
import { LoadingSpinner, EmptyState, ErrorState, StatusBadge, Pagination } from '../../components/UIComponents';
import { Link } from 'react-router-dom';
import { IconCar } from '../../components/Icons';

export default function CustomerRequests() {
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
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
        <div><h1 className="page-title">My Rental Requests</h1><p className="page-subtitle">Track all your rental requests</p></div>
        <Link to="/vehicles" className="btn btn-primary">Browse Vehicles</Link>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {error ? <ErrorState message={error} onRetry={fetchRequests} /> :
         loading ? <LoadingSpinner /> :
         requests.length === 0 ? <EmptyState icon={<IconCar size={48} color="var(--color-text-muted)" />} title="No requests yet" message="Browse our vehicles and submit your first rental request!" /> : (
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead><tr><th>Vehicle</th><th>Category</th><th>Start</th><th>End</th><th>Price/Day</th><th>Status</th><th>Submitted</th></tr></thead>
              <tbody>
                {requests.map(req => (
                  <tr key={req.id}>
                    <td>
                      <Link to={`/vehicles/${req.Vehicle?.id}`} style={{ fontWeight: 500, color: 'var(--color-accent-blue)' }}>
                        {req.Vehicle?.name}
                      </Link>
                    </td>
                    <td>{req.Vehicle?.Category?.name}</td>
                    <td>{req.startDate}</td>
                    <td>{req.endDate}</td>
                    <td style={{ fontWeight: 600 }}>${Number(req.Vehicle?.dailyPrice || 0).toFixed(0)}</td>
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
