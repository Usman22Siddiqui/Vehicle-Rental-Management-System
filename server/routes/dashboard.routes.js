const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth.middleware');
const { requireRole } = require('../middleware/role.middleware');
const {
  getAdminDashboard, getManagerDashboard, getCustomerDashboard,
} = require('../controllers/dashboard.controller');

// All dashboard routes require authentication
router.use(authMiddleware);

router.get('/admin', requireRole('admin'), getAdminDashboard);
router.get('/manager', requireRole('manager'), getManagerDashboard);
router.get('/customer', requireRole('customer'), getCustomerDashboard);

module.exports = router;
