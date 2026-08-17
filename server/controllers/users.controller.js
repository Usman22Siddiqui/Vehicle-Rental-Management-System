const bcrypt = require('bcryptjs');
const { User } = require('../models');
const asyncHandler = require('../utils/asyncHandler');

// GET /api/users — admin only, list all users
const getUsers = asyncHandler(async (req, res) => {
  const { role, page = 1, limit = 20 } = req.query;
  const where = {};

  if (role) {
    where.role = role;
  }

  const offset = (parseInt(page) - 1) * parseInt(limit);

  const { rows: users, count: total } = await User.findAndCountAll({
    where,
    attributes: ['id', 'name', 'email', 'role', 'createdAt', 'updatedAt'],
    order: [['createdAt', 'DESC']],
    limit: parseInt(limit),
    offset,
  });

  res.json({
    users,
    pagination: {
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(total / parseInt(limit)),
    },
  });
});

// GET /api/users/:id — admin only
const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findByPk(req.params.id, {
    attributes: ['id', 'name', 'email', 'role', 'createdAt', 'updatedAt'],
  });

  if (!user) {
    return res.status(404).json({ error: 'User not found.' });
  }

  res.json(user);
});

// POST /api/users — admin only (create manager or other users)
const createUser = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password || !role) {
    return res.status(400).json({ error: 'Name, email, password, and role are required.' });
  }

  const existing = await User.findOne({ where: { email } });
  if (existing) {
    return res.status(409).json({ error: 'An account with this email already exists.', fields: { email: 'Email already in use.' } });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, passwordHash, role });

  res.status(201).json({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
  });
});

// PUT /api/users/:id — admin only, edit role or details
const updateUser = asyncHandler(async (req, res) => {
  const user = await User.findByPk(req.params.id);
  if (!user) {
    return res.status(404).json({ error: 'User not found.' });
  }

  const { name, email, role } = req.body;

  if (email && email !== user.email) {
    const existing = await User.findOne({ where: { email } });
    if (existing) {
      return res.status(409).json({ error: 'Email already in use.', fields: { email: 'Email already in use.' } });
    }
  }

  await user.update({
    ...(name !== undefined && { name }),
    ...(email !== undefined && { email }),
    ...(role !== undefined && { role }),
  });

  res.json({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    updatedAt: user.updatedAt,
  });
});

// DELETE /api/users/:id — admin only
const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findByPk(req.params.id);
  if (!user) {
    return res.status(404).json({ error: 'User not found.' });
  }

  if (user.role === 'admin') {
    return res.status(400).json({ error: 'Cannot delete admin users.' });
  }

  await user.destroy();
  res.json({ message: 'User deleted successfully.' });
});

module.exports = { getUsers, getUserById, createUser, updateUser, deleteUser };
