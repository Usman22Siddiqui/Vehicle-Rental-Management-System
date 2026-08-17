const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth.middleware');
const { requireRole } = require('../middleware/role.middleware');
const upload = require('../middleware/upload.middleware');
const {
  getVehicles, getVehicleById, createVehicle,
  updateVehicle, deleteVehicle, uploadImage, getBrands,
} = require('../controllers/vehicles.controller');

// Public routes
router.get('/', getVehicles);
router.get('/brands', getBrands);
router.get('/:id', getVehicleById);

// Protected routes — admin or manager
router.post('/', authMiddleware, requireRole('admin', 'manager'), createVehicle);
router.put('/:id', authMiddleware, requireRole('admin', 'manager'), updateVehicle);
router.delete('/:id', authMiddleware, requireRole('admin', 'manager'), deleteVehicle);
router.post('/:id/image', authMiddleware, requireRole('admin', 'manager'), upload.single('image'), uploadImage);

module.exports = router;
