const jwt = require('jsonwebtoken');
const ApiError = require('../utils/apiError');
const Student = require('../models/Student.model');

// Protect routes
exports.protect = async (req, res, next) => {
    try {
        let token;
        
        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }

        if (!token) {
            return next(new ApiError('You are not logged in! Please log in to get access.', 401));
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Check if user still exists
        const currentUser = await Student.findById(decoded.id);
        if (!currentUser) {
            return next(new ApiError('The user belonging to this token does no longer exist.', 401));
        }

        // Grant access to protected route
        req.user = currentUser;
        next();
    } catch (error) {
        next(error);
    }
};

// Role-based authorization
exports.authorize = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return next(new ApiError('You do not have permission to perform this action', 403));
        }
        next();
    };
};