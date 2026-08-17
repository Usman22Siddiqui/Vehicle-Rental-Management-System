import { useState, useEffect } from 'react';
import { vehiclesService, categoriesService } from '../services/services';
import VehicleCard from '../components/VehicleCard';
import { LoadingSpinner, EmptyState, ErrorState, Pagination } from '../components/UIComponents';
import { useDebounce } from '../hooks/useDebounce';
import { IconSearch, IconCar } from '../components/Icons';

export default function VehicleList() {
  const [vehicles, setVehicles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pagination, setPagination] = useState(null);

  // Filters
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [brand, setBrand] = useState('');
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(1);

  const debouncedSearch = useDebounce(search, 400);

  useEffect(() => {
    categoriesService.getAll().then(res => setCategories(res.data)).catch(() => {});
  }, []);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, category, brand, sort]);

  useEffect(() => {
    fetchVehicles();
  }, [debouncedSearch, category, brand, sort, page]);

  const fetchVehicles = async () => {
    setLoading(true);
    setError('');
    try {
      const params = { page, limit: 12, sort };
      if (debouncedSearch) params.q = debouncedSearch;
      if (category) params.category = category;
      if (brand) params.brand = brand;

      const res = await vehiclesService.getAll(params);
      setVehicles(res.data.vehicles);
      setPagination(res.data.pagination);
    } catch (err) {
      setError('Failed to load vehicles.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', paddingTop: 100 }}>
      <div className="page-container">
        {/* Header */}
        <div className="animate-fade-in-up" style={{ marginBottom: 40 }}>
          <h1 style={{ fontSize: '2.25rem', fontWeight: 800, marginBottom: 8 }}>
            Explore <span style={{
              background: 'var(--gradient-primary)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>Vehicles</span>
          </h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '1rem' }}>
            Find and rent the perfect vehicle for your needs
          </p>
        </div>

        {/* Filters */}
        <div className="animate-fade-in-up glass-card" style={{
          display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 32,
          alignItems: 'center',
        }}>
          {/* Search */}
          <div style={{ flex: '1 1 250px', position: 'relative' }}>
            <span style={{
              position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)',
              color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center'
            }}>
              <IconSearch size={16} />
            </span>
            <input
              type="text"
              className="form-input"
              placeholder="Search vehicles..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ paddingLeft: 40 }}
            />
          </div>

          {/* Category Filter */}
          <select className="form-select" value={category} onChange={e => setCategory(e.target.value)}
            style={{ flex: '0 1 180px' }}>
            <option value="">All Categories</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>

          {/* Brand Filter */}
          <input type="text" className="form-input" placeholder="Filter by brand..."
            value={brand} onChange={e => setBrand(e.target.value)}
            style={{ flex: '0 1 180px' }} />

          {/* Sort */}
          <select className="form-select" value={sort} onChange={e => setSort(e.target.value)}
            style={{ flex: '0 1 180px' }}>
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="price_asc">Price: Low → High</option>
            <option value="price_desc">Price: High → Low</option>
          </select>
        </div>

        {/* Results */}
        {error ? (
          <ErrorState message={error} onRetry={fetchVehicles} />
        ) : loading ? (
          <div className="grid-3">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="skeleton" style={{ height: 380, borderRadius: 'var(--radius-lg)' }} />
            ))}
          </div>
        ) : vehicles.length === 0 ? (
          <EmptyState icon={<IconCar size={48} color="var(--color-text-muted)" />} title="No vehicles found" message="Try adjusting your filters or search query." />
        ) : (
          <>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: 20, fontSize: '0.9rem' }}>
              Showing {vehicles.length} of {pagination?.total || 0} vehicles
            </p>
            <div className="grid-3">
              {vehicles.map(vehicle => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>
            <Pagination pagination={pagination} onPageChange={setPage} />
          </>
        )}
      </div>
    </div>
  );
}
