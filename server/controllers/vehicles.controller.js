const { Op } = require('sequelize');
const { Vehicle, Category, User, RentalRequest } = require('../models');
const asyncHandler = require('../utils/asyncHandler');

// GET /api/vehicles — public, with search/filter/sort/pagination
const getVehicles = asyncHandler(async (req, res) => {
  const { q, category, brand, sort, page = 1, limit = 12 } = req.query;
  const where = {};
  const order = [];

  // Keyword search
  if (q) {
    where[Op.or] = [
      { name: { [Op.like]: `%${q}%` } },
      { brand: { [Op.like]: `%${q}%` } },
      { model: { [Op.like]: `%${q}%` } },
      { description: { [Op.like]: `%${q}%` } },
    ];
  }

  // Category filter
  if (category) {
    where.categoryId = category;
  }

  // Brand filter
  if (brand) {
    where.brand = { [Op.like]: `%${brand}%` };
  }

  // Sorting
  if (sort === 'price_asc') order.push(['dailyPrice', 'ASC']);
  else if (sort === 'price_desc') order.push(['dailyPrice', 'DESC']);
  else if (sort === 'newest') order.push(['createdAt', 'DESC']);
  else if (sort === 'oldest') order.push(['createdAt', 'ASC']);
  else order.push(['createdAt', 'DESC']);

  const offset = (parseInt(page) - 1) * parseInt(limit);

  const { rows: vehicles, count: total } = await Vehicle.findAndCountAll({
    where,
    include: [
      { model: Category, attributes: ['id', 'name'] },
      { model: User, as: 'manager', attributes: ['id', 'name'] },
    ],
    order,
    limit: parseInt(limit),
    offset,
  });

  res.json({
    vehicles,
    pagination: {
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(total / parseInt(limit)),
    },
  });
});

// GET /api/vehicles/:id — public
const getVehicleById = asyncHandler(async (req, res) => {
  const vehicle = await Vehicle.findByPk(req.params.id, {
    include: [
      { model: Category, attributes: ['id', 'name'] },
      { model: User, as: 'manager', attributes: ['id', 'name'] },
    ],
  });

  if (!vehicle) {
    return res.status(404).json({ error: 'Vehicle not found.' });
  }

  res.json(vehicle);
});

// POST /api/vehicles — admin or manager
const createVehicle = asyncHandler(async (req, res) => {
  const { name, brand, model, year, transmission, fuelType, dailyPrice, description, categoryId, availabilityStatus } = req.body;

  if (!name || !brand || !model || !transmission || !fuelType || !dailyPrice || !categoryId) {
    return res.status(400).json({ error: 'Missing required fields: name, brand, model, transmission, fuelType, dailyPrice, categoryId.' });
  }

  // Verify category exists
  const category = await Category.findByPk(categoryId);
  if (!category) {
    return res.status(404).json({ error: 'Category not found.' });
  }

  // Manager's vehicles auto-tagged with their ID
  const managerId = req.user.role === 'manager' ? req.user.id : (req.body.managerId || req.user.id);

  const vehicle = await Vehicle.create({
    name, brand, model, year, transmission, fuelType,
    dailyPrice, description, categoryId, managerId,
    availabilityStatus: availabilityStatus || 'available',
  });

  const fullVehicle = await Vehicle.findByPk(vehicle.id, {
    include: [
      { model: Category, attributes: ['id', 'name'] },
      { model: User, as: 'manager', attributes: ['id', 'name'] },
    ],
  });

  res.status(201).json(fullVehicle);
});

// PUT /api/vehicles/:id — admin (any) or manager (own only)
const updateVehicle = asyncHandler(async (req, res) => {
  const vehicle = await Vehicle.findByPk(req.params.id);
  if (!vehicle) {
    return res.status(404).json({ error: 'Vehicle not found.' });
  }

  // Ownership check for managers
  if (req.user.role === 'manager' && vehicle.managerId !== req.user.id) {
    return res.status(403).json({ error: 'You can only edit your own vehicles.' });
  }

  const { name, brand, model, year, transmission, fuelType, dailyPrice, description, categoryId, availabilityStatus } = req.body;

  await vehicle.update({
    ...(name !== undefined && { name }),
    ...(brand !== undefined && { brand }),
    ...(model !== undefined && { model }),
    ...(year !== undefined && { year }),
    ...(transmission !== undefined && { transmission }),
    ...(fuelType !== undefined && { fuelType }),
    ...(dailyPrice !== undefined && { dailyPrice }),
    ...(description !== undefined && { description }),
    ...(categoryId !== undefined && { categoryId }),
    ...(availabilityStatus !== undefined && { availabilityStatus }),
  });

  const updatedVehicle = await Vehicle.findByPk(vehicle.id, {
    include: [
      { model: Category, attributes: ['id', 'name'] },
      { model: User, as: 'manager', attributes: ['id', 'name'] },
    ],
  });

  res.json(updatedVehicle);
});

// DELETE /api/vehicles/:id — admin (any) or manager (own only)
const deleteVehicle = asyncHandler(async (req, res) => {
  const vehicle = await Vehicle.findByPk(req.params.id);
  if (!vehicle) {
    return res.status(404).json({ error: 'Vehicle not found.' });
  }

  // Ownership check for managers
  if (req.user.role === 'manager' && vehicle.managerId !== req.user.id) {
    return res.status(403).json({ error: 'You can only delete your own vehicles.' });
  }

  await vehicle.destroy();
  res.json({ message: 'Vehicle deleted successfully.' });
});

// POST /api/vehicles/:id/image — upload vehicle image
const uploadImage = asyncHandler(async (req, res) => {
  const vehicle = await Vehicle.findByPk(req.params.id);
  if (!vehicle) {
    return res.status(404).json({ error: 'Vehicle not found.' });
  }

  // Ownership check for managers
  if (req.user.role === 'manager' && vehicle.managerId !== req.user.id) {
    return res.status(403).json({ error: 'You can only upload images for your own vehicles.' });
  }

  if (!req.file) {
    return res.status(400).json({ error: 'No image file provided.' });
  }

  const imageUrl = `/uploads/${req.file.filename}`;
  await vehicle.update({ imageUrl });

  res.json({ message: 'Image uploaded successfully.', imageUrl });
});

// GET /api/vehicles/brands — get unique brands for filter dropdown
const getBrands = asyncHandler(async (req, res) => {
  const vehicles = await Vehicle.findAll({
    attributes: ['brand'],
    group: ['brand'],
    order: [['brand', 'ASC']],
  });
  const brands = vehicles.map(v => v.brand).filter(Boolean);
  res.json(brands);
});

module.exports = { getVehicles, getVehicleById, createVehicle, updateVehicle, deleteVehicle, uploadImage, getBrands };
