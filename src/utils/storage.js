/**
 * LocalStorage utility functions for Meeting Cost Calculator
 * Handles saving, retrieving, and deleting meeting data
 */

const STORAGE_KEY = 'meeting_cost_calculator_data';

/**
 * Save a meeting to localStorage
 * @param {Object} meeting - Meeting object to save
 * @returns {boolean} - Success status
 */
export const saveMeeting = (meeting) => {
  try {
    const existingMeetings = getMeetings();
    const newMeeting = {
      ...meeting,
      id: Date.now(),
      savedAt: new Date().toISOString(),
    };
    existingMeetings.push(newMeeting);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existingMeetings));
    return true;
  } catch (error) {
    console.error('Error saving meeting:', error);
    return false;
  }
};

/**
 * Get all saved meetings from localStorage
 * @returns {Array} - Array of meeting objects
 */
export const getMeetings = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting meetings:', error);
    return [];
  }
};

/**
 * Delete a meeting by ID
 * @param {number} meetingId - ID of meeting to delete
 * @returns {boolean} - Success status
 */
export const deleteMeeting = (meetingId) => {
  try {
    const existingMeetings = getMeetings();
    const filteredMeetings = existingMeetings.filter(
      (meeting) => meeting.id !== meetingId
    );
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredMeetings));
    return true;
  } catch (error) {
    console.error('Error deleting meeting:', error);
    return false;
  }
};

/**
 * Clear all saved meetings
 * @returns {boolean} - Success status
 */
export const clearAllMeetings = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('Error clearing meetings:', error);
    return false;
  }
};
