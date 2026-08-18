const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Job title is required'],
        trim: true
    },
    company: {
        type: mongoose.Schema.ObjectId,
        ref: 'Company',
        required: [true, 'Job must belong to a company']
    },
    description: {
        type: String,
        required: [true, 'Job description is required']
    },
    jobType: {
        type: String,
        enum: ['Full-time', 'Part-time', 'Internship'],
        required: true
    },
    salaryPackage: {
        type: String,
        required: [true, 'Salary/Stipend details are required']
    },
    eligibilityCriteria: {
        cgpaRequired: {
            type: Number,
            default: 0
        },
        allowedDepartments: {
            type: [String],
            default: []
        },
        noActiveBacklogs: {
            type: Boolean,
            default: true
        }
    },
    skillsRequired: {
        type: [String],
        required: true
    },
    location: {
        type: String,
        required: [true, 'Job location is required']
    },
    deadline: {
        type: Date,
        required: [true, 'Application deadline is required']
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Job', jobSchema);