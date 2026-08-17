import { useState, useEffect } from 'react';
import { usersService } from '../../services/services';
import { LoadingSpinner, EmptyState, ErrorState, Pagination } from '../../components/UIComponents';
import { IconUsers } from '../../components/Icons';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pagination, setPagination] = useState(null);
  const [page, setPage] = useState(1);
  const [roleFilter, setRoleFilter] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'manager' });
  const [formError, setFormError] = useState('');
  const [creating, setCreating] = useState(false);

  useEffect(() => { fetchUsers(); }, [page, roleFilter]);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const params = { page, limit: 20 };
      if (roleFilter) params.role = roleFilter;
      const res = await usersService.getAll(params);
      setUsers(res.data.users);
      setPagination(res.data.pagination);
    } catch { setError('Failed to load users.'); }
    finally { setLoading(false); }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setFormError('');
    setCreating(true);
    try {
      await usersService.create(formData);
      setShowCreateModal(false);
      setFormData({ name: '', email: '', password: '', role: 'manager' });
      fetchUsers();
    } catch (err) {
      setFormError(err.response?.data?.error || 'Failed to create user.');
    } finally { setCreating(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this user?')) return;
    try {
      await usersService.delete(id);
      fetchUsers();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to delete user.');
    }
  };

  return (
    <div className="animate-fade-in-up">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h1 className="page-title">User Management</h1>
          <p className="page-subtitle">Manage all platform users</p>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <select className="form-select" value={roleFilter} onChange={e => { setRoleFilter(e.target.value); setPage(1); }}
            style={{ width: 160 }}>
            <option value="">All Roles</option>
            <option value="admin">Admin</option>
            <option value="manager">Manager</option>
            <option value="customer">Customer</option>
          </select>
          <button className="btn btn-primary" onClick={() => setShowCreateModal(true)}>+ Add User</button>
        </div>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {error ? <ErrorState message={error} onRetry={fetchUsers} /> :
         loading ? <LoadingSpinner /> :
         users.length === 0 ? <EmptyState icon={<IconUsers size={48} color="var(--color-text-muted)" />} title="No users found" /> : (
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th><th>Actions</th></tr></thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id}>
                    <td style={{ fontWeight: 500, color: 'var(--color-text-primary)' }}>{u.name}</td>
                    <td>{u.email}</td>
                    <td><span className={`badge badge-${u.role === 'admin' ? 'approved' : u.role === 'manager' ? 'pending' : 'available'}`}>{u.role}</span></td>
                    <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                    <td>
                      {u.role !== 'admin' && (
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(u.id)}>Delete</button>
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

      {/* Create User Modal */}
      {showCreateModal && (
        <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h2 className="modal-title">Create New User</h2>
            {formError && <div style={{ color: 'var(--color-accent-rose)', fontSize: '0.85rem', marginBottom: 12 }}>{formError}</div>}
            <form onSubmit={handleCreate}>
              <div className="form-group"><label className="form-label">Name</label>
                <input className="form-input" value={formData.name} onChange={e => setFormData(p => ({...p, name: e.target.value}))} required /></div>
              <div className="form-group"><label className="form-label">Email</label>
                <input type="email" className="form-input" value={formData.email} onChange={e => setFormData(p => ({...p, email: e.target.value}))} required /></div>
              <div className="form-group"><label className="form-label">Password</label>
                <input type="password" className="form-input" value={formData.password} onChange={e => setFormData(p => ({...p, password: e.target.value}))} required minLength={6} /></div>
              <div className="form-group"><label className="form-label">Role</label>
                <select className="form-select" value={formData.role} onChange={e => setFormData(p => ({...p, role: e.target.value}))}>
                  <option value="manager">Manager</option>
                  <option value="customer">Customer</option>
                  <option value="admin">Admin</option>
                </select></div>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowCreateModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={creating}>{creating ? 'Creating...' : 'Create User'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
