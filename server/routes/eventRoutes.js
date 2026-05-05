const express = require('express');
const router = express.Router();
const {
  getAllEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
} = require('../controllers/eventController');

// GET  /api/events       — retrieve all events
// POST /api/events       — create a new event
router.route('/').get(getAllEvents).post(createEvent);

// GET    /api/events/:id — retrieve a single event
// PUT    /api/events/:id — update an event
// DELETE /api/events/:id — delete an event
router.route('/:id').get(getEventById).put(updateEvent).delete(deleteEvent);

module.exports = router;
