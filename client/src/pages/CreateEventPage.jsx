import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import EventForm from '../components/EventForm';
import { createEvent } from '../services/eventService';

function CreateEventPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (formData) => {
    try {
      setIsSubmitting(true);
      setServerError('');
      await createEvent(formData);
      navigate('/');
    } catch (err) {
      setServerError(err.message || 'Failed to create event. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container">
      <button
        className="back-link"
        onClick={() => navigate('/')}
        aria-label="Go back to all events"
      >
        ← Back to Events
      </button>

      <EventForm
        mode="create"
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        serverError={serverError}
      />
    </div>
  );
}

export default CreateEventPage;
