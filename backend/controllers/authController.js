const jwt = require('jsonwebtoken');
const { User, Student, Faculty, Admin, CouncilMember } = require('../models/User');
const Department = require('../models/Department');
const ClassModel = require('../models/Class');

const normalizeDept = (input) => {
  if (!input) return null;
  const normalized = input.trim().toUpperCase();
  const map = {
    'INFT': 'INFT', 'IT': 'INFT', 'INFORMATION TECHNOLOGY': 'INFT',
    'CMPN': 'CMPN', 'COMPUTER': 'CMPN', 'COMPUTER ENGINEERING': 'CMPN',
    'AIDS': 'AIDS', 'ARTIFICIAL INTELLIGENCE': 'AIDS', 'AI': 'AIDS',
    'AURO': 'AURO', 'AUTOMATION': 'AURO', 'ROBOTICS': 'AURO',
    'ECS': 'ECS', 'ELECTRONICS AND COMPUTER SCIENCE': 'ECS',
    'EXTC': 'EXTC', 'ELECTRONICS': 'EXTC', 'TELECOMMUNICATION': 'EXTC'
  };
  return map[normalized] || normalized;
};

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// @desc    Register a new user
// @route   POST /api/auth/register  OR  POST /api/auth/signup
// @access  Public
const registerUser = async (req, res) => {
  try {
    const { name, email, password, role, department, year, rollNo, className } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    let Model = Student; // default
    if (role === 'Faculty') Model = Faculty;
    else if (role === 'Admin') Model = Admin;
    else if (role === 'Council') Model = CouncilMember;

    // Resolve department name -> ObjectId
    let resolvedDeptId = null;
    if (department) {
      const deptCode = normalizeDept(department);
      const deptDoc = await Department.findOne({
        $or: [
          { code: deptCode },
          { name: new RegExp(department, 'i') }
        ]
      });

      if (deptDoc) {
        resolvedDeptId = deptDoc._id;
      } else {
        // Create a new department with the given name
        const deptCode = normalizeDept(department);
        const newDept = await Department.create({
          name: department,
          code: deptCode
        });
        resolvedDeptId = newDept._id;
      }
    }

    // Resolve class name -> ObjectId
    let resolvedClassId = null;
    if (className) {
      const classDoc = await ClassModel.findOne({ name: new RegExp(className, 'i') });
      if (classDoc) {
        resolvedClassId = classDoc._id;
      } else {
        if (resolvedDeptId) {
            const newClass = await ClassModel.create({
              name: className,
              year: year || 'FE',
              department: resolvedDeptId
            });
            resolvedClassId = newClass._id;
        }
      }
    }

    const user = await Model.create({
      name,
      email,
      password,
      department: resolvedDeptId,
      class: resolvedClassId,
      year,
      rollNo,
      isVerified: false, // requires admin approval
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isVerified: user.isVerified,
        message: 'Account created. Awaiting admin verification before you can log in.',
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const authUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email })
      .populate('department', 'name')
      .populate('class', 'name');

    if (user && (await user.matchPassword(password))) {
      if (!user.isVerified) {
        return res.status(401).json({ message: 'Account pending admin verification' });
      }

      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        department: user.department ? user.department.name : null,
        className: user.class ? user.class.name : null,
        year: user.year,
        rollNo: user.rollNo,
        isVerified: user.isVerified,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user profile
// @route   GET /api/auth/profile
// @access  Private
const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate('department', 'name')
      .populate('class', 'name')
      .select('-password');

    if (user) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        department: user.department ? user.department.name : null,
        className: user.class ? user.class.name : null,
        year: user.year,
        rollNo: user.rollNo,
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { registerUser, authUser, getUserProfile };
