import React from 'react';
import { useNavigate } from 'react-router-dom';

const SPORT_ICONS = {
  Cricket: '🏏',
  Football: '⚽',
  Basketball: '🏀',
  Tennis: '🎾',
  Badminton: '🏸',
  Swimming: '🏊',
  Athletics: '🏃',
  Hockey: '🏑',
  Volleyball: '🏐',
  'Table Tennis': '🏓',
  Wrestling: '🤼',
  Boxing: '🥊',
  Cycling: '🚴',
  Archery: '🏹',
  Other: '🏅',
};

function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function StatusBadge({ status }) {
  const classMap = {
    Upcoming: 'badge badge-upcoming',
    Ongoing: 'badge badge-ongoing',
    Completed: 'badge badge-completed',
    Cancelled: 'badge badge-cancelled',
  };
  const dotColors = {
    Upcoming: '#3498db',
    Ongoing: '#2ecc71',
    Completed: '#95a5a6',
    Cancelled: '#e63946',
  };
  return (
    <span className={classMap[status] || 'badge badge-upcoming'}>
      <span
        style={{
          display: 'inline-block',
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          background: dotColors[status] || dotColors.Upcoming,
        }}
      />
      {status}
    </span>
  );
}

function EventCard({ event }) {
  const navigate = useNavigate();
  const icon = SPORT_ICONS[event.sport] || '🏅';

  return (
    <article
      className="event-card"
      onClick={() => navigate(`/events/${event._id}`)}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${event.title}`}
      onKeyDown={(e) => e.key === 'Enter' && navigate(`/events/${event._id}`)}
    >
      <div className="event-card-header">
        <p className="event-card-sport">
          {icon} {event.sport}
        </p>
        <h2 className="event-card-title">{event.title}</h2>
        <div className="event-card-badge">
          <StatusBadge status={event.status} />
        </div>
      </div>

      <div className="event-card-body">
        <div className="event-card-meta">
          <span className="event-card-meta-icon">📅</span>
          <span>{formatDate(event.date)}</span>
        </div>
        <div className="event-card-meta">
          <span className="event-card-meta-icon">📍</span>
          <span>{event.venue}</span>
        </div>
        <div className="event-card-meta">
          <span className="event-card-meta-icon">👤</span>
          <span>{event.organizer}</span>
        </div>
        <div className="event-card-meta">
          <span className="event-card-meta-icon">👥</span>
          <span>Max {event.maxParticipants} participants</span>
        </div>
      </div>

      <div className="event-card-footer">
        <span className="btn btn-sm btn-navy">View Details →</span>
      </div>
    </article>
  );
}

export default EventCard;
export { StatusBadge, formatDate };
