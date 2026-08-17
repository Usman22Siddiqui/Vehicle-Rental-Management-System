const { Op } = require('sequelize');
const { User, Vehicle, RentalRequest } = require('../models');
const asyncHandler = require('../utils/asyncHandler');
const sequelize = require('../config/db');

// GET /api/dashboard/admin
const getAdminDashboard = asyncHandler(async (req, res) => {
  const totalUsers = await User.count();
  const totalVehicles = await Vehicle.count();
  const pendingRequests = await RentalRequest.count({ where: { status: 'pending' } });
  
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const approvedThisMonth = await RentalRequest.count({
    where: {
      status: 'approved',
      reviewedAt: { [Op.gte]: startOfMonth },
    },
  });

  const totalCustomers = await User.count({ where: { role: 'customer' } });
  const totalManagers = await User.count({ where: { role: 'manager' } });
  const totalRequests = await RentalRequest.count();
  const rejectedRequests = await RentalRequest.count({ where: { status: 'rejected' } });

  res.json({
    totalUsers,
    totalVehicles,
    pendingRequests,
    approvedThisMonth,
    totalCustomers,
    totalManagers,
    totalRequests,
    rejectedRequests,
  });
});

// GET /api/dashboard/manager
const getManagerDashboard = asyncHandler(async (req, res) => {
  const ownVehicles = await Vehicle.count({ where: { managerId: req.user.id } });
  
  const vehicleIds = (await Vehicle.findAll({
    where: { managerId: req.user.id },
    attributes: ['id'],
  })).map(v => v.id);

  const pendingRequests = await RentalRequest.count({
    where: {
      vehicleId: { [Op.in]: vehicleIds },
      status: 'pending',
    },
  });

  const approvedRequests = await RentalRequest.count({
    where: {
      vehicleId: { [Op.in]: vehicleIds },
      status: 'approved',
    },
  });

  const totalRequests = await RentalRequest.count({
    where: { vehicleId: { [Op.in]: vehicleIds } },
  });

  res.json({
    ownVehicles,
    pendingRequests,
    approvedRequests,
    totalRequests,
  });
});

// GET /api/dashboard/customer
const getCustomerDashboard = asyncHandler(async (req, res) => {
  const today = new Date().toISOString().split('T')[0];

  const activeRentals = await RentalRequest.count({
    where: {
      customerId: req.user.id,
      status: 'approved',
      startDate: { [Op.lte]: today },
      endDate: { [Op.gte]: today },
    },
  });

  const totalRequests = await RentalRequest.count({
    where: { customerId: req.user.id },
  });

  const pendingRequests = await RentalRequest.count({
    where: { customerId: req.user.id, status: 'pending' },
  });

  const approvedRequests = await RentalRequest.count({
    where: { customerId: req.user.id, status: 'approved' },
  });

  res.json({
    activeRentals,
    totalRequests,
    pendingRequests,
    approvedRequests,
  });
});

module.exports = { getAdminDashboard, getManagerDashboard, getCustomerDashboard };
