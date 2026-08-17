const { Category } = require('../models');
const asyncHandler = require('../utils/asyncHandler');

// GET /api/categories — public
const getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.findAll({
    order: [['name', 'ASC']],
  });
  res.json(categories);
});

// GET /api/categories/:id
const getCategoryById = asyncHandler(async (req, res) => {
  const category = await Category.findByPk(req.params.id);
  if (!category) {
    return res.status(404).json({ error: 'Category not found.' });
  }
  res.json(category);
});

// POST /api/categories — admin only
const createCategory = asyncHandler(async (req, res) => {
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ error: 'Category name is required.' });
  }

  const existing = await Category.findOne({ where: { name } });
  if (existing) {
    return res.status(409).json({ error: 'Category already exists.' });
  }

  const category = await Category.create({ name });
  res.status(201).json(category);
});

// PUT /api/categories/:id — admin only
const updateCategory = asyncHandler(async (req, res) => {
  const category = await Category.findByPk(req.params.id);
  if (!category) {
    return res.status(404).json({ error: 'Category not found.' });
  }

  const { name } = req.body;
  if (name) {
    const existing = await Category.findOne({ where: { name } });
    if (existing && existing.id !== category.id) {
      return res.status(409).json({ error: 'Category name already exists.' });
    }
    await category.update({ name });
  }

  res.json(category);
});

// DELETE /api/categories/:id — admin only
const deleteCategory = asyncHandler(async (req, res) => {
  const category = await Category.findByPk(req.params.id);
  if (!category) {
    return res.status(404).json({ error: 'Category not found.' });
  }

  await category.destroy();
  res.json({ message: 'Category deleted successfully.' });
});

module.exports = { getCategories, getCategoryById, createCategory, updateCategory, deleteCategory };
