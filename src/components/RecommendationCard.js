/**
 * RecommendationCard Component
 * Displays smart recommendations based on meeting analysis
 */

import React, { useState, useEffect } from 'react';
import { analyzeMeetingAsync } from '../utils/recommendation';
import '../styles/RecommendationCard.css';

const RecommendationCard = ({ agenda, totalCost, duration, participantCount }) => {
  const [recommendation, setRecommendation] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (agenda && totalCost > 0 && duration > 0) {
      setLoading(true);
      analyzeMeetingAsync(
        agenda,
        totalCost,
        duration,
        participantCount,
        (result) => {
          setRecommendation(result);
          setLoading(false);
        },
        800
      );
    } else {
      setRecommendation(null);
    }
  }, [agenda, totalCost, duration, participantCount]);

  if (!agenda || totalCost === 0 || duration === 0) {
    return null;
  }

  if (loading) {
    return (
      <div className="recommendation-card">
        <div className="loading-state">
          <div className="spinner"></div>
          <span className="loading-text">Analyzing meeting...</span>
        </div>
      </div>
    );
  }

  if (!recommendation) {
    return null;
  }

  return (
    <div className={`recommendation-card ${recommendation.type}`}>
      <div className="recommendation-header">
        <h3 className="recommendation-title">
          {recommendation.type === 'success' && '✅'}
          {recommendation.type === 'warning' && '⚠️'}
          {recommendation.type === 'error' && '❌'}
          {recommendation.type === 'info' && 'ℹ️'}
          Is This Meeting Worth It?
        </h3>
        <div className="recommendation-score">
          <div className="score-badge">{recommendation.score}/10</div>
          <span className="score-label">Score</span>
        </div>
      </div>

      <div className="recommendation-message">
        {recommendation.message}
      </div>

      {(recommendation.warnings.length > 0 || recommendation.suggestions.length > 0) && (
        <div className="recommendation-details">
          {recommendation.warnings.length > 0 && (
            <div className="recommendation-section">
              <h4 className="recommendation-section-title">Warnings</h4>
              <ul className="recommendation-list">
                {recommendation.warnings.map((warning, index) => (
                  <li key={index}>⚠️ {warning}</li>
                ))}
              </ul>
            </div>
          )}
          
          {recommendation.suggestions.length > 0 && (
            <div className="recommendation-section">
              <h4 className="recommendation-section-title">Suggestions</h4>
              <ul className="recommendation-list">
                {recommendation.suggestions.map((suggestion, index) => (
                  <li key={index}>💡 {suggestion}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default RecommendationCard;
