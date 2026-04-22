const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

const { User, Student, Faculty, Admin, CouncilMember } = require('./models/User');
const Event = require('./models/Event');
const Announcement = require('./models/Announcement');
const Registration = require('./models/Registration');

const Department = require('./models/Department');
const Subject = require('./models/Subject');
const Class = require('./models/Class');
const Council = require('./models/Council');
const Membership = require('./models/Membership');

const path = require('path');
dotenv.config({ path: path.resolve(__dirname, '.env') });

mongoose.connect(process.env.MONGO_URI);

const importData = async () => {
  try {
    await User.deleteMany();
    await Event.deleteMany();
    await Announcement.deleteMany();
    await Registration.deleteMany();
    await Department.deleteMany();
    await Subject.deleteMany();
    await Class.deleteMany();
    await Council.deleteMany();
    await Membership.deleteMany();

    console.log('Cleared existing data...');
    const plainPassword = 'password123';

    // 1. Create Departments based on User's mapping
    const deptCMPN = await Department.create({ name: 'Computer Engineering', code: 'CMPN' });
    const deptINFT = await Department.create({ name: 'Information Technology', code: 'INFT' });
    const deptEXTC = await Department.create({ name: 'Electronics and Telecommunication', code: 'EXTC' });
    const deptAIDS = await Department.create({ name: 'Artificial Intelligence and Data Science', code: 'AIDS' });
    const deptAURO = await Department.create({ name: 'Automation and Robotics', code: 'AURO' });
    const deptECS  = await Department.create({ name: 'Electronics and Computer Science', code: 'ECS' });

    // 2. Create Classes for each Department
    // Computer Engineering
    const seCmpnA = await Class.create({ name: 'SE CMPN A', year: 'Second Year', department: deptCMPN._id });
    const seCmpnB = await Class.create({ name: 'SE CMPN B', year: 'Second Year', department: deptCMPN._id });
    const teCmpnA = await Class.create({ name: 'TE CMPN A', year: 'Third Year', department: deptCMPN._id });
    const teCmpnB = await Class.create({ name: 'TE CMPN B', year: 'Third Year', department: deptCMPN._id });
    
    // Information Technology
    const seInftA = await Class.create({ name: 'SE INFT A', year: 'Second Year', department: deptINFT._id });
    const teInftB = await Class.create({ name: 'TE INFT B', year: 'Third Year', department: deptINFT._id });
    
    // AIDS
    const seAidsA = await Class.create({ name: 'SE AIDS A', year: 'Second Year', department: deptAIDS._id });
    
    // EXTC
    const beExtc = await Class.create({ name: 'BE EXTC', year: 'Fourth Year', department: deptEXTC._id });

    // 3. Create Subjects
    const subDSA = await Subject.create({ 
      name: 'Data Structures and Algorithms', 
      code: 'DSA', 
      department: deptCMPN._id, 
      classes: [seCmpnA._id, seCmpnB._id],
      students: 124,
      assignments: 8
    });
    const subAOA = await Subject.create({
      name: 'Analysis of Algorithms',
      code: 'AOA',
      department: deptCMPN._id,
      classes: [teCmpnA._id, teCmpnB._id],
      students: 118,
      assignments: 5
    });
    const subOS = await Subject.create({
      name: 'Operating Systems',
      code: 'OS',
      department: deptCMPN._id,
      classes: [seCmpnA._id, teCmpnA._id],
      students: 210,
      assignments: 12
    });
    const subWebDev = await Subject.create({ 
      name: 'Web Development', 
      code: 'WDL', 
      department: deptINFT._id,
      classes: [seInftA._id],
      students: 65,
      assignments: 15
    });
    const subSignals = await Subject.create({ 
      name: 'Signals and Systems', 
      code: 'SS', 
      department: deptEXTC._id,
      classes: [beExtc._id],
      students: 58,
      assignments: 4
    });
    const subAI = await Subject.create({ 
      name: 'Artificial Intelligence', 
      code: 'AIL', 
      department: deptAIDS._id,
      classes: [seAidsA._id],
      students: 72,
      assignments: 6
    });

    // 4. Create Councils
    const councilCultural = await Council.create({ name: 'Cultural Council', description: 'Arts, Dance, Music & Drama', category: 'cultural', color: '#F59E0B' });
    const councilSports = await Council.create({ name: 'Sports Council', description: 'Athletics & Sports Events', category: 'sports', color: '#EF4444' });
    const councilIEEE = await Council.create({ name: 'IEEE', description: 'Institute of Electrical and Electronics Engineers', category: 'technical', color: '#06B6D4' });

    // 5. Create Users (Admin, Council Heads, Faculty, Students)
    const admin = await Admin.create({
      name: 'Admin User',
      email: 'admin@vesit.edu.in',
      password: plainPassword,
      isVerified: true
    });

    const culturalHead = await CouncilMember.create({
      name: 'Cultural Council',
      email: 'cultural@ves.ac.in',
      password: plainPassword,
      council: councilCultural._id,
      isVerified: true
    });

    const facultyUser = await Faculty.create({
      name: 'Dr. Ramesh Kumar',
      email: 'faculty@ves.ac.in',
      password: plainPassword,
      department: deptCMPN._id,
      subjects: [subDSA._id, subAOA._id, subOS._id],
      isVerified: true
    });

    const student1 = await Student.create({
      name: 'Aarav Patel',
      email: 'student1@ves.ac.in',
      password: plainPassword,
      department: deptCMPN._id,
      class: seCmpnA._id,
      year: 'Second Year',
      rollNo: '2024CMPN01',
      isVerified: true
    });

    const student2 = await Student.create({
      name: 'Diya Sharma',
      email: 'student2@ves.ac.in',
      password: plainPassword,
      department: deptCMPN._id,
      class: seCmpnA._id,
      year: 'Second Year',
      rollNo: '2024CMPN02',
      isVerified: true
    });

    // 6. Create Memberships
    await Membership.create({
      student: student1._id,
      council: councilCultural._id,
      roleTitle: 'Core Committee Member'
    });

    // 7. Events & Announcements
    await Event.create({
      title: 'Utsav 2026',
      description: 'Annual Cultural Festival of VESIT',
      date: new Date('2026-04-20'),
      type: 'Cultural',
      location: 'VESIT Ground',
      organizer: culturalHead._id,
      maxParticipants: 1000,
      status: 'Upcoming', // pre-approved seed event
      image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200'
    });

    await Announcement.create({
      title: 'DSA Final Exam Timetable',
      content: 'The final exam for Data Structures will be held on May 2nd in Lab 1.',
      date: new Date(),
      type: 'Academic',
      priority: 'high',
      targetType: 'Class',
      targetClass: seCmpnA._id,
      author: facultyUser._id
    });

    console.log('Clean Hierarchical DB Mock Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
};

importData();
