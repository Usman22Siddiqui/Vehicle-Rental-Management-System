import { useState, useEffect } from 'react';
import { dashboardService, requestsService } from '../../services/services';
import StatCard from '../../components/StatCard';
import { LoadingSpinner, StatusBadge } from '../../components/UIComponents';
import { IconUsers, IconCar, IconClock, IconCheckCircle } from '../../components/Icons';

export default function AdminOverview() {
  const [stats, setStats] = useState(null);
  const [recentRequests, setRecentRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      dashboardService.getAdmin(),
      requestsService.getAll({ limit: 5 }),
    ]).then(([statsRes, reqRes]) => {
      setStats(statsRes.data);
      setRecentRequests(reqRes.data.requests);
    }).catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="animate-fade-in-up">
      <div className="page-header">
        <h1 className="page-title">Admin Dashboard</h1>
        <p className="page-subtitle">Overview of the entire platform</p>
      </div>

      {/* Stats Grid */}
      <div className="grid-4" style={{ marginBottom: 40 }}>
        <StatCard title="Total Users" value={stats?.totalUsers || 0} icon={<IconUsers size={24} color="#fff" />} gradient="var(--gradient-primary)" subtitle={`${stats?.totalCustomers || 0} customers, ${stats?.totalManagers || 0} managers`} />
        <StatCard title="Total Vehicles" value={stats?.totalVehicles || 0} icon={<IconCar size={24} color="#fff" />} gradient="var(--gradient-secondary)" />
        <StatCard title="Pending Requests" value={stats?.pendingRequests || 0} icon={<IconClock size={24} color="#fff" />} gradient="var(--gradient-danger)" subtitle="Awaiting your review" />
        <StatCard title="Approved (Month)" value={stats?.approvedThisMonth || 0} icon={<IconCheckCircle size={24} color="#fff" />} gradient="var(--gradient-success)" />
      </div>

      {/* Recent Requests */}
      <div className="card">
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 20 }}>Recent Rental Requests</h3>
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Vehicle</th>
                <th>Dates</th>
                <th>Status</th>
                <th>Requested</th>
              </tr>
            </thead>
            <tbody>
              {recentRequests.map(req => (
                <tr key={req.id}>
                  <td style={{ fontWeight: 500, color: 'var(--color-text-primary)' }}>{req.customer?.name}</td>
                  <td>{req.Vehicle?.name}</td>
                  <td>{req.startDate} → {req.endDate}</td>
                  <td><StatusBadge status={req.status} /></td>
                  <td>{new Date(req.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
              {recentRequests.length === 0 && (
                <tr><td colSpan={5} style={{ textAlign: 'center', padding: 40, color: 'var(--color-text-muted)' }}>No requests yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
