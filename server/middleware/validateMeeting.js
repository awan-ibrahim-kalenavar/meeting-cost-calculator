/**
 * Meeting Validation Middleware
 */

const validateMeeting = (req, res, next) => {
  const { participants, duration, agenda, totalCost, yearlyCost } = req.body;

  // Validate participants
  if (!participants || !Array.isArray(participants) || participants.length === 0) {
    return res.status(400).json({
      success: false,
      error: 'Participants array is required and must not be empty'
    });
  }

  // Validate each participant
  for (const participant of participants) {
    if (!participant.name || typeof participant.name !== 'string' || participant.name.trim().length < 2) {
      return res.status(400).json({
        success: false,
        error: 'Each participant must have a valid name (min 2 characters)'
      });
    }

    if (participant.hourlyCost === undefined || participant.hourlyCost === null || isNaN(participant.hourlyCost) || participant.hourlyCost < 0) {
      return res.status(400).json({
        success: false,
        error: 'Each participant must have a valid hourly cost (non-negative number)'
      });
    }
  }

  // Validate duration
  if (!duration || isNaN(duration) || duration <= 0 || duration > 480) {
    return res.status(400).json({
      success: false,
      error: 'Duration must be a positive number between 1 and 480 minutes'
    });
  }

  // Validate agenda
  if (!agenda || typeof agenda !== 'string' || agenda.trim().length < 5 || agenda.trim().length > 500) {
    return res.status(400).json({
      success: false,
      error: 'Agenda must be between 5 and 500 characters'
    });
  }

  // Validate costs
  if (totalCost === undefined || totalCost === null || isNaN(totalCost) || totalCost < 0) {
    return res.status(400).json({
      success: false,
      error: 'Total cost must be a valid non-negative number'
    });
  }

  if (yearlyCost === undefined || yearlyCost === null || isNaN(yearlyCost) || yearlyCost < 0) {
    return res.status(400).json({
      success: false,
      error: 'Yearly cost must be a valid non-negative number'
    });
  }

  next();
};

module.exports = validateMeeting;
