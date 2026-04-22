const mongoose = require('mongoose');

const councilSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['technical', 'non-technical', 'cultural', 'sports'],
    default: 'technical'
  },
  color: String
}, { timestamps: true });

module.exports = mongoose.model('Council', councilSchema);
