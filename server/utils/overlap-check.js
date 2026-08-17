/**
 * Check if two date ranges overlap.
 * Used both server-side (source of truth) and as reference for client-side pre-check.
 * 
 * @param {string|Date} existingStart - Start date of existing booking
 * @param {string|Date} existingEnd - End date of existing booking
 * @param {string|Date} newStart - Start date of new booking
 * @param {string|Date} newEnd - End date of new booking
 * @returns {boolean} true if the ranges overlap
 */
function hasOverlap(existingStart, existingEnd, newStart, newEnd) {
  const eStart = new Date(existingStart);
  const eEnd = new Date(existingEnd);
  const nStart = new Date(newStart);
  const nEnd = new Date(newEnd);

  return nStart < eEnd && nEnd > eStart;
}

module.exports = { hasOverlap };
