import React, { useState, useEffect } from 'react';

const SPORTS = [
  'Cricket',
  'Football',
  'Basketball',
  'Tennis',
  'Badminton',
  'Swimming',
  'Athletics',
  'Hockey',
  'Volleyball',
  'Table Tennis',
  'Wrestling',
  'Boxing',
  'Cycling',
  'Archery',
  'Other',
];

const STATUSES = ['Upcoming', 'Ongoing', 'Completed', 'Cancelled'];

const EMPTY_FORM = {
  title: '',
  sport: '',
  description: '',
  date: '',
  venue: '',
  organizer: '',
  maxParticipants: '',
  status: 'Upcoming',
};

function validate(fields) {
  const errs = {};
  if (!fields.title.trim()) errs.title = 'Event title is required.';
  if (!fields.sport) errs.sport = 'Please select a sport.';
  if (!fields.date) errs.date = 'Event date is required.';
  if (!fields.venue.trim()) errs.venue = 'Venue is required.';
  if (!fields.organizer.trim()) errs.organizer = 'Organizer name is required.';
  if (
    fields.maxParticipants === '' ||
    fields.maxParticipants === null ||
    Number(fields.maxParticipants) < 1
  ) {
    errs.maxParticipants = 'Enter a valid number of participants (min 1).';
  }
  return errs;
}

/**
 * Converts an ISO date string from the server to the yyyy-MM-dd format
 * required by <input type="date">.
 */
function toInputDate(isoStr) {
  if (!isoStr) return '';
  return new Date(isoStr).toISOString().split('T')[0];
}

function EventForm({ mode = 'create', initialData = null, onSubmit, isSubmitting, serverError }) {
  const [fields, setFields] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  // Pre-fill form when editing
  useEffect(() => {
    if (mode === 'edit' && initialData) {
      setFields({
        title: initialData.title || '',
        sport: initialData.sport || '',
        description: initialData.description || '',
        date: toInputDate(initialData.date),
        venue: initialData.venue || '',
        organizer: initialData.organizer || '',
        maxParticipants: initialData.maxParticipants !== undefined ? String(initialData.maxParticipants) : '',
        status: initialData.status || 'Upcoming',
      });
    }
  }, [mode, initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field on change
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(fields);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    onSubmit({
      ...fields,
      maxParticipants: Number(fields.maxParticipants),
    });
  };

  const isEdit = mode === 'edit';

  return (
    <div className="form-card">
      <div className="form-card-header">
        <h2>{isEdit ? '✏️ Update Event' : '🏆 Create New Event'}</h2>
        <p>{isEdit ? 'Modify the event details below.' : 'Fill in the details to schedule a new sports event.'}</p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-body">
          {serverError && (
            <div className="alert alert-error" role="alert">
              ⚠️ {serverError}
            </div>
          )}

          <div className="form-grid">
            {/* Title */}
            <div className="form-group form-group-full">
              <label className="form-label" htmlFor="title">
                Event Title <span className="required">*</span>
              </label>
              <input
                id="title"
                name="title"
                type="text"
                className={`form-input${errors.title ? ' input-error' : ''}`}
                placeholder="e.g. State Cricket Championship 2025"
                value={fields.title}
                onChange={handleChange}
                aria-describedby={errors.title ? 'title-error' : undefined}
                aria-invalid={!!errors.title}
              />
              {errors.title && (
                <span id="title-error" className="form-error" role="alert">
                  ⚠ {errors.title}
                </span>
              )}
            </div>

            {/* Sport */}
            <div className="form-group">
              <label className="form-label" htmlFor="sport">
                Sport <span className="required">*</span>
              </label>
              <select
                id="sport"
                name="sport"
                className={`form-select${errors.sport ? ' input-error' : ''}`}
                value={fields.sport}
                onChange={handleChange}
                aria-describedby={errors.sport ? 'sport-error' : undefined}
                aria-invalid={!!errors.sport}
              >
                <option value="">— Select a sport —</option>
                {SPORTS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              {errors.sport && (
                <span id="sport-error" className="form-error" role="alert">
                  ⚠ {errors.sport}
                </span>
              )}
            </div>

            {/* Status */}
            <div className="form-group">
              <label className="form-label" htmlFor="status">
                Status <span className="required">*</span>
              </label>
              <select
                id="status"
                name="status"
                className="form-select"
                value={fields.status}
                onChange={handleChange}
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {/* Date */}
            <div className="form-group">
              <label className="form-label" htmlFor="date">
                Event Date <span className="required">*</span>
              </label>
              <input
                id="date"
                name="date"
                type="date"
                className={`form-input${errors.date ? ' input-error' : ''}`}
                value={fields.date}
                onChange={handleChange}
                aria-describedby={errors.date ? 'date-error' : undefined}
                aria-invalid={!!errors.date}
              />
              {errors.date && (
                <span id="date-error" className="form-error" role="alert">
                  ⚠ {errors.date}
                </span>
              )}
            </div>

            {/* Venue */}
            <div className="form-group">
              <label className="form-label" htmlFor="venue">
                Venue <span className="required">*</span>
              </label>
              <input
                id="venue"
                name="venue"
                type="text"
                className={`form-input${errors.venue ? ' input-error' : ''}`}
                placeholder="e.g. Wankhede Stadium, Mumbai"
                value={fields.venue}
                onChange={handleChange}
                aria-describedby={errors.venue ? 'venue-error' : undefined}
                aria-invalid={!!errors.venue}
              />
              {errors.venue && (
                <span id="venue-error" className="form-error" role="alert">
                  ⚠ {errors.venue}
                </span>
              )}
            </div>

            {/* Organizer */}
            <div className="form-group">
              <label className="form-label" htmlFor="organizer">
                Organizer <span className="required">*</span>
              </label>
              <input
                id="organizer"
                name="organizer"
                type="text"
                className={`form-input${errors.organizer ? ' input-error' : ''}`}
                placeholder="e.g. Board of Control for Cricket in India"
                value={fields.organizer}
                onChange={handleChange}
                aria-describedby={errors.organizer ? 'organizer-error' : undefined}
                aria-invalid={!!errors.organizer}
              />
              {errors.organizer && (
                <span id="organizer-error" className="form-error" role="alert">
                  ⚠ {errors.organizer}
                </span>
              )}
            </div>

            {/* Max Participants */}
            <div className="form-group">
              <label className="form-label" htmlFor="maxParticipants">
                Max Participants <span className="required">*</span>
              </label>
              <input
                id="maxParticipants"
                name="maxParticipants"
                type="number"
                min="1"
                className={`form-input${errors.maxParticipants ? ' input-error' : ''}`}
                placeholder="e.g. 100"
                value={fields.maxParticipants}
                onChange={handleChange}
                aria-describedby={errors.maxParticipants ? 'maxParticipants-error' : undefined}
                aria-invalid={!!errors.maxParticipants}
              />
              {errors.maxParticipants && (
                <span id="maxParticipants-error" className="form-error" role="alert">
                  ⚠ {errors.maxParticipants}
                </span>
              )}
            </div>

            {/* Description */}
            <div className="form-group form-group-full">
              <label className="form-label" htmlFor="description">
                Description <span style={{ color: 'var(--text-light)', fontWeight: 400 }}>(optional)</span>
              </label>
              <textarea
                id="description"
                name="description"
                className="form-textarea"
                placeholder="Provide additional details about the event, rules, or eligibility criteria..."
                value={fields.description}
                onChange={handleChange}
                rows={4}
              />
            </div>
          </div>
        </div>

        <div className="form-footer">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => window.history.back()}
          >
            Cancel
          </button>
          <button
            type="submit"
            id="form-submit-btn"
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? isEdit
                ? 'Updating…'
                : 'Creating…'
              : isEdit
              ? '✔ Update Event'
              : '🚀 Create Event'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EventForm;
