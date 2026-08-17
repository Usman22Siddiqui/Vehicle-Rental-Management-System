import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute';
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
import VehicleList from '../pages/VehicleList';
import VehicleDetail from '../pages/VehicleDetail';
import NotFound from '../pages/NotFound';
import DashboardLayout from '../pages/DashboardLayout';

// Admin pages
import AdminOverview from '../pages/admin/Overview';
import AdminUsers from '../pages/admin/Users';
import AdminVehicles from '../pages/admin/Vehicles';
import AdminRequests from '../pages/admin/Requests';

// Manager pages
import ManagerOverview from '../pages/manager/Overview';
import ManagerVehicles from '../pages/manager/MyVehicles';
import ManagerRequests from '../pages/manager/Requests';

// Customer pages
import CustomerOverview from '../pages/customer/Overview';
import CustomerRequests from '../pages/customer/MyRequests';
import CustomerBrowse from '../pages/customer/Browse';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/vehicles" element={<VehicleList />} />
      <Route path="/vehicles/:id" element={<VehicleDetail />} />

      {/* Admin Dashboard */}
      <Route path="/dashboard/admin" element={
        <ProtectedRoute roles={['admin']}>
          <DashboardLayout />
        </ProtectedRoute>
      }>
        <Route index element={<AdminOverview />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="vehicles" element={<AdminVehicles />} />
        <Route path="requests" element={<AdminRequests />} />
      </Route>

      {/* Manager Dashboard */}
      <Route path="/dashboard/manager" element={
        <ProtectedRoute roles={['manager']}>
          <DashboardLayout />
        </ProtectedRoute>
      }>
        <Route index element={<ManagerOverview />} />
        <Route path="vehicles" element={<ManagerVehicles />} />
        <Route path="requests" element={<ManagerRequests />} />
      </Route>

      {/* Customer Dashboard */}
      <Route path="/dashboard/customer" element={
        <ProtectedRoute roles={['customer']}>
          <DashboardLayout />
        </ProtectedRoute>
      }>
        <Route index element={<CustomerOverview />} />
        <Route path="requests" element={<CustomerRequests />} />
        <Route path="browse" element={<CustomerBrowse />} />
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
