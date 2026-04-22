const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const { Faculty, User } = require('./models/User');
const Subject = require('./models/Subject');

dotenv.config({ path: path.join(__dirname, '.env') });

const testControllerLogic = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        
        const ramesh = await User.findOne({ email: 'faculty@ves.ac.in' });
        if (!ramesh) {
            console.log('Ramesh not found');
            process.exit();
        }

        console.log('Testing logic for user:', ramesh._id, 'Role:', ramesh.role);

        // Simulation of controller logic:
        let subjectsList = [];
        if (ramesh.role === 'Faculty') {
            const faculty = await Faculty.findById(ramesh._id).populate({
                path: 'subjects',
                populate: { path: 'classes', select: 'name year' }
            });
            if (faculty) {
                subjectsList = faculty.subjects;
            } else {
                console.log('Faculty.findById returned NULL for ID:', ramesh._id);
            }
        }

        console.log('Resulting subjects count:', subjectsList?.length);
        console.log('Sample subject:', subjectsList?.[0]);

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

testControllerLogic();
