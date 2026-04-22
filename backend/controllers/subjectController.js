const Subject = require('../models/Subject');
const { Faculty } = require('../models/User');
require('../models/Class'); // Ensure Class model is registered for population
require('../models/Department'); // Ensure Department model is registered for population

// @desc    Get all subjects for faculty
// @route   GET /api/subjects
// @access  Private
const getSubjects = async (req, res) => {
  try {
    let subjects = [];
    if (req.user.role === 'Faculty') {
      const faculty = await Faculty.findById(req.user._id).populate({
        path: 'subjects',
        populate: { path: 'classes', select: 'name year' }
      });
      subjects = faculty.subjects;
    } else if (req.user.role === 'Admin') {
      subjects = await Subject.find({}).populate('classes', 'name year').populate('department', 'name code');
    }
    res.json(subjects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get subject by ID
// @route   GET /api/subjects/:id
// @access  Private
const getSubjectById = async (req, res) => {
  try {
    const subject = await Subject.findById(req.params.id)
      .populate('classes', 'name year')
      .populate('department', 'name code');
    
    if (subject) {
      res.json(subject);
    } else {
      res.status(404).json({ message: 'Subject not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getSubjects, getSubjectById };
