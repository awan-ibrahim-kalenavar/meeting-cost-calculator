/**
 * ParticipantForm Component
 * Form to add participants and set meeting details
 */

import React, { useState } from 'react';
import { validateName, validateHourlyCost, validateDuration, validateAgenda, sanitizeInput } from '../utils/validation';
import '../styles/ParticipantForm.css';

const ParticipantForm = ({ 
  onAddParticipant, 
  onSetDuration, 
  onSetAgenda, 
  currency,
  duration 
}) => {
  const [name, setName] = useState('');
  const [hourlyCost, setHourlyCost] = useState('');
  const [errors, setErrors] = useState({});

  const handleNameChange = (e) => {
    const value = sanitizeInput(e.target.value);
    setName(value);
    if (value) {
      const validation = validateName(value);
      setErrors(prev => ({ ...prev, name: validation.error }));
    } else {
      setErrors(prev => ({ ...prev, name: '' }));
    }
  };

  const handleHourlyCostChange = (e) => {
    const value = e.target.value;
    setHourlyCost(value);
    if (value) {
      const validation = validateHourlyCost(value);
      setErrors(prev => ({ ...prev, hourlyCost: validation.error }));
    } else {
      setErrors(prev => ({ ...prev, hourlyCost: '' }));
    }
  };

  const handleDurationChange = (e) => {
    const value = e.target.value;
    onSetDuration(value);
    if (value) {
      const validation = validateDuration(value);
      setErrors(prev => ({ ...prev, duration: validation.error }));
    } else {
      setErrors(prev => ({ ...prev, duration: '' }));
    }
  };

  const handleAddParticipant = (e) => {
    e.preventDefault();
    
    // Validate all fields
    const nameValidation = validateName(name);
    const costValidation = validateHourlyCost(hourlyCost);
    
    const newErrors = {};
    if (!nameValidation.isValid) newErrors.name = nameValidation.error;
    if (!costValidation.isValid) newErrors.hourlyCost = costValidation.error;
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    // Add participant
    onAddParticipant({
      name: sanitizeInput(name),
      hourlyCost: parseFloat(hourlyCost),
      id: Date.now()
    });
    
    // Reset form
    setName('');
    setHourlyCost('');
    setErrors({});
  };

  const handleAgendaChange = (e) => {
    const value = sanitizeInput(e.target.value);
    onSetAgenda(value);
    if (value) {
      const validation = validateAgenda(value);
      setErrors(prev => ({ ...prev, agenda: validation.error }));
    } else {
      setErrors(prev => ({ ...prev, agenda: '' }));
    }
  };

  return (
    <div className="participant-form">
      <form onSubmit={handleAddParticipant}>
        <div className="form-row">
          <div className="input-group">
            <label htmlFor="participantName">Participant Name</label>
            <input
              type="text"
              id="participantName"
              className="form-input"
              placeholder="Enter name"
              value={name}
              onChange={handleNameChange}
            />
            {errors.name && <div className="form-error">⚠️ {errors.name}</div>}
          </div>
          
          <div className="input-group">
            <label htmlFor="hourlyCost">Hourly Cost</label>
            <div className="currency-input-wrapper">
              <span className="currency-symbol">{currency}</span>
              <input
                type="number"
                id="hourlyCost"
                className="form-input"
                placeholder="0.00"
                value={hourlyCost}
                onChange={handleHourlyCostChange}
                min="0"
                step="0.01"
              />
            </div>
            {errors.hourlyCost && <div className="form-error">⚠️ {errors.hourlyCost}</div>}
          </div>
          
          <button type="submit" className="btn btn-primary">
            + Add Participant
          </button>
        </div>
      </form>
      
      <div className="form-row-single" style={{ marginTop: '1.5rem' }}>
        <div className="input-group">
          <label htmlFor="duration">Meeting Duration</label>
          <div className="duration-input-wrapper">
            <input
              type="number"
              id="duration"
              className="form-input"
              placeholder="30"
              value={duration}
              onChange={handleDurationChange}
              min="1"
              max="480"
            />
            <span className="duration-unit">minutes</span>
          </div>
          {errors.duration && <div className="form-error">⚠️ {errors.duration}</div>}
        </div>
      </div>
      
      <div className="form-group" style={{ marginTop: '1.5rem' }}>
        <label htmlFor="agenda">Meeting Agenda</label>
        <textarea
          id="agenda"
          className="agenda-textarea"
          placeholder="Describe the purpose of this meeting..."
          onChange={handleAgendaChange}
          rows={3}
        />
        {errors.agenda && <div className="form-error">⚠️ {errors.agenda}</div>}
      </div>
    </div>
  );
};

export default ParticipantForm;
