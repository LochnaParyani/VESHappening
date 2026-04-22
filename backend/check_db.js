const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const { Faculty, User } = require('./models/User');
const Subject = require('./models/Subject');

dotenv.config({ path: path.join(__dirname, '.env') });

const checkDb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to DB');

        const subjectsCount = await Subject.countDocuments();
        console.log('Total Subjects in DB:', subjectsCount);

        const ramesh = await User.findOne({ email: 'faculty@ves.ac.in' });
        if (!ramesh) {
            console.log('Dr. Ramesh not found!');
        } else {
            console.log('Found Ramesh:', ramesh.name, 'Role:', ramesh.role, 'ID:', ramesh._id);
            
            const faculty = await Faculty.findById(ramesh._id).populate('subjects');
            if (!faculty) {
                console.log('Could not find Ramesh via Faculty model!');
            } else {
                console.log('Faculty subjects count:', faculty.subjects?.length);
                console.log('Subjects:', faculty.subjects);
            }
        }

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

checkDb();
