/**
 * Main App Component - Meeting Cost Calculator
 * A modern React application to calculate and analyze meeting costs
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ParticipantForm from './components/ParticipantForm';
import ParticipantList from './components/ParticipantList';
import MeetingSummary from './components/MeetingSummary';
import RecommendationCard from './components/RecommendationCard';
import SavedMeetings from './components/SavedMeetings';
import ParticipantSearchResults from './components/ParticipantSearchResults';
import { saveMeeting as saveMeetingAPI } from './utils/api';
import { analyzeMeeting } from './utils/recommendation';
import './styles/App.css';

function App() {
  // State management
  const [participants, setParticipants] = useState([]);
  const [duration, setDuration] = useState('');
  const [agenda, setAgenda] = useState('');
  const [currency, setCurrency] = useState('$');
  const [theme, setTheme] = useState('light');
  const [savedMeetingsKey, setSavedMeetingsKey] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredParticipants, setFilteredParticipants] = useState([]);

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('meeting-calculator-theme');
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.setAttribute('data-theme', savedTheme);
    }
  }, []);

  // Toggle theme
  const handleThemeToggle = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('meeting-calculator-theme', newTheme);
  };

  // Handle participant search
  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim() === '') {
      setFilteredParticipants([]);
    } else {
      const filtered = participants.filter(participant =>
        participant.name.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredParticipants(filtered);
    }
  };

  // Add participant
  const handleAddParticipant = (participant) => {
    setParticipants([...participants, participant]);
  };

  // Remove participant
  const handleRemoveParticipant = (participantId) => {
    setParticipants(participants.filter(p => p.id !== participantId));
  };

  // Save meeting
  const handleSaveMeeting = async (meetingData) => {
    const recommendation = analyzeMeeting(
      agenda,
      meetingData.totalCost,
      duration,
      participants.length
    );
    
    const success = await saveMeetingAPI({
      ...meetingData,
      recommendation,
      currency
    });
    
    if (success) {
      setSavedMeetingsKey(prev => prev + 1);
      alert('Meeting saved successfully!');
      
      // Optional: Reset form after saving
      // setParticipants([]);
      // setDuration('');
      // setAgenda('');
    } else {
      alert('Failed to save meeting. Please try again.');
    }
  };

  // Calculate total cost for recommendation
  const totalCost = participants.length > 0 && duration
    ? participants.reduce((sum, p) => sum + p.hourlyCost, 0) * (duration / 60)
    : 0;

  return (
    <div className="app">
      <div className="container">
        <Header theme={theme} onThemeToggle={handleThemeToggle} onSearch={handleSearch} />
        
        {/* Search Results */}
        <ParticipantSearchResults
          participants={filteredParticipants}
          searchQuery={searchQuery}
          duration={parseFloat(duration) || 0}
          currency={currency}
        />
        
        <div className="grid grid-2">
          {/* Left Column - Input Forms */}
          <div className="left-column">
            <div className="glass-card">
              <h2 style={{ marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
                Add Participants
              </h2>
              <ParticipantForm
                onAddParticipant={handleAddParticipant}
                onSetDuration={setDuration}
                onSetAgenda={setAgenda}
                currency={currency}
                duration={duration}
              />
              
              <ParticipantList
                participants={participants}
                onRemoveParticipant={handleRemoveParticipant}
                duration={parseFloat(duration) || 0}
                currency={currency}
              />
            </div>
          </div>

          {/* Right Column - Summary & Recommendations */}
          <div className="right-column">
            <RecommendationCard
              agenda={agenda}
              totalCost={totalCost}
              duration={parseFloat(duration) || 0}
              participantCount={participants.length}
            />
            
            <MeetingSummary
              participants={participants}
              duration={parseFloat(duration) || 0}
              currency={currency}
              onSaveMeeting={handleSaveMeeting}
              agenda={agenda}
            />
          </div>
        </div>

        {/* Saved Meetings Section */}
        <div className="glass-card" style={{ marginTop: '2rem' }}>
          <SavedMeetings 
            key={savedMeetingsKey}
            currency={currency}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
