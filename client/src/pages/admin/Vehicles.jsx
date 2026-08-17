import { useState, useEffect } from 'react';
import { vehiclesService, categoriesService } from '../../services/services';
import { LoadingSpinner, EmptyState, ErrorState, Pagination } from '../../components/UIComponents';
import { IconCar } from '../../components/Icons';

const API_URL = 'http://localhost:5000';

export default function AdminVehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pagination, setPagination] = useState(null);
  const [page, setPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState(null);
  const [formData, setFormData] = useState({
    name: '', brand: '', model: '', year: 2024, categoryId: '', transmission: 'automatic',
    fuelType: 'petrol', dailyPrice: '', description: '', managerId: '',
  });
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);
  const [imageFile, setImageFile] = useState(null);

  useEffect(() => { fetchVehicles(); }, [page]);
  useEffect(() => {
    categoriesService.getAll().then(res => setCategories(res.data)).catch(() => {});
  }, []);

  const fetchVehicles = async () => {
    setLoading(true);
    try {
      const res = await vehiclesService.getAll({ page, limit: 20 });
      setVehicles(res.data.vehicles);
      setPagination(res.data.pagination);
    } catch { setError('Failed to load vehicles.'); }
    finally { setLoading(false); }
  };

  const openCreateModal = () => {
    setEditingVehicle(null);
    setFormData({ name: '', brand: '', model: '', year: 2024, categoryId: categories[0]?.id || '', transmission: 'automatic', fuelType: 'petrol', dailyPrice: '', description: '', managerId: '' });
    setFormError('');
    setImageFile(null);
    setShowModal(true);
  };

  const openEditModal = (vehicle) => {
    setEditingVehicle(vehicle);
    setFormData({
      name: vehicle.name, brand: vehicle.brand, model: vehicle.model, year: vehicle.year,
      categoryId: vehicle.categoryId, transmission: vehicle.transmission, fuelType: vehicle.fuelType,
      dailyPrice: vehicle.dailyPrice, description: vehicle.description || '', managerId: vehicle.managerId,
    });
    setFormError('');
    setImageFile(null);
    setShowModal(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setFormError('');
    setSaving(true);
    try {
      let vehicleId;
      if (editingVehicle) {
        await vehiclesService.update(editingVehicle.id, formData);
        vehicleId = editingVehicle.id;
      } else {
        const res = await vehiclesService.create(formData);
        vehicleId = res.data.id;
      }
      if (imageFile) {
        const fd = new FormData();
        fd.append('image', imageFile);
        await vehiclesService.uploadImage(vehicleId, fd);
      }
      setShowModal(false);
      fetchVehicles();
    } catch (err) { setFormError(err.response?.data?.error || 'Failed to save vehicle.'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this vehicle?')) return;
    try { await vehiclesService.delete(id); fetchVehicles(); }
    catch (err) { alert(err.response?.data?.error || 'Failed to delete.'); }
  };

  return (
    <div className="animate-fade-in-up">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
        <div><h1 className="page-title">Vehicle Management</h1><p className="page-subtitle">Manage all vehicles on the platform</p></div>
        <button className="btn btn-primary" onClick={openCreateModal}>+ Add Vehicle</button>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {error ? <ErrorState message={error} onRetry={fetchVehicles} /> :
         loading ? <LoadingSpinner /> :
         vehicles.length === 0 ? <EmptyState icon={<IconCar size={48} color="var(--color-text-muted)" />} title="No vehicles yet" /> : (
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead><tr><th>Image</th><th>Name</th><th>Brand/Model</th><th>Category</th><th>Price/Day</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {vehicles.map(v => (
                  <tr key={v.id}>
                    <td>
                      <div style={{ width: 48, height: 36, borderRadius: 6, overflow: 'hidden', background: 'var(--color-bg-glass)' }}>
                        <img src={v.imageUrl ? `${API_URL}${v.imageUrl}` : 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=100&h=75&fit=crop'}
                          alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          onError={e => { e.target.src = 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=100&h=75&fit=crop'; }} />
                      </div>
                    </td>
                    <td style={{ fontWeight: 500, color: 'var(--color-text-primary)' }}>{v.name}</td>
                    <td>{v.brand} {v.model}</td>
                    <td>{v.Category?.name}</td>
                    <td style={{ fontWeight: 600, color: 'var(--color-accent-emerald)' }}>${Number(v.dailyPrice).toFixed(0)}</td>
                    <td><span className={`badge badge-${v.availabilityStatus}`}>{v.availabilityStatus}</span></td>
                    <td style={{ display: 'flex', gap: 8 }}>
                      <button className="btn btn-secondary btn-sm" onClick={() => openEditModal(v)}>Edit</button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(v.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <Pagination pagination={pagination} onPageChange={setPage} />

      {/* Vehicle Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: 600 }}>
            <h2 className="modal-title">{editingVehicle ? 'Edit Vehicle' : 'Add Vehicle'}</h2>
            {formError && <div style={{ color: 'var(--color-accent-rose)', fontSize: '0.85rem', marginBottom: 12 }}>{formError}</div>}
            <form onSubmit={handleSave}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
                <div className="form-group"><label className="form-label">Name</label>
                  <input className="form-input" value={formData.name} onChange={e => setFormData(p => ({...p, name: e.target.value}))} required /></div>
                <div className="form-group"><label className="form-label">Brand</label>
                  <input className="form-input" value={formData.brand} onChange={e => setFormData(p => ({...p, brand: e.target.value}))} required /></div>
                <div className="form-group"><label className="form-label">Model</label>
                  <input className="form-input" value={formData.model} onChange={e => setFormData(p => ({...p, model: e.target.value}))} required /></div>
                <div className="form-group"><label className="form-label">Year</label>
                  <input type="number" className="form-input" value={formData.year} onChange={e => setFormData(p => ({...p, year: e.target.value}))} /></div>
                <div className="form-group"><label className="form-label">Category</label>
                  <select className="form-select" value={formData.categoryId} onChange={e => setFormData(p => ({...p, categoryId: e.target.value}))} required>
                    <option value="">Select...</option>
                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select></div>
                <div className="form-group"><label className="form-label">Daily Price ($)</label>
                  <input type="number" step="0.01" className="form-input" value={formData.dailyPrice} onChange={e => setFormData(p => ({...p, dailyPrice: e.target.value}))} required /></div>
                <div className="form-group"><label className="form-label">Transmission</label>
                  <select className="form-select" value={formData.transmission} onChange={e => setFormData(p => ({...p, transmission: e.target.value}))}>
                    <option value="automatic">Automatic</option><option value="manual">Manual</option>
                  </select></div>
                <div className="form-group"><label className="form-label">Fuel Type</label>
                  <select className="form-select" value={formData.fuelType} onChange={e => setFormData(p => ({...p, fuelType: e.target.value}))}>
                    <option value="petrol">Petrol</option><option value="diesel">Diesel</option>
                    <option value="electric">Electric</option><option value="hybrid">Hybrid</option>
                  </select></div>
              </div>
              <div className="form-group"><label className="form-label">Description</label>
                <textarea className="form-input" rows={3} value={formData.description} onChange={e => setFormData(p => ({...p, description: e.target.value}))} /></div>
              <div className="form-group"><label className="form-label">Vehicle Image</label>
                <input type="file" accept="image/jpeg,image/png" onChange={e => setImageFile(e.target.files[0])}
                  style={{ color: 'var(--color-text-secondary)' }} /></div>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Save Vehicle'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
