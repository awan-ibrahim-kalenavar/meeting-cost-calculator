/**
 * Header Component
 * Displays app title, subtitle, theme toggle, and participant search
 */

import React, { useState } from 'react';
import ThemeToggle from './ThemeToggle';
import '../styles/Header.css';

const Header = ({ theme, onThemeToggle, onSearch }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearch(query);
  };

  return (
    <header className="header">
      <div className="header-content">
        <h1 className="header-title">Meeting Cost Calculator</h1>
        <p className="header-subtitle">
          Understand the true cost of your meetings before scheduling them
        </p>
      </div>
      <div className="header-actions">
        <div className="search-container">
          <input
            type="text"
            className="search-input"
            placeholder="Search participants..."
            value={searchQuery}
            onChange={handleSearchChange}
          />
          <span className="search-icon">🔍</span>
        </div>
        <ThemeToggle theme={theme} onToggle={onThemeToggle} />
      </div>
    </header>
  );
};

export default Header;
