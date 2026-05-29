/**
 * Recommendation engine for Meeting Cost Calculator
 * Analyzes meeting cost and agenda to provide smart recommendations
 */

/**
 * Analyze agenda and calculate recommendation score
 * @param {string} agenda - Meeting agenda
 * @param {number} totalCost - Total meeting cost
 * @param {number} duration - Meeting duration in minutes
 * @param {number} participantCount - Number of participants
 * @returns {Object} - Recommendation object with score, message, and type
 */
export const analyzeMeeting = (agenda, totalCost, duration, participantCount) => {
  let score = 5; // Base score out of 10
  const warnings = [];
  const suggestions = [];
  
  const agendaLower = agenda.toLowerCase();
  const agendaLength = agenda.trim().length;
  
  // Rule 1: Short agenda with high cost
  if (agendaLength < 10 && totalCost > 1000) {
    score -= 2;
    warnings.push('Agenda is too brief for this cost');
  }
  
  // Rule 2: Priority keywords
  const priorityKeywords = ['urgent', 'production', 'client', 'incident', 'critical', 'emergency'];
  const hasPriorityKeyword = priorityKeywords.some(keyword => agendaLower.includes(keyword));
  
  if (hasPriorityKeyword) {
    score += 2;
    suggestions.push('High priority meeting detected');
  }
  
  // Rule 3: Long meeting duration
  if (duration > 90) {
    score -= 1;
    suggestions.push('Consider breaking into shorter sessions');
  }
  
  // Rule 4: High cost warning
  if (totalCost > 5000) {
    score -= 1;
    warnings.push('High-cost meeting - ensure value');
  }
  
  // Rule 5: Very high cost
  if (totalCost > 10000) {
    score -= 2;
    warnings.push('Very expensive meeting - reconsider necessity');
  }
  
  // Rule 6: Many participants
  if (participantCount > 10) {
    score -= 1;
    suggestions.push('Large group - consider if all attendees are necessary');
  }
  
  // Rule 7: Quick alignment
  if (duration <= 30 && totalCost <= 500) {
    score += 1;
  }
  
  // Rule 8: Good agenda length
  if (agendaLength >= 20 && agendaLength <= 100) {
    score += 1;
  }
  
  // Rule 9: Async keywords
  const asyncKeywords = ['update', 'status', 'report', 'information', 'fyi'];
  const hasAsyncKeyword = asyncKeywords.some(keyword => agendaLower.includes(keyword));
  
  if (hasAsyncKeyword && duration > 30) {
    suggestions.push('Consider async communication for updates');
  }
  
  // Clamp score between 1 and 10
  score = Math.max(1, Math.min(10, score));
  
  // Generate recommendation based on score
  const recommendation = generateRecommendation(score, warnings, suggestions);
  
  return {
    score,
    message: recommendation.message,
    type: recommendation.type,
    warnings,
    suggestions,
  };
};

/**
 * Generate recommendation message based on score
 * @param {number} score - Score from 1-10
 * @param {Array} warnings - Array of warning messages
 * @param {Array} suggestions - Array of suggestion messages
 * @returns {Object} - Recommendation object
 */
const generateRecommendation = (score, warnings, suggestions) => {
  if (warnings.length > 0) {
    return {
      message: warnings[0],
      type: 'warning',
    };
  }
  
  if (score >= 8) {
    return {
      message: 'Looks worth it - well-structured meeting',
      type: 'success',
    };
  }
  
  if (score >= 6) {
    return {
      message: 'Good for quick alignment',
      type: 'info',
    };
  }
  
  if (score >= 4) {
    return {
      message: suggestions.length > 0 ? suggestions[0] : 'Consider if this meeting is necessary',
      type: 'info',
    };
  }
  
  if (score >= 2) {
    return {
      message: 'Too expensive for unclear agenda',
      type: 'warning',
    };
  }
  
  return {
    message: 'Consider async communication instead',
    type: 'error',
  };
};

/**
 * Simulate async analysis with loading delay
 * @param {string} agenda - Meeting agenda
 * @param {number} totalCost - Total meeting cost
 * @param {number} duration - Meeting duration in minutes
 * @param {number} participantCount - Number of participants
 * @param {Function} callback - Callback function with result
 * @param {number} delay - Delay in milliseconds (default: 800)
 */
export const analyzeMeetingAsync = (
  agenda,
  totalCost,
  duration,
  participantCount,
  callback,
  delay = 800
) => {
  setTimeout(() => {
    const result = analyzeMeeting(agenda, totalCost, duration, participantCount);
    callback(result);
  }, delay);
};
