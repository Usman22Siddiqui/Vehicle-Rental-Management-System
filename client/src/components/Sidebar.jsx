import { NavLink, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { IconDashboard, IconUsers, IconCar, IconClipboard, IconSearch, IconGlobe } from './Icons';

const menuItems = {
  admin: [
    { path: '/dashboard/admin', label: 'Overview', icon: <IconDashboard /> },
    { path: '/dashboard/admin/users', label: 'Users', icon: <IconUsers /> },
    { path: '/dashboard/admin/vehicles', label: 'Vehicles', icon: <IconCar /> },
    { path: '/dashboard/admin/requests', label: 'Requests', icon: <IconClipboard /> },
  ],
  manager: [
    { path: '/dashboard/manager', label: 'Overview', icon: <IconDashboard /> },
    { path: '/dashboard/manager/vehicles', label: 'My Vehicles', icon: <IconCar /> },
    { path: '/dashboard/manager/requests', label: 'Requests', icon: <IconClipboard /> },
  ],
  customer: [
    { path: '/dashboard/customer', label: 'Overview', icon: <IconDashboard /> },
    { path: '/dashboard/customer/requests', label: 'My Requests', icon: <IconClipboard /> },
    { path: '/dashboard/customer/browse', label: 'Browse', icon: <IconSearch /> },
  ],
};

export default function Sidebar() {
  const { user } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const items = menuItems[user?.role] || [];

  return (
    <>
      <aside style={{
        position: 'fixed', top: 72, left: 0, bottom: 0,
        width: collapsed ? 80 : 280,
        background: 'rgba(17, 24, 39, 0.95)',
        borderRight: '1px solid var(--color-border)',
        backdropFilter: 'blur(20px)',
        transition: 'width var(--transition-normal)',
        zIndex: 50,
        display: 'flex', flexDirection: 'column',
        overflow: 'hidden',
      }}>
        {/* Collapse Toggle */}
        <div style={{
          padding: '16px', display: 'flex', justifyContent: collapsed ? 'center' : 'flex-end',
        }}>
          <button
            onClick={() => setCollapsed(!collapsed)}
            style={{
              width: 32, height: 32, borderRadius: 8,
              background: 'var(--color-bg-glass)',
              border: '1px solid var(--color-border)',
              color: 'var(--color-text-secondary)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.85rem', cursor: 'pointer',
              transition: 'all var(--transition-fast)',
            }}
          >
            {collapsed ? '→' : '←'}
          </button>
        </div>

        {/* Role Badge */}
        {!collapsed && (
          <div style={{
            margin: '0 16px 16px', padding: '12px 16px',
            background: 'var(--gradient-primary)',
            borderRadius: 'var(--radius-md)',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: 1, opacity: 0.8 }}>
              Logged in as
            </div>
            <div style={{ fontWeight: 700, textTransform: 'capitalize' }}>{user?.role}</div>
          </div>
        )}

        {/* Nav Items */}
        <nav style={{ flex: 1, padding: '0 12px' }}>
          {items.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                style={{
                  display: 'flex', alignItems: 'center',
                  gap: 12, padding: collapsed ? '12px 0' : '12px 16px',
                  justifyContent: collapsed ? 'center' : 'flex-start',
                  borderRadius: 'var(--radius-md)',
                  marginBottom: 4,
                  color: isActive ? 'var(--color-accent-blue)' : 'var(--color-text-secondary)',
                  background: isActive ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
                  border: isActive ? '1px solid rgba(59, 130, 246, 0.2)' : '1px solid transparent',
                  transition: 'all var(--transition-fast)',
                  textDecoration: 'none',
                  fontSize: '0.9rem', fontWeight: isActive ? 600 : 400,
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center' }}>{item.icon}</span>
                {!collapsed && <span>{item.label}</span>}
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom Link */}
        <div style={{ padding: 16 }}>
          <NavLink
            to="/vehicles"
            style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: collapsed ? '12px 0' : '12px 16px',
              justifyContent: collapsed ? 'center' : 'flex-start',
              borderRadius: 'var(--radius-md)',
              color: 'var(--color-text-muted)',
              fontSize: '0.85rem',
              textDecoration: 'none',
              border: '1px solid var(--color-border)',
              transition: 'all var(--transition-fast)',
            }}
          >
            <IconGlobe size={18} />
            {!collapsed && <span>Public Site</span>}
          </NavLink>
        </div>
      </aside>

      <style>{`
        @media (max-width: 768px) {
          aside { display: none !important; }
        }
      `}</style>
    </>
  );
}
