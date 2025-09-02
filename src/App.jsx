import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Calendar, Clock, MapPin, X } from 'lucide-react';
import './App.css';

const MinimalCalendar = () => {
  const [currentView, setCurrentView] = useState('daily');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showCreateEvent, setShowCreateEvent] = useState(false);

  const events = {
    '2025-09-01': [
      { id: 1, title: 'Team Meeting', time: '10:00', duration: '1h', color: '#6366f1' },
      { id: 2, title: 'Lunch with Sarah', time: '13:00', duration: '1h', color: '#10b981' }
    ],
    '2025-09-02': [
      { id: 3, title: 'Project Review', time: '09:00', duration: '2h', color: '#f59e0b' }
    ],
    '2025-09-03': [
      { id: 4, title: 'Doctor Appointment', time: '15:00', duration: '30m', color: '#ef4444' }
    ]
  };

  const formatDate = (date) => {
    return date.toISOString().split('T')[0];
  };

  const formatDisplayDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getWeekDays = (date) => {
    const week = [];
    const startOfWeek = new Date(date);
    startOfWeek.setDate(date.getDate() - date.getDay());
    
    for (let i = 0; i < 7; i++) {
      const day = new Date(startOfWeek);
      day.setDate(startOfWeek.getDate() + i);
      week.push(day);
    }
    return week;
  };

  const DailyView = () => {
    const dateKey = formatDate(selectedDate);
    const todayEvents = events[dateKey] || [];

    return (
      <div className="daily-view">
        <div className="header">
          <button 
            onClick={() => {
              const newDate = new Date(selectedDate);
              newDate.setDate(selectedDate.getDate() - 1);
              setSelectedDate(newDate);
            }}
            className="nav-btn"
          >
            <ChevronLeft size={20} />
          </button>
          
          <div className="date-display">
            <h2 className="date-title">
              {formatDisplayDate(selectedDate)}
            </h2>
            <button 
              onClick={() => setCurrentView('weekly')}
              className="view-switch"
            >
              Switch to Week View
            </button>
          </div>
          
          <button 
            onClick={() => {
              const newDate = new Date(selectedDate);
              newDate.setDate(selectedDate.getDate() + 1);
              setSelectedDate(newDate);
            }}
            className="nav-btn"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="events-container">
          {todayEvents.length === 0 ? (
            <div className="empty-state">
              <Calendar size={48} className="empty-icon" />
              <p className="empty-title">No events today</p>
              <p className="empty-subtitle">Tap + to add your first event</p>
            </div>
          ) : (
            todayEvents.map(event => (
              <div key={event.id} className="event-card">
                <div className="event-content">
                  <div 
                    className="event-color"
                    style={{ backgroundColor: event.color }}
                  ></div>
                  <div className="event-details">
                    <h3 className="event-title">{event.title}</h3>
                    <div className="event-time">
                      <Clock size={14} />
                      <span>{event.time} • {event.duration}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="add-btn-container">
          <button 
            onClick={() => setShowCreateEvent(true)}
            className="add-btn"
          >
            <Plus size={20} />
            <span>Add Event</span>
          </button>
        </div>
      </div>
    );
  };

  const WeeklyView = () => {
    const weekDays = getWeekDays(selectedDate);

    return (
      <div className="weekly-view">
        <div className="header">
          <button 
            onClick={() => {
              const newDate = new Date(selectedDate);
              newDate.setDate(selectedDate.getDate() - 7);
              setSelectedDate(newDate);
            }}
            className="nav-btn"
          >
            <ChevronLeft size={20} />
          </button>
          
          <div className="date-display">
            <h2 className="date-title">
              {selectedDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </h2>
            <button 
              onClick={() => setCurrentView('daily')}
              className="view-switch"
            >
              Switch to Day View
            </button>
          </div>
          
          <button 
            onClick={() => {
              const newDate = new Date(selectedDate);
              newDate.setDate(selectedDate.getDate() + 7);
              setSelectedDate(newDate);
            }}
            className="nav-btn"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="week-container">
          <div className="week-header">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="day-label">{day}</div>
            ))}
          </div>
          
          <div className="week-grid">
            {weekDays.map((day, index) => {
              const dateKey = formatDate(day);
              const dayEvents = events[dateKey] || [];
              const isToday = formatDate(day) === formatDate(new Date());
              const isSelected = formatDate(day) === formatDate(selectedDate);
              
              return (
                <button
                  key={index}
                  onClick={() => {
                    setSelectedDate(day);
                    setCurrentView('daily');
                  }}
                  className={`day-cell ${isSelected ? 'selected' : ''} ${isToday ? 'today' : ''}`}
                >
                  <div className="day-number">{day.getDate()}</div>
                  {dayEvents.length > 0 && <div className="event-dot"></div>}
                </button>
              );
            })}
          </div>
        </div>

        <div className="add-btn-container">
          <button 
            onClick={() => setShowCreateEvent(true)}
            className="add-btn"
          >
            <Plus size={20} />
            <span>Add Event</span>
          </button>
        </div>
      </div>
    );
  };

  const CreateEventView = () => {
    const [eventTitle, setEventTitle] = useState('');
    const [eventTime, setEventTime] = useState('');
    const [eventLocation, setEventLocation] = useState('');

    return (
      <div className="create-view">
        <div className="header">
          <button 
            onClick={() => setShowCreateEvent(false)}
            className="nav-btn"
          >
            <X size={20} />
          </button>
          
          <h2 className="date-title">New Event</h2>
          
          <button 
            onClick={() => setShowCreateEvent(false)}
            className="save-btn"
          >
            Save
          </button>
        </div>

        <div className="form-container">
          <div className="form-field">
            <label>Event Title</label>
            <input
              type="text"
              value={eventTitle}
              onChange={(e) => setEventTitle(e.target.value)}
              placeholder="What's happening?"
              className="text-input"
            />
          </div>

          <div className="form-field">
            <label>Date & Time</label>
            <div className="datetime-container">
              <div className="datetime-row">
                <Calendar size={20} />
                <span>{formatDisplayDate(selectedDate)}</span>
              </div>
              <div className="datetime-row">
                <Clock size={20} />
                <input
                  type="time"
                  value={eventTime}
                  onChange={(e) => setEventTime(e.target.value)}
                  className="time-input"
                />
              </div>
            </div>
          </div>

          <div className="form-field">
            <label>Location (Optional)</label>
            <div className="location-input">
              <MapPin size={20} />
              <input
                type="text"
                value={eventLocation}
                onChange={(e) => setEventLocation(e.target.value)}
                placeholder="Add location"
              />
            </div>
          </div>

          <div className="form-field">
            <label>Color</label>
            <div className="color-picker">
              {['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'].map(color => (
                <button
                  key={color}
                  className="color-btn"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="app-container">
      <div className="status-bar">
        <span>9:41</span>
        <span>Under 25 App</span>
        <span>100%</span>
      </div>

      <div className="logo-container">
        <div className="logo">
          <svg width="32" height="32" viewBox="0 0 100 100">
            <path d="M50 10 L80 30 L80 70 L50 90 L20 70 L20 30 Z" fill="white" />
            <text x="50" y="35" textAnchor="middle" fontSize="12" fontWeight="bold" fill="black">UNDER</text>
            <text x="50" y="65" textAnchor="middle" fontSize="20" fontWeight="bold" fill="black">25</text>
            <text x="85" y="25" fontSize="8" fill="white">™</text>
          </svg>
        </div>
      </div>

      <div className="app-header">
        <h1>Calendar</h1>
        <p>Clean. Simple. Focused.</p>
      </div>

      <div className="main-content">
        {showCreateEvent ? (
          <CreateEventView />
        ) : currentView === 'daily' ? (
          <DailyView />
        ) : (
          <WeeklyView />
        )}
      </div>

      <div className="improvements-banner">
        <h3>✨ What Makes This Better:</h3>
        <ul>
          <li>• One view at a time - no visual clutter</li>
          <li>• Large, readable text and generous spacing</li>
          <li>• Minimal color palette - only event colors matter</li>
          <li>• Simple navigation with clear visual hierarchy</li>
          <li>• Focus on today's events, not overwhelming grids</li>
        </ul>
      </div>

      <div className="username-display">
        <p>Designed by: <strong>e/tauhiiid</strong></p>
      </div>
    </div>
  );
};

export default MinimalCalendar;