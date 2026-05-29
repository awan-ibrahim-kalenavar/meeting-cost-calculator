/**
 * MeetingSummary Component
 * Displays total cost, duration, and cost breakdown
 */

import React from 'react';
import { 
  calculateTotalCost, 
  calculateYearlyCost, 
  formatCurrency, 
  formatDuration 
} from '../utils/calculations';
import '../styles/MeetingSummary.css';

const MeetingSummary = ({ 
  participants, 
  duration, 
  currency, 
  onSaveMeeting,
  agenda 
}) => {
  const totalCost = calculateTotalCost(participants, duration);
  const yearlyCost = calculateYearlyCost(totalCost);
  const totalHourlyRate = participants.reduce(
    (sum, p) => sum + (p.hourlyCost || 0),
    0
  );

  if (participants.length === 0 || !duration) {
    return null;
  }

  return (
    <div className="meeting-summary">
      <div className="summary-header">
        <h2 className="summary-title">Meeting Summary</h2>
        <p className="summary-subtitle">Cost breakdown for this meeting</p>
      </div>

      <div className="total-cost-display">
        <div className="cost-label">Total Meeting Cost</div>
        <div className="cost-value">{formatCurrency(totalCost, currency)}</div>
      </div>

      <div className="cost-details">
        <div className="cost-detail-item">
          <div className="cost-detail-label">Duration</div>
          <div className="cost-detail-value">{formatDuration(duration)}</div>
        </div>
        <div className="cost-detail-item">
          <div className="cost-detail-label">Participants</div>
          <div className="cost-detail-value">{participants.length}</div>
        </div>
        <div className="cost-detail-item">
          <div className="cost-detail-label">Total Hourly Rate</div>
          <div className="cost-detail-value">
            {formatCurrency(totalHourlyRate, currency)}/hr
          </div>
        </div>
        <div className="cost-detail-item">
          <div className="cost-detail-label">Avg Cost Per Person</div>
          <div className="cost-detail-value">
            {formatCurrency(totalCost / participants.length, currency)}
          </div>
        </div>
      </div>

      <div className="cost-breakdown">
        <h4 className="breakdown-title">Cost Breakdown by Participant</h4>
        {participants.map((participant, index) => {
          const participantCost = (participant.hourlyCost * duration) / 60;
          return (
            <div key={participant.id} className="breakdown-item">
              <span className="breakdown-name">{participant.name}</span>
              <span className="breakdown-cost">
                {formatCurrency(participantCost, currency)}
              </span>
            </div>
          );
        })}
      </div>

      <div className="yearly-cost">
        <div className="yearly-cost-label">
          If this meeting recurs weekly (52 weeks)
        </div>
        <div className="yearly-cost-value">
          {formatCurrency(yearlyCost, currency)}/year
        </div>
      </div>

      <div className="summary-actions">
        <button 
          className="btn btn-primary"
          onClick={() => onSaveMeeting({
            participants,
            duration,
            totalCost,
            yearlyCost,
            agenda
          })}
          disabled={!agenda}
        >
          💾 Save Meeting
        </button>
      </div>
    </div>
  );
};

export default MeetingSummary;
