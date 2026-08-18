const mongoose = require('mongoose');

const companySchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Company name is required'],
        unique: true,
        trim: true
    },
    website: {
        type: String,
        match: [/^https?:\/\/.+/, 'Please provide a valid URL']
    },
    industry: {
        type: String,
        required: [true, 'Industry type is required']
    },
    description: {
        type: String,
        required: [true, 'Company description is required'],
        maxlength: [1000, 'Description cannot exceed 1000 characters']
    },
    address: {
        type: String
    },
    hrContactName: {
        type: String,
        required: [true, 'HR contact name is required']
    },
    hrEmail: {
        type: String,
        required: [true, 'HR email is required'],
        match: [
            /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
            'Please provide a valid email address'
        ]
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Company', companySchema);