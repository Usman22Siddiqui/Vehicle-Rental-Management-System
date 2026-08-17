import { useState, useEffect } from 'react';
import { dashboardService } from '../../services/services';
import StatCard from '../../components/StatCard';
import { LoadingSpinner } from '../../components/UIComponents';
import { IconCar, IconClock, IconCheckCircle, IconClipboard } from '../../components/Icons';

export default function ManagerOverview() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dashboardService.getManager().then(res => setStats(res.data))
      .catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="animate-fade-in-up">
      <div className="page-header">
        <h1 className="page-title">Manager Dashboard</h1>
        <p className="page-subtitle">Overview of your fleet</p>
      </div>
      <div className="grid-4">
        <StatCard title="My Vehicles" value={stats?.ownVehicles || 0} icon={<IconCar size={24} color="#fff" />} gradient="var(--gradient-primary)" />
        <StatCard title="Pending Requests" value={stats?.pendingRequests || 0} icon={<IconClock size={24} color="#fff" />} gradient="var(--gradient-danger)" subtitle="On your vehicles" />
        <StatCard title="Approved Rentals" value={stats?.approvedRequests || 0} icon={<IconCheckCircle size={24} color="#fff" />} gradient="var(--gradient-success)" />
        <StatCard title="Total Requests" value={stats?.totalRequests || 0} icon={<IconClipboard size={24} color="#fff" />} gradient="var(--gradient-secondary)" />
      </div>
    </div>
  );
}
