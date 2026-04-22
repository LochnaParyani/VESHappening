const Event = require('../models/Event');

// @desc    Get all events
// @route   GET /api/events
// @access  Private
const getEvents = async (req, res) => {
  try {
    let query = {};

    if (req.user && req.user.role === 'Admin') {
      query = {}; // Admin sees all
    } else if (req.user) {
      // Council sees their own pending events + all approved events
      query = {
        $or: [
          { status: { $nin: ['pending', 'rejected'] } },
          { organizer: req.user._id }
        ]
      };
    } else {
      query = { status: { $nin: ['pending', 'rejected'] } };
    }

    const events = await Event.find(query).populate('organizer', 'name email');
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single event by ID
// @route   GET /api/events/:id
// @access  Private
const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate('organizer', 'name email');
    if (!event) return res.status(404).json({ message: 'Event not found' });
    res.json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new event (pending approval)
// @route   POST /api/events
// @access  Private (Council/Admin)
const createEvent = async (req, res) => {
  try {
    const { title, description, date, type, location, image, maxParticipants } = req.body;

    const event = new Event({
      title,
      description,
      date,
      type,
      location,
      image,
      maxParticipants,
      organizer: req.user._id,
      status: 'pending', // Always starts pending, Admin approves
    });

    const created = await event.save();
    res.status(201).json(created);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update an event (Admin can approve, organizer can edit while pending)
// @route   PUT /api/events/:id
// @access  Private
const updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    const isOrganizer = event.organizer.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'Admin';

    if (!isOrganizer && !isAdmin) {
      return res.status(401).json({ message: 'Not authorized to update this event' });
    }

    const { title, description, date, type, location, image, maxParticipants, status } = req.body;

    if (title) event.title = title;
    if (description) event.description = description;
    if (date) event.date = date;
    if (type) event.type = type;
    if (location) event.location = location;
    if (image) event.image = image;
    if (maxParticipants) event.maxParticipants = maxParticipants;

    // Only admin can change status
    if (status && isAdmin) event.status = status;

    const updated = await event.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete an event
// @route   DELETE /api/events/:id
// @access  Private (Council/Admin)
const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    if (event.organizer.toString() !== req.user._id.toString() && req.user.role !== 'Admin') {
      return res.status(401).json({ message: 'Not authorized to delete this event' });
    }

    await event.deleteOne();
    res.json({ message: 'Event removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getEvents, getEventById, createEvent, updateEvent, deleteEvent };
