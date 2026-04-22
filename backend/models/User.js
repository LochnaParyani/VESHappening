const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userOptions = {
  discriminatorKey: 'role', // The field that defines the role
  collection: 'users',
  timestamps: true,
};

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  avatar: String,
  isVerified: {
    type: Boolean,
    default: false,
  },
}, userOptions);

// Method to check password
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Hook to hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

const User = mongoose.model('User', userSchema);

// Admin schema
const Admin = User.discriminator('Admin', new mongoose.Schema({}));

// Student schema
const Student = User.discriminator('Student', new mongoose.Schema({
  department: { type: mongoose.Schema.Types.ObjectId, ref: 'Department' },
  class: { type: mongoose.Schema.Types.ObjectId, ref: 'Class' },
  year: String,
  rollNo: String,
}));

// Faculty schema
const Faculty = User.discriminator('Faculty', new mongoose.Schema({
  department: { type: mongoose.Schema.Types.ObjectId, ref: 'Department' },
  subjects: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Subject' }],
}));

// Council schema
const CouncilMember = User.discriminator('CouncilRole', new mongoose.Schema({
  council: { type: mongoose.Schema.Types.ObjectId, ref: 'Council' },
}), 'Council');

module.exports = { User, Admin, Student, Faculty, CouncilMember };
