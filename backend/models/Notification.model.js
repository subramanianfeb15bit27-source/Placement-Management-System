const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
    recipient: {
        type: mongoose.Schema.ObjectId,
        ref: 'Student',
        required: [true, 'Notification must have a recipient']
    },
    title: {
        type: String,
        required: [true, 'Notification title is required']
    },
    message: {
        type: String,
        required: [true, 'Notification message is required']
    },
    type: {
        type: String,
        enum: ['Alert', 'Interview', 'Application', 'General'],
        default: 'General'
    },
    isRead: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Notification', notificationSchema);