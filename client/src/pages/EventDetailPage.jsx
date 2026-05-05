import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { StatusBadge, formatDate } from '../components/EventCard';
import { getEventById, deleteEvent } from '../services/eventService';

const SPORT_ICONS = {
  Cricket: '🏏', Football: '⚽', Basketball: '🏀', Tennis: '🎾',
  Badminton: '🏸', Swimming: '🏊', Athletics: '🏃', Hockey: '🏑',
  Volleyball: '🏐', 'Table Tennis': '🏓', Wrestling: '🤼', Boxing: '🥊',
  Cycling: '🚴', Archery: '🏹', Other: '🏅',
};

function EventDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        setLoading(true);
        setError('');
        const data = await getEventById(id);
        setEvent(data);
      } catch (err) {
        setError(err.message || 'Failed to load event details.');
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  const handleDelete = async () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${event.title}"? This action cannot be undone.`
    );
    if (!confirmed) return;

    try {
      setDeleting(true);
      await deleteEvent(id);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Failed to delete event. Please try again.');
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="state-container">
          <div className="spinner" role="status" aria-label="Loading event" />
          <p className="state-message">Loading event details…</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="state-container">
          <div className="state-icon">⚠️</div>
          <h2 className="state-title">Error</h2>
          <p className="state-message">{error}</p>
          <button className="btn btn-secondary" onClick={() => navigate('/')}>
            ← Back to Events
          </button>
        </div>
      </div>
    );
  }

  if (!event) return null;

  return (
    <div className="container">
      <button
        className="back-link"
        onClick={() => navigate('/')}
        aria-label="Go back to all events"
      >
        ← Back to Events
      </button>

      <div className="detail-card">
        {/* Hero */}
        <div className="detail-card-hero">
          <span className="detail-card-sport-label">
            {SPORT_ICONS[event.sport] || '🏅'} {event.sport}
          </span>
          <h1 className="detail-card-title">{event.title}</h1>
          <StatusBadge status={event.status} />

          <div className="detail-card-actions">
            <button
              id="edit-event-btn"
              className="btn btn-primary"
              onClick={() => navigate(`/events/${id}/edit`)}
            >
              ✏️ Edit Event
            </button>
            <button
              id="delete-event-btn"
              className="btn btn-danger"
              onClick={handleDelete}
              disabled={deleting}
              style={{
                background: 'rgba(255,255,255,0.1)',
                borderColor: 'rgba(255,255,255,0.5)',
                color: '#fff',
              }}
            >
              {deleting ? 'Deleting…' : '🗑 Delete Event'}
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="detail-card-body">
          <p className="detail-section-title">Event Information</p>

          <div className="detail-grid">
            <div className="detail-field">
              <span className="detail-field-label">📅 Date</span>
              <span className="detail-field-value">{formatDate(event.date)}</span>
            </div>
            <div className="detail-field">
              <span className="detail-field-label">📍 Venue</span>
              <span className="detail-field-value">{event.venue}</span>
            </div>
            <div className="detail-field">
              <span className="detail-field-label">👤 Organizer</span>
              <span className="detail-field-value">{event.organizer}</span>
            </div>
            <div className="detail-field">
              <span className="detail-field-label">👥 Max Participants</span>
              <span className="detail-field-value">{event.maxParticipants}</span>
            </div>
            <div className="detail-field">
              <span className="detail-field-label">📌 Status</span>
              <span className="detail-field-value">
                <StatusBadge status={event.status} />
              </span>
            </div>
            <div className="detail-field">
              <span className="detail-field-label">🕒 Created At</span>
              <span className="detail-field-value">{formatDate(event.createdAt)}</span>
            </div>
          </div>

          {/* Description */}
          <p className="detail-section-title">Description</p>
          {event.description ? (
            <div className="detail-description">{event.description}</div>
          ) : (
            <div className="detail-description detail-description-empty">
              No description provided for this event.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default EventDetailPage;
