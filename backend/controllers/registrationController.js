const Registration = require('../models/Registration');
const Event = require('../models/Event');

// @desc    Register a user for an event
// @route   POST /api/registrations
// @access  Private
const createRegistration = async (req, res) => {
  try {
    const { eventId } = req.body;

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Check if already registered
    const alreadyRegistered = await Registration.findOne({
      user: req.user._id,
      event: eventId
    });

    if (alreadyRegistered) {
      return res.status(400).json({ message: 'Already registered for this event' });
    }

    const registration = new Registration({
      user: req.user._id,
      event: eventId
    });

    await registration.save();

    // Increment registeredCount
    event.registeredCount += 1;
    await event.save();

    res.status(201).json(registration);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user's registrations
// @route   GET /api/registrations/myregistrations
// @access  Private
const getMyRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find({ user: req.user._id }).populate('event');
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get registrations for an event (Council/Admin only)
// @route   GET /api/registrations/event/:id
// @access  Private
const getEventRegistrations = async (req, res) => {
  try {
    const eventId = req.params.id;
    const registrations = await Registration.find({ event: eventId }).populate('user', 'name email rollNo department');
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createRegistration, getMyRegistrations, getEventRegistrations };
