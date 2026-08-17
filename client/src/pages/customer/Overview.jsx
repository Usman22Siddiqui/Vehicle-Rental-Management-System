import { useState, useEffect } from 'react';
import { dashboardService } from '../../services/services';
import StatCard from '../../components/StatCard';
import { LoadingSpinner } from '../../components/UIComponents';
import { IconCar, IconClipboard, IconClock, IconCheckCircle } from '../../components/Icons';

export default function CustomerOverview() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dashboardService.getCustomer().then(res => setStats(res.data))
      .catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="animate-fade-in-up">
      <div className="page-header">
        <h1 className="page-title">My Dashboard</h1>
        <p className="page-subtitle">Your rental activity overview</p>
      </div>
      <div className="grid-4">
        <StatCard title="Active Rentals" value={stats?.activeRentals || 0} icon={<IconCar size={24} color="#fff" />} gradient="var(--gradient-success)" subtitle="Currently rented" />
        <StatCard title="Total Requests" value={stats?.totalRequests || 0} icon={<IconClipboard size={24} color="#fff" />} gradient="var(--gradient-primary)" />
        <StatCard title="Pending" value={stats?.pendingRequests || 0} icon={<IconClock size={24} color="#fff" />} gradient="var(--gradient-danger)" subtitle="Awaiting approval" />
        <StatCard title="Approved" value={stats?.approvedRequests || 0} icon={<IconCheckCircle size={24} color="#fff" />} gradient="var(--gradient-secondary)" />
      </div>
    </div>
  );
}
