const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth.middleware');
const { requireRole } = require('../middleware/role.middleware');
const {
  getCategories, getCategoryById, createCategory, updateCategory, deleteCategory,
} = require('../controllers/categories.controller');

// Public route
router.get('/', getCategories);
router.get('/:id', getCategoryById);

// Admin only
router.post('/', authMiddleware, requireRole('admin'), createCategory);
router.put('/:id', authMiddleware, requireRole('admin'), updateCategory);
router.delete('/:id', authMiddleware, requireRole('admin'), deleteCategory);

module.exports = router;
