/**
 * Validation utility functions for Meeting Cost Calculator
 * Handles form validation and input sanitization
 */

/**
 * Validate participant name
 * @param {string} name - Participant name
 * @returns {Object} - Validation result with isValid and error message
 */
export const validateName = (name) => {
  if (!name || name.trim() === '') {
    return { isValid: false, error: 'Name is required' };
  }
  if (name.trim().length < 2) {
    return { isValid: false, error: 'Name must be at least 2 characters' };
  }
  return { isValid: true, error: '' };
};

/**
 * Validate hourly cost
 * @param {number|string} cost - Hourly cost
 * @returns {Object} - Validation result with isValid and error message
 */
export const validateHourlyCost = (cost) => {
  if (cost === null || cost === undefined || cost === '') {
    return { isValid: false, error: 'Hourly cost is required' };
  }
  
  const numericCost = parseFloat(cost);
  
  if (isNaN(numericCost)) {
    return { isValid: false, error: 'Hourly cost must be a number' };
  }
  
  if (numericCost < 0) {
    return { isValid: false, error: 'Hourly cost cannot be negative' };
  }
  
  if (numericCost > 10000) {
    return { isValid: false, error: 'Hourly cost seems too high' };
  }
  
  return { isValid: true, error: '' };
};

/**
 * Validate meeting duration
 * @param {number|string} duration - Duration in minutes
 * @returns {Object} - Validation result with isValid and error message
 */
export const validateDuration = (duration) => {
  if (duration === null || duration === undefined || duration === '') {
    return { isValid: false, error: 'Duration is required' };
  }
  
  const numericDuration = parseFloat(duration);
  
  if (isNaN(numericDuration)) {
    return { isValid: false, error: 'Duration must be a number' };
  }
  
  if (numericDuration <= 0) {
    return { isValid: false, error: 'Duration must be greater than 0' };
  }
  
  if (numericDuration > 480) {
    return { isValid: false, error: 'Duration cannot exceed 8 hours' };
  }
  
  return { isValid: true, error: '' };
};

/**
 * Validate meeting agenda
 * @param {string} agenda - Meeting agenda
 * @returns {Object} - Validation result with isValid and error message
 */
export const validateAgenda = (agenda) => {
  if (!agenda || agenda.trim() === '') {
    return { isValid: false, error: 'Agenda is required' };
  }
  
  if (agenda.trim().length < 5) {
    return { isValid: false, error: 'Agenda must be at least 5 characters' };
  }
  
  if (agenda.trim().length > 500) {
    return { isValid: false, error: 'Agenda is too long (max 500 characters)' };
  }
  
  return { isValid: true, error: '' };
};

/**
 * Sanitize input string
 * @param {string} input - Input to sanitize
 * @returns {string} - Sanitized string
 */
export const sanitizeInput = (input) => {
  if (!input) return '';
  return input.trim();
};
