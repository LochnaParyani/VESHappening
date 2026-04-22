const express = require('express');
const router = express.Router();
const { createRegistration, getMyRegistrations, getEventRegistrations } = require('../controllers/registrationController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, createRegistration);

router.route('/myregistrations')
  .get(protect, getMyRegistrations);

router.route('/event/:id')
  .get(protect, authorize('Council', 'Admin'), getEventRegistrations);

module.exports = router;
