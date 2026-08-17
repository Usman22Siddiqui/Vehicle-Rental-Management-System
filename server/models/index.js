const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

// ─── Define Models ───────────────────────────────────────────
const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: { notEmpty: true, len: [2, 100] },
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: { isEmail: true },
  },
  passwordHash: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  role: {
    type: DataTypes.ENUM('admin', 'manager', 'customer'),
    allowNull: false,
    defaultValue: 'customer',
  },
}, {
  tableName: 'users',
  timestamps: true,
});

const Category = sequelize.define('Category', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: { notEmpty: true },
  },
}, {
  tableName: 'categories',
  timestamps: true,
});

const Vehicle = sequelize.define('Vehicle', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: { notEmpty: true },
  },
  brand: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  model: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  year: {
    type: DataTypes.INTEGER,
    validate: { min: 1900, max: 2030 },
  },
  transmission: {
    type: DataTypes.ENUM('automatic', 'manual'),
    allowNull: false,
  },
  fuelType: {
    type: DataTypes.ENUM('petrol', 'diesel', 'electric', 'hybrid'),
    allowNull: false,
  },
  dailyPrice: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    validate: { min: 0 },
  },
  availabilityStatus: {
    type: DataTypes.ENUM('available', 'unavailable'),
    defaultValue: 'available',
  },
  description: {
    type: DataTypes.TEXT,
  },
  imageUrl: {
    type: DataTypes.STRING,
  },
  categoryId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  managerId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
}, {
  tableName: 'vehicles',
  timestamps: true,
});

const RentalRequest = sequelize.define('RentalRequest', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  startDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  endDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('pending', 'approved', 'rejected'),
    defaultValue: 'pending',
  },
  reviewedAt: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  customerId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  vehicleId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  reviewedBy: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
}, {
  tableName: 'rental_requests',
  timestamps: true,
});

// ─── Associations ────────────────────────────────────────────

// User (manager) 1—N Vehicle
User.hasMany(Vehicle, { as: 'vehicles', foreignKey: 'managerId' });
Vehicle.belongsTo(User, { as: 'manager', foreignKey: 'managerId' });

// Category 1—N Vehicle
Category.hasMany(Vehicle, { foreignKey: 'categoryId' });
Vehicle.belongsTo(Category, { foreignKey: 'categoryId' });

// User (customer) 1—N RentalRequest
User.hasMany(RentalRequest, { as: 'rentalRequests', foreignKey: 'customerId' });
RentalRequest.belongsTo(User, { as: 'customer', foreignKey: 'customerId' });

// Vehicle 1—N RentalRequest
Vehicle.hasMany(RentalRequest, { foreignKey: 'vehicleId' });
RentalRequest.belongsTo(Vehicle, { foreignKey: 'vehicleId' });

// User (admin reviewer) 1—N RentalRequest
User.hasMany(RentalRequest, { as: 'reviewedRequests', foreignKey: 'reviewedBy' });
RentalRequest.belongsTo(User, { as: 'reviewer', foreignKey: 'reviewedBy' });

module.exports = { sequelize, User, Category, Vehicle, RentalRequest };
