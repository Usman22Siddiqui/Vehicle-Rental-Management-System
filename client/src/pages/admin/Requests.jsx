import { useState, useEffect } from 'react';
import { requestsService } from '../../services/services';
import { LoadingSpinner, EmptyState, ErrorState, StatusBadge, Pagination } from '../../components/UIComponents';
import { IconClipboard } from '../../components/Icons';

export default function AdminRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pagination, setPagination] = useState(null);
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('');
  const [actionLoading, setActionLoading] = useState(null);

  useEffect(() => { fetchRequests(); }, [page, statusFilter]);

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const params = { page, limit: 20 };
      if (statusFilter) params.status = statusFilter;
      const res = await requestsService.getAll(params);
      setRequests(res.data.requests);
      setPagination(res.data.pagination);
    } catch { setError('Failed to load requests.'); }
    finally { setLoading(false); }
  };

  const handleAction = async (id, action) => {
    setActionLoading(id);
    try {
      if (action === 'approve') await requestsService.approve(id);
      else await requestsService.reject(id);
      fetchRequests();
    } catch (err) { alert(err.response?.data?.error || `Failed to ${action}.`); }
    finally { setActionLoading(null); }
  };

  return (
    <div className="animate-fade-in-up">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
        <div><h1 className="page-title">Rental Requests</h1><p className="page-subtitle">Review and manage all rental requests</p></div>
        <select className="form-select" value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setPage(1); }}
          style={{ width: 160 }}>
          <option value="">All Status</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {error ? <ErrorState message={error} onRetry={fetchRequests} /> :
         loading ? <LoadingSpinner /> :
         requests.length === 0 ? <EmptyState icon={<IconClipboard size={48} color="var(--color-text-muted)" />} title="No requests found" /> : (
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead><tr><th>Customer</th><th>Vehicle</th><th>Start</th><th>End</th><th>Status</th><th>Submitted</th><th>Actions</th></tr></thead>
              <tbody>
                {requests.map(req => (
                  <tr key={req.id}>
                    <td style={{ fontWeight: 500, color: 'var(--color-text-primary)' }}>{req.customer?.name}</td>
                    <td>{req.Vehicle?.name}</td>
                    <td>{req.startDate}</td>
                    <td>{req.endDate}</td>
                    <td><StatusBadge status={req.status} /></td>
                    <td>{new Date(req.createdAt).toLocaleDateString()}</td>
                    <td>
                      {req.status === 'pending' && (
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button className="btn btn-success btn-sm" disabled={actionLoading === req.id}
                            onClick={() => handleAction(req.id, 'approve')}>
                            {actionLoading === req.id ? '...' : 'Approve'}
                          </button>
                          <button className="btn btn-danger btn-sm" disabled={actionLoading === req.id}
                            onClick={() => handleAction(req.id, 'reject')}>
                            {actionLoading === req.id ? '...' : 'Reject'}
                          </button>
                        </div>
                      )}
                      {req.status !== 'pending' && req.reviewer && (
                        <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                          by {req.reviewer.name}
                        </span>
                      )}
                    </td>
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
