/**
 * ThemeToggle Component
 * Toggles between light and dark mode
 */

import React from 'react';
import '../styles/ThemeToggle.css';

const ThemeToggle = ({ theme, onToggle }) => {
  return (
    <div className="theme-toggle-wrapper">
      <span className="theme-toggle-label">Theme</span>
      <button 
        className="theme-toggle" 
        onClick={onToggle}
        aria-label="Toggle theme"
      >
        <div className="theme-toggle-slider">
          <span className="theme-toggle-icon">
            {theme === 'light' ? '☀️' : '🌙'}
          </span>
        </div>
      </button>
    </div>
  );
};

export default ThemeToggle;
