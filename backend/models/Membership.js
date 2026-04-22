const mongoose = require('mongoose');

const membershipSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  council: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Council',
    required: true
  },
  roleTitle: {
    type: String,
    default: 'Member'
  }
}, { timestamps: true });

// Prevent duplicate memberships
membershipSchema.index({ student: 1, council: 1 }, { unique: true });

module.exports = mongoose.model('Membership', membershipSchema);
