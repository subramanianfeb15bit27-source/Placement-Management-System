const mongoose = require('mongoose');
const { hashPassword, verifyPassword } = require('../utils/hash.util');

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please provide your name'],
        trim: true,
        maxlength: [50, 'Name cannot be more than 50 characters']
    },
    email: {
        type: String,
        required: [true, 'Please provide your email'],
        unique: true,
        lowercase: true,
        match: [
            /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
            'Please provide a valid email address'
        ]
    },
    password: {
        type: String,
        required: [true, 'Please provide a password'],
        minlength: [8, 'Password must be at least 8 characters'],
        select: false // Do not return by default
    },
    role: {
        type: String,
        enum: ['student', 'admin'],
        default: 'student'
    },
    enrollmentNumber: {
        type: String,
        unique: true,
        sparse: true // Allows admin to not have this
    },
    department: {
        type: String,
        trim: true
    },
    cgpa: {
        type: Number,
        min: [0, 'CGPA cannot be less than 0'],
        max: [10, 'CGPA cannot be more than 10']
    },
    passingYear: {
        type: Number
    },
    skills: {
        type: [String],
        default: []
    },
    resumeLink: {
        type: String, // Storing Google Drive / OneDrive link as requested
        match: [/^https?:\/\/.+/, 'Please provide a valid URL']
    },
    avatar: {
        type: String,
        default: 'https://ui-avatars.com/api/?name=Student&background=random' // Default avatar as requested
    },
    isProfileComplete: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

// Middleware to hash password before saving
studentSchema.pre('save', function (next) {
    if (!this.isModified('password')) return next();
    this.password = hashPassword(this.password);
    next();
});

// Instance method to check password
studentSchema.methods.correctPassword = function (candidatePassword, userPassword) {
    return verifyPassword(candidatePassword, userPassword);
};

module.exports = mongoose.model('Student', studentSchema);