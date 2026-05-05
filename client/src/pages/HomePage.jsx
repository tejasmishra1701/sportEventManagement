import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import EventCard from '../components/EventCard';
import { getAllEvents } from '../services/eventService';

function HomePage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        setError('');
        const data = await getAllEvents();
        setEvents(data);
      } catch (err) {
        setError(err.message || 'Failed to load events. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  return (
    <div className="container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Sports Events</h1>
          <p className="page-subtitle">
            {loading
              ? 'Loading events…'
              : error
              ? 'Could not load events'
              : `${events.length} event${events.length !== 1 ? 's' : ''} scheduled`}
          </p>
        </div>
        <button
          id="create-event-btn"
          className="btn btn-primary btn-lg"
          onClick={() => navigate('/create')}
        >
          + Create New Event
        </button>
      </div>

      {loading && (
        <div className="state-container">
          <div className="spinner" role="status" aria-label="Loading events" />
          <p className="state-message">Fetching events from server…</p>
        </div>
      )}

      {!loading && error && (
        <div className="state-container">
          <div className="state-icon">⚠️</div>
          <h2 className="state-title">Something went wrong</h2>
          <p className="state-message">{error}</p>
          <button
            className="btn btn-primary"
            onClick={() => window.location.reload()}
          >
            Retry
          </button>
        </div>
      )}

      {!loading && !error && events.length === 0 && (
        <div className="state-container">
          <div className="state-icon">🏟️</div>
          <h2 className="state-title">No Events Found</h2>
          <p className="state-message">
            There are no sports events scheduled yet. Be the first to create one!
          </p>
          <button
            className="btn btn-primary"
            onClick={() => navigate('/create')}
          >
            Create Your First Event
          </button>
        </div>
      )}

      {!loading && !error && events.length > 0 && (
        <div className="events-grid">
          {events.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
}

export default HomePage;
