import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

export default function DashboardLayout() {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-content" style={{ paddingTop: 100 }}>
        <Outlet />
      </div>
    </div>
  );
}
