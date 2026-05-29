/**
 * ParticipantSearchResults Component
 * Displays search results for participants
 */

import React from 'react';
import { formatCurrency } from '../utils/calculations';
import '../styles/ParticipantSearchResults.css';

const ParticipantSearchResults = ({ participants, searchQuery, duration, currency }) => {
  if (!searchQuery || participants.length === 0) {
    return null;
  }

  return (
    <div className="search-results glass-card">
      <h3 className="search-results-title">
        Search Results for "{searchQuery}"
        <span className="search-results-count">({participants.length} found)</span>
      </h3>
      
      <div className="search-results-list">
        {participants.map((participant) => (
          <div key={participant.id} className="search-result-item">
            <div className="search-result-info">
              <div className="search-result-avatar">
                {participant.name.charAt(0).toUpperCase()}
              </div>
              <div className="search-result-details">
                <h4 className="search-result-name">{participant.name}</h4>
                <p className="search-result-cost">
                  Hourly Rate: {formatCurrency(participant.hourlyCost, currency)}
                </p>
                {duration && (
                  <p className="search-result-meeting-cost">
                    Meeting Cost: {formatCurrency(participant.hourlyCost * (duration / 60), currency)}
                  </p>
                )}
              </div>
            </div>
            <div className="search-result-badge">
              Participant
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ParticipantSearchResults;
