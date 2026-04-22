const express = require('express');
const router = express.Router();
const { getAnnouncements, createAnnouncement, deleteAnnouncement, updateAnnouncement } = require('../controllers/announcementController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, getAnnouncements)
  .post(protect, authorize('Council', 'Faculty', 'Admin'), createAnnouncement);

router.route('/:id')
  .put(protect, authorize('Council', 'Faculty', 'Admin'), updateAnnouncement)
  .delete(protect, authorize('Council', 'Faculty', 'Admin'), deleteAnnouncement);

module.exports = router;
