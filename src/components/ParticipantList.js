/**
 * ParticipantList Component
 * Displays list of added participants with cost breakdown
 */

import React from 'react';
import { calculateParticipantCost, formatCurrency } from '../utils/calculations';
import '../styles/ParticipantList.css';

const ParticipantList = ({ participants, onRemoveParticipant, duration, currency }) => {
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  if (participants.length === 0) {
    return (
      <div className="participant-list">
        <div className="empty-participants">
          <div className="empty-participants-icon">👥</div>
          <p className="empty-state-text">No participants added yet</p>
          <p className="empty-state-subtext">Add team members to calculate meeting cost</p>
        </div>
      </div>
    );
  }

  return (
    <div className="participant-list">
      <div className="participant-list-header">
        <h3 className="participant-list-title">Participants</h3>
        <span className="participant-count">{participants.length}</span>
      </div>
      
      {participants.map((participant) => {
        const participantCost = calculateParticipantCost(
          participant.hourlyCost,
          duration
        );
        
        return (
          <div key={participant.id} className="participant-item">
            <div className="participant-info">
              <div className="participant-avatar">
                {getInitials(participant.name)}
              </div>
              <div className="participant-details">
                <div className="participant-name">{participant.name}</div>
                <div className="participant-cost">
                  {formatCurrency(participant.hourlyCost, currency)}/hr
                </div>
                {duration > 0 && (
                  <div className="participant-cost-breakdown">
                    Meeting cost: {formatCurrency(participantCost, currency)}
                  </div>
                )}
              </div>
            </div>
            <div className="participant-actions">
              <button
                className="btn btn-danger btn-sm btn-icon"
                onClick={() => onRemoveParticipant(participant.id)}
                aria-label="Remove participant"
              >
                ✕
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ParticipantList;
