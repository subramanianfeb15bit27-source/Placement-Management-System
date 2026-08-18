const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.ObjectId,
        ref: 'Student',
        required: [true, 'Application must belong to a student']
    },
    job: {
        type: mongoose.Schema.ObjectId,
        ref: 'Job',
        required: [true, 'Application must belong to a job']
    },
    status: {
        type: String,
        enum: ['Pending', 'Shortlisted', 'Interviewing', 'Selected', 'Rejected'],
        default: 'Pending'
    },
    appliedAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

// Prevent multiple applications for the same job by the same student
applicationSchema.index({ student: 1, job: 1 }, { unique: true });

module.exports = mongoose.model('Application', applicationSchema);