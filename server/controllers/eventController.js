const Event = require('../models/Event');

// @desc    Get all events
// @route   GET /api/events
// @access  Public
const getAllEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ date: 1 });
    return res.status(200).json({ success: true, data: events });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error: ' + error.message });
  }
};

// @desc    Get single event by ID
// @route   GET /api/events/:id
// @access  Public
const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }
    return res.status(200).json({ success: true, data: event });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(404).json({ success: false, message: 'Event not found — invalid ID format' });
    }
    return res.status(500).json({ success: false, message: 'Server error: ' + error.message });
  }
};

// @desc    Create a new event
// @route   POST /api/events
// @access  Public
const createEvent = async (req, res) => {
  try {
    const { title, sport, description, date, venue, organizer, maxParticipants, status } = req.body;

    // Manual required field validation
    const missingFields = [];
    if (!title || title.trim() === '') missingFields.push('title');
    if (!sport || sport.trim() === '') missingFields.push('sport');
    if (!date) missingFields.push('date');
    if (!venue || venue.trim() === '') missingFields.push('venue');
    if (!organizer || organizer.trim() === '') missingFields.push('organizer');
    if (maxParticipants === undefined || maxParticipants === null || maxParticipants === '')
      missingFields.push('maxParticipants');

    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Missing required fields: ${missingFields.join(', ')}`,
      });
    }

    const event = new Event({
      title,
      sport,
      description,
      date,
      venue,
      organizer,
      maxParticipants,
      status,
    });

    const savedEvent = await event.save();
    return res.status(201).json({ success: true, data: savedEvent });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join('. ') });
    }
    return res.status(500).json({ success: false, message: 'Server error: ' + error.message });
  }
};

// @desc    Update an event
// @route   PUT /api/events/:id
// @access  Public
const updateEvent = async (req, res) => {
  try {
    const { title, sport, description, date, venue, organizer, maxParticipants, status } = req.body;

    // Manual required field validation
    const missingFields = [];
    if (title !== undefined && title.trim() === '') missingFields.push('title');
    if (sport !== undefined && sport.trim() === '') missingFields.push('sport');
    if (date !== undefined && !date) missingFields.push('date');
    if (venue !== undefined && venue.trim() === '') missingFields.push('venue');
    if (organizer !== undefined && organizer.trim() === '') missingFields.push('organizer');
    if (maxParticipants !== undefined && (maxParticipants === null || maxParticipants === ''))
      missingFields.push('maxParticipants');

    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Invalid values for fields: ${missingFields.join(', ')}`,
      });
    }

    const updatedEvent = await Event.findByIdAndUpdate(
      req.params.id,
      { title, sport, description, date, venue, organizer, maxParticipants, status },
      { new: true, runValidators: true }
    );

    if (!updatedEvent) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    return res.status(200).json({ success: true, data: updatedEvent });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(404).json({ success: false, message: 'Event not found — invalid ID format' });
    }
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join('. ') });
    }
    return res.status(500).json({ success: false, message: 'Server error: ' + error.message });
  }
};

// @desc    Delete an event
// @route   DELETE /api/events/:id
// @access  Public
const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }
    return res.status(200).json({ success: true, data: { message: 'Event deleted successfully' } });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(404).json({ success: false, message: 'Event not found — invalid ID format' });
    }
    return res.status(500).json({ success: false, message: 'Server error: ' + error.message });
  }
};

module.exports = { getAllEvents, getEventById, createEvent, updateEvent, deleteEvent };
