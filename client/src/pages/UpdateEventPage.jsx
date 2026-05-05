import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import EventForm from '../components/EventForm';
import { getEventById, updateEvent } from '../services/eventService';

function UpdateEventPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [initialData, setInitialData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        setLoading(true);
        setFetchError('');
        const data = await getEventById(id);
        setInitialData(data);
      } catch (err) {
        setFetchError(err.message || 'Failed to load event data.');
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  const handleSubmit = async (formData) => {
    try {
      setIsSubmitting(true);
      setServerError('');
      await updateEvent(id, formData);
      navigate(`/events/${id}`);
    } catch (err) {
      setServerError(err.message || 'Failed to update event. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="state-container">
          <div className="spinner" role="status" aria-label="Loading event data" />
          <p className="state-message">Loading event data…</p>
        </div>
      </div>
    );
  }

  if (fetchError) {
    return (
      <div className="container">
        <div className="state-container">
          <div className="state-icon">⚠️</div>
          <h2 className="state-title">Could Not Load Event</h2>
          <p className="state-message">{fetchError}</p>
          <button className="btn btn-secondary" onClick={() => navigate('/')}>
            ← Back to Events
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <button
        className="back-link"
        onClick={() => navigate(`/events/${id}`)}
        aria-label="Go back to event detail"
      >
        ← Back to Event
      </button>

      <EventForm
        mode="edit"
        initialData={initialData}
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        serverError={serverError}
      />
    </div>
  );
}

export default UpdateEventPage;
