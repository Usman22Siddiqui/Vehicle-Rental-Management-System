const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth.middleware');
const { requireRole } = require('../middleware/role.middleware');
const {
  createRequest, getRequests, approveRequest, rejectRequest,
} = require('../controllers/requests.controller');

// All routes require authentication
router.use(authMiddleware);

// POST /api/requests — customer only
router.post('/', requireRole('customer'), createRequest);

// GET /api/requests — role-scoped (admin: all, manager: own vehicles, customer: own requests)
router.get('/', getRequests);

// PATCH /api/requests/:id/approve — admin only
router.patch('/:id/approve', requireRole('admin'), approveRequest);

// PATCH /api/requests/:id/reject — admin only
router.patch('/:id/reject', requireRole('admin'), rejectRequest);

module.exports = router;
