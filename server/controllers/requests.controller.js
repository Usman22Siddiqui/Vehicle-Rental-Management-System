const { Op } = require('sequelize');
const { RentalRequest, Vehicle, User, Category } = require('../models');
const { hasOverlap } = require('../utils/overlap-check');
const asyncHandler = require('../utils/asyncHandler');

// POST /api/requests — customer only
const createRequest = asyncHandler(async (req, res) => {
  const { vehicleId, startDate, endDate } = req.body;

  if (!vehicleId || !startDate || !endDate) {
    return res.status(400).json({ error: 'vehicleId, startDate, and endDate are required.' });
  }

  const start = new Date(startDate);
  const end = new Date(endDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Validate dates
  if (start >= end) {
    return res.status(400).json({ 
      error: 'Start date must be before end date.',
      fields: { startDate: 'Start date must be before end date.' }
    });
  }

  if (start < today) {
    return res.status(400).json({ 
      error: 'Start date must be in the future.',
      fields: { startDate: 'Start date must be in the future.' }
    });
  }

  // Check vehicle exists
  const vehicle = await Vehicle.findByPk(vehicleId);
  if (!vehicle) {
    return res.status(404).json({ error: 'Vehicle not found.' });
  }

  // Check for overlapping approved or pending requests
  const existingRequests = await RentalRequest.findAll({
    where: {
      vehicleId,
      status: { [Op.in]: ['approved', 'pending'] },
    },
  });

  const conflict = existingRequests.find(r => 
    hasOverlap(r.startDate, r.endDate, startDate, endDate)
  );

  if (conflict) {
    return res.status(409).json({
      error: `This vehicle is already booked from ${conflict.startDate} to ${conflict.endDate}. Please choose different dates.`,
      fields: { startDate: 'Dates conflict with an existing booking.' },
    });
  }

  const request = await RentalRequest.create({
    customerId: req.user.id,
    vehicleId,
    startDate,
    endDate,
    status: 'pending',
  });

  const fullRequest = await RentalRequest.findByPk(request.id, {
    include: [
      { model: Vehicle, include: [{ model: Category, attributes: ['id', 'name'] }] },
      { model: User, as: 'customer', attributes: ['id', 'name', 'email'] },
    ],
  });

  res.status(201).json(fullRequest);
});

// GET /api/requests — role-scoped
const getRequests = asyncHandler(async (req, res) => {
  const { status, page = 1, limit = 20 } = req.query;
  const where = {};
  const include = [
    { model: Vehicle, include: [{ model: Category, attributes: ['id', 'name'] }] },
    { model: User, as: 'customer', attributes: ['id', 'name', 'email'] },
    { model: User, as: 'reviewer', attributes: ['id', 'name'] },
  ];

  if (status) {
    where.status = status;
  }

  // Role-scoped filtering
  if (req.user.role === 'customer') {
    where.customerId = req.user.id;
  } else if (req.user.role === 'manager') {
    // Manager sees requests for vehicles they own
    const managerVehicles = await Vehicle.findAll({
      where: { managerId: req.user.id },
      attributes: ['id'],
    });
    where.vehicleId = { [Op.in]: managerVehicles.map(v => v.id) };
  }
  // Admin sees all — no additional where clause

  const offset = (parseInt(page) - 1) * parseInt(limit);

  const { rows: requests, count: total } = await RentalRequest.findAndCountAll({
    where,
    include,
    order: [['createdAt', 'DESC']],
    limit: parseInt(limit),
    offset,
  });

  res.json({
    requests,
    pagination: {
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(total / parseInt(limit)),
    },
  });
});

// PATCH /api/requests/:id/approve — admin only
const approveRequest = asyncHandler(async (req, res) => {
  const request = await RentalRequest.findByPk(req.params.id, {
    include: [{ model: Vehicle }],
  });

  if (!request) {
    return res.status(404).json({ error: 'Rental request not found.' });
  }

  if (request.status !== 'pending') {
    return res.status(400).json({ error: `Cannot approve a request that is already ${request.status}.` });
  }

  // Re-check overlap at approval time (race condition guard)
  const existingApproved = await RentalRequest.findAll({
    where: {
      vehicleId: request.vehicleId,
      status: 'approved',
      id: { [Op.ne]: request.id },
    },
  });

  const conflict = existingApproved.find(r =>
    hasOverlap(r.startDate, r.endDate, request.startDate, request.endDate)
  );

  if (conflict) {
    return res.status(409).json({
      error: `Cannot approve — dates overlap with an already-approved booking (${conflict.startDate} to ${conflict.endDate}).`,
    });
  }

  await request.update({
    status: 'approved',
    reviewedBy: req.user.id,
    reviewedAt: new Date(),
  });

  const updatedRequest = await RentalRequest.findByPk(request.id, {
    include: [
      { model: Vehicle, include: [{ model: Category, attributes: ['id', 'name'] }] },
      { model: User, as: 'customer', attributes: ['id', 'name', 'email'] },
      { model: User, as: 'reviewer', attributes: ['id', 'name'] },
    ],
  });

  res.json({ message: 'Request approved.', request: updatedRequest });
});

// PATCH /api/requests/:id/reject — admin only
const rejectRequest = asyncHandler(async (req, res) => {
  const request = await RentalRequest.findByPk(req.params.id);

  if (!request) {
    return res.status(404).json({ error: 'Rental request not found.' });
  }

  if (request.status !== 'pending') {
    return res.status(400).json({ error: `Cannot reject a request that is already ${request.status}.` });
  }

  await request.update({
    status: 'rejected',
    reviewedBy: req.user.id,
    reviewedAt: new Date(),
  });

  const updatedRequest = await RentalRequest.findByPk(request.id, {
    include: [
      { model: Vehicle, include: [{ model: Category, attributes: ['id', 'name'] }] },
      { model: User, as: 'customer', attributes: ['id', 'name', 'email'] },
      { model: User, as: 'reviewer', attributes: ['id', 'name'] },
    ],
  });

  res.json({ message: 'Request rejected.', request: updatedRequest });
});

module.exports = { createRequest, getRequests, approveRequest, rejectRequest };
