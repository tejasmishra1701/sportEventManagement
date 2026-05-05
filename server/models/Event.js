const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Event title is required'],
      trim: true,
    },
    sport: {
      type: String,
      required: [true, 'Sport type is required'],
      trim: true,
      enum: {
        values: [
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
        ],
        message: '{VALUE} is not a supported sport',
      },
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
    date: {
      type: Date,
      required: [true, 'Event date is required'],
    },
    venue: {
      type: String,
      required: [true, 'Venue is required'],
      trim: true,
    },
    organizer: {
      type: String,
      required: [true, 'Organizer name is required'],
      trim: true,
    },
    maxParticipants: {
      type: Number,
      required: [true, 'Maximum participants count is required'],
      min: [1, 'Maximum participants must be at least 1'],
    },
    status: {
      type: String,
      enum: {
        values: ['Upcoming', 'Ongoing', 'Completed', 'Cancelled'],
        message: '{VALUE} is not a valid status',
      },
      default: 'Upcoming',
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    versionKey: false,
  }
);

const Event = mongoose.model('Event', eventSchema);

module.exports = Event;
