const Student = require('../models/Student.model');
const ApiError = require('../utils/apiError');

exports.updateProfile = async (req, res, next) => {
    try {
        // Prevent password or role updates through this route
        if (req.body.password || req.body.role) {
            return next(new ApiError('This route is not for password or role updates.', 400));
        }

        // Filter out unwanted fields
        const allowedFields = ['name', 'department', 'cgpa', 'passingYear', 'skills', 'resumeLink', 'avatar'];
        const filteredBody = {};
        Object.keys(req.body).forEach(el => {
            if (allowedFields.includes(el)) filteredBody[el] = req.body[el];
        });

        // If specific fields are present, mark profile as complete
        if (filteredBody.department && filteredBody.cgpa && filteredBody.resumeLink) {
            filteredBody.isProfileComplete = true;
        }

        const updatedStudent = await Student.findByIdAndUpdate(req.user.id, filteredBody, {
            new: true,
            runValidators: true
        });

        res.status(200).json({
            status: 'success',
            data: {
                student: updatedStudent
            }
        });
    } catch (error) {
        next(error);
    }
};

exports.getProfile = async (req, res, next) => {
    try {
        const student = await Student.findById(req.user.id);
        res.status(200).json({
            status: 'success',
            data: { student }
        });
    } catch (error) {
        next(error);
    }
};