/**
 * SavedMeetings Component
 * Displays history of saved meetings from localStorage
 */

import React, { useEffect, useState } from 'react';
import { getMeetings, deleteMeeting, clearAllMeetings } from '../utils/api';
import { formatCurrency, formatDuration } from '../utils/calculations';
import '../styles/SavedMeetings.css';

const SavedMeetings = ({ currency }) => {
  const [savedMeetings, setSavedMeetings] = useState([]);

  useEffect(() => {
    loadMeetings();
  }, []);

  const loadMeetings = async () => {
    try {
      const meetings = await getMeetings();
      if (Array.isArray(meetings)) {
        setSavedMeetings(meetings.sort((a, b) => new Date(b.savedAt) - new Date(a.savedAt)));
      } else {
        setSavedMeetings([]);
      }
    } catch (error) {
      console.error('Error loading meetings:', error);
      setSavedMeetings([]);
    }
  };

  const handleDeleteMeeting = async (meetingId) => {
    if (window.confirm('Are you sure you want to delete this meeting?')) {
      await deleteMeeting(meetingId);
      loadMeetings();
    }
  };

  const handleClearAll = async () => {
    if (window.confirm('Are you sure you want to delete all saved meetings?')) {
      await clearAllMeetings();
      loadMeetings();
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (savedMeetings.length === 0) {
    return (
      <div className="saved-meetings">
        <div className="saved-meetings-header">
          <h2 className="saved-meetings-title">Saved Meetings</h2>
          <span className="saved-meetings-count">0</span>
        </div>
        <div className="empty-saved">
          <div className="empty-saved-icon">📋</div>
          <p className="empty-saved-text">No saved meetings yet</p>
          <p className="empty-saved-subtext">
            Save meetings to track your meeting costs over time
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="saved-meetings">
      <div className="saved-meetings-header">
        <h2 className="saved-meetings-title">Saved Meetings</h2>
        <span className="saved-meetings-count">{savedMeetings.length}</span>
      </div>

      <div className="saved-meetings-list">
        {savedMeetings.map((meeting) => (
          <div key={meeting._id || meeting.id} className="saved-meeting-item">
            <div className="saved-meeting-header">
              <span className="saved-meeting-date">{formatDate(meeting.savedAt)}</span>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => handleDeleteMeeting(meeting._id || meeting.id)}
              >
                Delete
              </button>
            </div>
            
            <h4 className="saved-meeting-agenda">{meeting.agenda}</h4>
            
            <div className="saved-meeting-details">
              <div className="saved-meeting-detail">
                <span className="saved-meeting-detail-label">Duration</span>
                <span className="saved-meeting-detail-value">
                  {formatDuration(meeting.duration)}
                </span>
              </div>
              <div className="saved-meeting-detail">
                <span className="saved-meeting-detail-label">Participants</span>
                <span className="saved-meeting-detail-value">
                  {meeting.participants.length}
                </span>
              </div>
              <div className="saved-meeting-detail">
                <span className="saved-meeting-detail-label">Total Cost</span>
                <span className="saved-meeting-detail-value saved-meeting-cost">
                  {formatCurrency(meeting.totalCost, currency)}
                </span>
              </div>
            </div>

            {meeting.recommendation && (
              <div className="saved-meeting-recommendation">
                <span className="badge badge-info">
                  Score: {meeting.recommendation.score}/10
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      <button 
        className="btn btn-outline clear-all-button"
        onClick={handleClearAll}
      >
        Clear All Meetings
      </button>
    </div>
  );
};

export default SavedMeetings;
