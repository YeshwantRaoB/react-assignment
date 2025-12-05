import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Users, CheckCircle, Circle } from 'lucide-react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns';
import './Events.css';

const Events = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [view, setView] = useState('calendar'); // 'calendar' or 'list'

  const events = [
    {
      id: 1,
      title: 'Midterm Exam - CS 401',
      date: new Date(2024, 11, 15),
      time: '10:00 AM - 12:00 PM',
      location: 'Room 201, Tech Building',
      type: 'exam',
      attendees: 45,
      rsvp: true
    },
    {
      id: 2,
      title: 'Computer Science Club Meeting',
      date: new Date(2024, 11, 16),
      time: '6:00 PM - 8:00 PM',
      location: 'Student Center Room 305',
      type: 'club',
      attendees: 28,
      rsvp: false
    },
    {
      id: 3,
      title: 'Career Fair 2024',
      date: new Date(2024, 11, 18),
      time: '9:00 AM - 4:00 PM',
      location: 'Main Auditorium',
      type: 'career',
      attendees: 200,
      rsvp: true
    },
    {
      id: 4,
      title: 'Final Project Presentation',
      date: new Date(2024, 11, 20),
      time: '2:00 PM - 5:00 PM',
      location: 'Lab 102',
      type: 'academic',
      attendees: 15,
      rsvp: false
    },
    {
      id: 5,
      title: 'Winter Break Social',
      date: new Date(2024, 11, 22),
      time: '7:00 PM - 11:00 PM',
      location: 'Campus Quad',
      type: 'social',
      attendees: 150,
      rsvp: true
    }
  ];

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calendarDays = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const getEventsForDate = (date) => {
    return events.filter(event => isSameDay(event.date, date));
  };

  const getEventTypeColor = (type) => {
    const colors = {
      exam: '#ef4444',
      club: '#3b82f6',
      career: '#10b981',
      academic: '#f59e0b',
      social: '#8b5cf6'
    };
    return colors[type] || '#6b7280';
  };

  const toggleRSVP = (eventId) => {
    // In a real app, this would update the backend
    console.log('Toggling RSVP for event:', eventId);
  };

  const selectedDateEvents = getEventsForDate(selectedDate);

  return (
    <div className="events">
      <motion.div
        className="events-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1>Events & Calendar</h1>
        <p>Stay organized with your academic and social events</p>

        <div className="view-toggle">
          <button
            className={view === 'calendar' ? 'active' : ''}
            onClick={() => setView('calendar')}
          >
            <Calendar size={18} />
            Calendar
          </button>
          <button
            className={view === 'list' ? 'active' : ''}
            onClick={() => setView('list')}
          >
            <Users size={18} />
            List
          </button>
        </div>
      </motion.div>

      {view === 'calendar' ? (
        <div className="calendar-view">
          <motion.div
            className="calendar-container"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="calendar-header">
              <button
                className="nav-btn"
                onClick={() => setCurrentDate(subMonths(currentDate, 1))}
              >
                ‹
              </button>
              <h2>{format(currentDate, 'MMMM yyyy')}</h2>
              <button
                className="nav-btn"
                onClick={() => setCurrentDate(addMonths(currentDate, 1))}
              >
                ›
              </button>
            </div>

            <div className="calendar-grid">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="calendar-day-header">
                  {day}
                </div>
              ))}

              {calendarDays.map(day => {
                const dayEvents = getEventsForDate(day);
                const isSelected = isSameDay(day, selectedDate);
                const isCurrentMonth = isSameMonth(day, currentDate);

                return (
                  <div
                    key={day.toISOString()}
                    className={`calendar-day ${isSelected ? 'selected' : ''} ${!isCurrentMonth ? 'other-month' : ''}`}
                    onClick={() => setSelectedDate(day)}
                  >
                    <span className="day-number">{format(day, 'd')}</span>
                    {dayEvents.length > 0 && (
                      <div className="day-events">
                        {dayEvents.slice(0, 2).map(event => (
                          <div
                            key={event.id}
                            className="day-event-dot"
                            style={{ backgroundColor: getEventTypeColor(event.type) }}
                          />
                        ))}
                        {dayEvents.length > 2 && (
                          <span className="more-events">+{dayEvents.length - 2}</span>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            className="events-sidebar"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3>{format(selectedDate, 'MMMM d, yyyy')}</h3>
            {selectedDateEvents.length > 0 ? (
              <div className="selected-events">
                {selectedDateEvents.map(event => (
                  <div key={event.id} className="event-card">
                    <div className="event-header">
                      <h4>{event.title}</h4>
                      <div
                        className="event-type-indicator"
                        style={{ backgroundColor: getEventTypeColor(event.type) }}
                      />
                    </div>
                    <div className="event-details">
                      <div className="event-detail">
                        <Clock size={16} />
                        <span>{event.time}</span>
                      </div>
                      <div className="event-detail">
                        <MapPin size={16} />
                        <span>{event.location}</span>
                      </div>
                      <div className="event-detail">
                        <Users size={16} />
                        <span>{event.attendees} attending</span>
                      </div>
                    </div>
                    <button
                      className={`rsvp-btn ${event.rsvp ? 'rsvp-yes' : 'rsvp-no'}`}
                      onClick={() => toggleRSVP(event.id)}
                    >
                      {event.rsvp ? <CheckCircle size={16} /> : <Circle size={16} />}
                      {event.rsvp ? 'Going' : 'RSVP'}
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="no-events">No events scheduled for this date.</p>
            )}
          </motion.div>
        </div>
      ) : (
        <motion.div
          className="list-view"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {events.map((event, index) => (
            <motion.div
              key={event.id}
              className="event-list-item"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <div className="event-list-content">
                <div className="event-list-header">
                  <h3>{event.title}</h3>
                  <div
                    className="event-type-badge"
                    style={{ backgroundColor: getEventTypeColor(event.type) }}
                  >
                    {event.type}
                  </div>
                </div>
                <div className="event-list-details">
                  <div className="event-list-detail">
                    <Calendar size={16} />
                    <span>{format(event.date, 'MMM d, yyyy')}</span>
                  </div>
                  <div className="event-list-detail">
                    <Clock size={16} />
                    <span>{event.time}</span>
                  </div>
                  <div className="event-list-detail">
                    <MapPin size={16} />
                    <span>{event.location}</span>
                  </div>
                  <div className="event-list-detail">
                    <Users size={16} />
                    <span>{event.attendees} attending</span>
                  </div>
                </div>
              </div>
              <button
                className={`rsvp-btn ${event.rsvp ? 'rsvp-yes' : 'rsvp-no'}`}
                onClick={() => toggleRSVP(event.id)}
              >
                {event.rsvp ? <CheckCircle size={16} /> : <Circle size={16} />}
                {event.rsvp ? 'Going' : 'RSVP'}
              </button>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
};

export default Events;