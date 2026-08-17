/**
 * Standardized API response helpers.
 */
const sendSuccess = (res, data, statusCode = 200) => {
  res.status(statusCode).json(data);
};

const sendCreated = (res, data) => {
  res.status(201).json(data);
};

const sendError = (res, message, statusCode = 400) => {
  res.status(statusCode).json({ error: message });
};

module.exports = { sendSuccess, sendCreated, sendError };
