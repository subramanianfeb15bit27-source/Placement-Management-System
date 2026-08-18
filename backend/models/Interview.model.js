const mongoose = require('mongoose');

const interviewSchema = new mongoose.Schema({
    application: {
        type: mongoose.Schema.ObjectId,
        ref: 'Application',
        required: [true, 'Interview must be tied to an application']
    },
    roundNumber: {
        type: Number,
        default: 1
    },
    interviewType: {
        type: String,
        enum: ['Technical', 'HR', 'Aptitude', 'Group Discussion'],
        required: true
    },
    scheduledDate: {
        type: Date,
        required: [true, 'Interview date and time are required']
    },
    meetingLink: {
        type: String,
        match: [/^https?:\/\/.+/, 'Please provide a valid URL']
    },
    venue: {
        type: String
    },
    interviewerName: {
        type: String
    },
    status: {
        type: String,
        enum: ['Scheduled', 'Completed', 'Cancelled', 'No Show'],
        default: 'Scheduled'
    },
    feedback: {
        type: String
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Interview', interviewSchema);