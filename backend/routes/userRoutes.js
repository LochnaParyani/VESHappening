const express = require('express');
const router = express.Router();
const { getUsers, getUserById, updateUser, createUser } = require('../controllers/userController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, authorize('Admin', 'Faculty'), getUsers)
  .post(protect, authorize('Admin'), createUser);

router.route('/:id')
  .get(protect, authorize('Admin', 'Faculty'), getUserById)
  .put(protect, authorize('Admin'), updateUser);

module.exports = router;
