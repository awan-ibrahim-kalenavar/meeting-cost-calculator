/**
 * Calculation utility functions for Meeting Cost Calculator
 * Handles cost calculations and breakdowns
 */

/**
 * Calculate total meeting cost
 * @param {Array} participants - Array of participant objects with hourlyCost
 * @param {number} durationMinutes - Meeting duration in minutes
 * @returns {number} - Total cost
 */
export const calculateTotalCost = (participants, durationMinutes) => {
  if (!participants || participants.length === 0 || !durationMinutes) {
    return 0;
  }

  const totalHourlyRate = participants.reduce(
    (sum, participant) => sum + (participant.hourlyCost || 0),
    0
  );

  return (totalHourlyRate * durationMinutes) / 60;
};

/**
 * Calculate cost per participant
 * @param {number} hourlyCost - Participant's hourly cost
 * @param {number} durationMinutes - Meeting duration in minutes
 * @returns {number} - Cost for this participant
 */
export const calculateParticipantCost = (hourlyCost, durationMinutes) => {
  if (!hourlyCost || !durationMinutes) {
    return 0;
  }
  return (hourlyCost * durationMinutes) / 60;
};

/**
 * Calculate yearly cost if meeting is recurring weekly
 * @param {number} totalCost - Cost of single meeting
 * @returns {number} - Yearly cost (52 weeks)
 */
export const calculateYearlyCost = (totalCost) => {
  return totalCost * 52;
};

/**
 * Format currency value
 * @param {number} amount - Amount to format
 * @param {string} currency - Currency symbol (default: '$')
 * @returns {string} - Formatted currency string
 */
export const formatCurrency = (amount, currency = '$') => {
  if (amount === null || amount === undefined) {
    return `${currency}0.00`;
  }
  return `${currency}${amount.toFixed(2)}`;
};

/**
 * Format duration in minutes to readable string
 * @param {number} minutes - Duration in minutes
 * @returns {string} - Formatted duration string
 */
export const formatDuration = (minutes) => {
  if (!minutes) return '0 minutes';
  
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  
  if (hours === 0) return `${mins} minute${mins !== 1 ? 's' : ''}`;
  if (mins === 0) return `${hours} hour${hours !== 1 ? 's' : ''}`;
  return `${hours} hour${hours !== 1 ? 's' : ''} ${mins} minute${mins !== 1 ? 's' : ''}`;
};
