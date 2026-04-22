const Announcement = require('../models/Announcement');

// @desc    Get all announcements
// @route   GET /api/announcements
// @access  Private
const getAnnouncements = async (req, res) => {
  try {
    let query = {};

    if (req.user) {
      if (req.user.role === 'Admin') {
        // Admin sees all
        query = {};
      } else {
        const Membership = require('../models/Membership');
        const userMemberships = await Membership.find({ student: req.user._id });
        const councilIds = userMemberships.map(m => m.council);

        let roleQuery = {};
        if (req.user.role === 'Student') {
          roleQuery = {
            $or: [
              { targetType: 'College' },
              { targetType: null },
              { targetType: 'Class', targetClass: req.user.class },
              { targetType: 'CouncilMembers', targetCouncil: { $in: councilIds } }
            ]
          };
        } else if (req.user.role === 'Faculty') {
          roleQuery = {
            $or: [
              { targetType: 'College' },
              { targetType: null },
              { author: req.user._id }
            ]
          };
        } else if (req.user.role === 'CouncilRole') {
          roleQuery = {
            $or: [
              { targetType: 'College' },
              { targetType: null },
              { targetCouncil: req.user.council },
              { author: req.user._id }
            ]
          };
        } else {
          roleQuery = { $or: [{ targetType: 'College' }, { targetType: null }] };
        }

        // Note: all announcements are auto-approved, so no status filter needed
        query = roleQuery;
      }
    } else {
      query = { targetType: { $in: ['College', null] }, status: 'approved' };
    }

    const announcements = await Announcement.find(query)
      .populate('author', 'name role')
      .populate('targetClass', 'name')
      .sort({ createdAt: -1 });

    res.json(announcements);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create an announcement
// @route   POST /api/announcements
// @access  Private (Council, Faculty, Admin)
const createAnnouncement = async (req, res) => {
  try {
    const { title, content, type, targetType, targetClass, targetCouncil, priority } = req.body;

    let resolvedClassId = null;
    if (targetType === 'Class' && targetClass) {
      const ClassModel = require('../models/Class');
      const mongoose = require('mongoose');
      
      if (mongoose.Types.ObjectId.isValid(targetClass)) {
        resolvedClassId = targetClass;
      } else {
        const cls = await ClassModel.findOne({ name: targetClass });
        if (cls) resolvedClassId = cls._id;
      }
    }

    // All announcements are posted directly — no approval needed (only events require admin approval)
    const announcement = new Announcement({
      title,
      content,
      type: type || 'General',
      targetType: targetType || 'College',
      targetClass: resolvedClassId,
      targetCouncil,
      priority: priority || 'low',
      author: req.user._id,
      status: 'approved', // announcements are always live immediately
    });

    const created = await announcement.save();
    res.status(201).json(created);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete an announcement
// @route   DELETE /api/announcements/:id
// @access  Private
const deleteAnnouncement = async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id);
    if (!announcement) return res.status(404).json({ message: 'Announcement not found' });

    if (announcement.author.toString() !== req.user._id.toString() && req.user.role !== 'Admin') {
      return res.status(401).json({ message: 'User not authorized' });
    }

    await announcement.deleteOne();
    res.json({ message: 'Announcement removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update / Approve an announcement
// @route   PUT /api/announcements/:id
// @access  Private (Admin for status changes)
const updateAnnouncement = async (req, res) => {
  try {
    const { title, content, type, status } = req.body;
    const announcement = await Announcement.findById(req.params.id);

    if (!announcement) return res.status(404).json({ message: 'Announcement not found' });

    // Only admin can change status, author can change content
    if (req.user.role === 'Admin') {
      if (status) announcement.status = status;
      if (title) announcement.title = title;
      if (content) announcement.content = content;
      if (type) announcement.type = type;
    } else {
      if (announcement.author.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: 'User not authorized' });
      }
      if (title) announcement.title = title;
      if (content) announcement.content = content;
      if (type) announcement.type = type;
    }

    const updated = await announcement.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAnnouncements, createAnnouncement, deleteAnnouncement, updateAnnouncement };
