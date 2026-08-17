import api from './api';

export const vehiclesService = {
  getAll: (params) => api.get('/vehicles', { params }),
  getById: (id) => api.get(`/vehicles/${id}`),
  create: (data) => api.post('/vehicles', data),
  update: (id, data) => api.put(`/vehicles/${id}`, data),
  delete: (id) => api.delete(`/vehicles/${id}`),
  uploadImage: (id, formData) => api.post(`/vehicles/${id}/image`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  getBrands: () => api.get('/vehicles/brands'),
};

export const categoriesService = {
  getAll: () => api.get('/categories'),
  create: (data) => api.post('/categories', data),
  update: (id, data) => api.put(`/categories/${id}`, data),
  delete: (id) => api.delete(`/categories/${id}`),
};

export const requestsService = {
  create: (data) => api.post('/requests', data),
  getAll: (params) => api.get('/requests', { params }),
  approve: (id) => api.patch(`/requests/${id}/approve`),
  reject: (id) => api.patch(`/requests/${id}/reject`),
};

export const usersService = {
  getAll: (params) => api.get('/users', { params }),
  getById: (id) => api.get(`/users/${id}`),
  create: (data) => api.post('/users', data),
  update: (id, data) => api.put(`/users/${id}`, data),
  delete: (id) => api.delete(`/users/${id}`),
};

export const dashboardService = {
  getAdmin: () => api.get('/dashboard/admin'),
  getManager: () => api.get('/dashboard/manager'),
  getCustomer: () => api.get('/dashboard/customer'),
};
