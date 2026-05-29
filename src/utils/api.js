/**
 * API Utility Functions
 * Handles communication with backend API
 */

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

/**
 * Get all meetings from API
 * @returns {Promise<Array>} - Array of meeting objects
 */
export const getMeetings = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/meetings`);
    const data = await response.json();
    
    if (data.success) {
      return data.data;
    }
    throw new Error(data.error || 'Failed to fetch meetings');
  } catch (error) {
    console.error('Error getting meetings:', error);
    // Fallback to localStorage if API fails
    const localData = localStorage.getItem('meeting_cost_calculator_data');
    return localData ? JSON.parse(localData) : [];
  }
};

/**
 * Save a meeting via API
 * @param {Object} meeting - Meeting object to save
 * @returns {Promise<Object>} - Saved meeting object
 */
export const saveMeeting = async (meeting) => {
  try {
    const response = await fetch(`${API_BASE_URL}/meetings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(meeting),
    });
    
    const data = await response.json();
    
    if (data.success) {
      // Also save to localStorage as backup
      const existingMeetings = await getMeetings();
      const newMeeting = {
        ...meeting,
        _id: data.data._id,
        savedAt: new Date().toISOString(),
      };
      existingMeetings.push(newMeeting);
      localStorage.setItem('meeting_cost_calculator_data', JSON.stringify(existingMeetings));
      
      return true;
    }
    throw new Error(data.error || 'Failed to save meeting');
  } catch (error) {
    console.error('Error saving meeting:', error);
    // Fallback to localStorage
    try {
      const existingMeetings = await getMeetings();
      const newMeeting = {
        ...meeting,
        id: Date.now(),
        savedAt: new Date().toISOString(),
      };
      existingMeetings.push(newMeeting);
      localStorage.setItem('meeting_cost_calculator_data', JSON.stringify(existingMeetings));
      return true;
    } catch (localError) {
      console.error('Error saving to localStorage:', localError);
      return false;
    }
  }
};

/**
 * Delete a meeting by ID via API
 * @param {string} meetingId - ID of meeting to delete
 * @returns {Promise<boolean>} - Success status
 */
export const deleteMeeting = async (meetingId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/meetings/${meetingId}`, {
      method: 'DELETE',
    });
    
    const data = await response.json();
    
    if (data.success) {
      // Also remove from localStorage
      const existingMeetings = await getMeetings();
      const filteredMeetings = existingMeetings.filter(
        (meeting) => meeting._id !== meetingId && meeting.id !== meetingId
      );
      localStorage.setItem('meeting_cost_calculator_data', JSON.stringify(filteredMeetings));
      
      return true;
    }
    throw new Error(data.error || 'Failed to delete meeting');
  } catch (error) {
    console.error('Error deleting meeting:', error);
    // Fallback to localStorage
    try {
      const existingMeetings = await getMeetings();
      const filteredMeetings = existingMeetings.filter(
        (meeting) => meeting._id !== meetingId && meeting.id !== meetingId
      );
      localStorage.setItem('meeting_cost_calculator_data', JSON.stringify(filteredMeetings));
      return true;
    } catch (localError) {
      console.error('Error deleting from localStorage:', localError);
      return false;
    }
  }
};

/**
 * Clear all meetings via API
 * @returns {Promise<boolean>} - Success status
 */
export const clearAllMeetings = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/meetings`, {
      method: 'DELETE',
    });
    
    const data = await response.json();
    
    if (data.success) {
      // Also clear localStorage
      localStorage.removeItem('meeting_cost_calculator_data');
      return true;
    }
    throw new Error(data.error || 'Failed to clear meetings');
  } catch (error) {
    console.error('Error clearing meetings:', error);
    // Fallback to localStorage
    try {
      localStorage.removeItem('meeting_cost_calculator_data');
      return true;
    } catch (localError) {
      console.error('Error clearing localStorage:', localError);
      return false;
    }
  }
};
