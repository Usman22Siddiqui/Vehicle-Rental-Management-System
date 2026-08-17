/**
 * Validation middleware factory.
 * Validates request body against a set of rules.
 */
const validate = (rules) => {
  return (req, res, next) => {
    const errors = {};

    for (const [field, fieldRules] of Object.entries(rules)) {
      const value = req.body[field];

      if (fieldRules.required && (value === undefined || value === null || value === '')) {
        errors[field] = `${field} is required.`;
        continue;
      }

      if (value !== undefined && value !== null && value !== '') {
        if (fieldRules.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          errors[field] = 'Invalid email format.';
        }

        if (fieldRules.minLength && String(value).length < fieldRules.minLength) {
          errors[field] = `${field} must be at least ${fieldRules.minLength} characters.`;
        }

        if (fieldRules.maxLength && String(value).length > fieldRules.maxLength) {
          errors[field] = `${field} must be at most ${fieldRules.maxLength} characters.`;
        }

        if (fieldRules.enum && !fieldRules.enum.includes(value)) {
          errors[field] = `${field} must be one of: ${fieldRules.enum.join(', ')}.`;
        }

        if (fieldRules.min !== undefined && Number(value) < fieldRules.min) {
          errors[field] = `${field} must be at least ${fieldRules.min}.`;
        }
      }
    }

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ error: 'Validation failed.', fields: errors });
    }

    next();
  };
};

module.exports = { validate };
