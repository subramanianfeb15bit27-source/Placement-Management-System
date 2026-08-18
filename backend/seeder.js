const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/Student.model'); // Matches your exact filename: Student.model.js

// Load environment variables
dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/placement_management';

const seedUsers = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('📦 Connected to MongoDB...');

    // 1. Remove existing admin and john.doe test accounts
    await User.deleteMany({
      email: { $in: ['admin@college.edu', 'john.doe@college.edu'] },
    });
    console.log('🧹 Cleared old test accounts...');

    // 2. Create fresh default accounts
    await User.create([
      {
        name: 'Placement Officer',
        email: 'admin@college.edu',
        password: 'Password@123',
        role: 'admin',
      },
      {
        name: 'John Doe',
        email: 'john.doe@college.edu',
        password: 'Password@123',
        role: 'student',
        enrollmentNumber: 'ENG2026001',
      },
    ]);

    console.log('✅ Success! Default accounts created:');
    console.log('   👑 Admin:   admin@college.edu | Password@123');
    console.log('   🎓 Student: john.doe@college.edu | Password@123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    process.exit(1);
  }
};

seedUsers();