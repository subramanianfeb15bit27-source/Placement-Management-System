const jwt = require('jsonwebtoken');
const Student = require('../models/Student.model');
const ApiError = require('../utils/apiError');

const signToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRE
    });
};

const createSendToken = (user, statusCode, res) => {
    const token = signToken(user._id);

    // Remove password from output
    user.password = undefined;

    res.status(statusCode).json({
        status: 'success',
        token,
        data: {
            user
        }
    });
};

exports.register = async (req, res, next) => {
    try {
        const { name, email, password, enrollmentNumber, role } = req.body;

        const existingUser = await Student.findOne({ email });
        if (existingUser) {
            return next(new ApiError('Email is already registered', 400));
        }

        const newUser = await Student.create({
            name,
            email,
            password,
            enrollmentNumber,
            role: role === 'admin' ? 'admin' : 'student' // Allow explicit admin creation for demo
        });

        createSendToken(newUser, 201, res);
    } catch (error) {
        next(error);
    }
};

exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return next(new ApiError('Please provide email and password!', 400));
        }

        const user = await Student.findOne({ email }).select('+password');

        if (!user || !(user.correctPassword(password, user.password))) {
            return next(new ApiError('Incorrect email or password', 401));
        }

        createSendToken(user, 200, res);
    } catch (error) {
        next(error);
    }
};

exports.getMe = async (req, res, next) => {
    try {
        const user = await Student.findById(req.user.id);
        res.status(200).json({
            status: 'success',
            data: { user }
        });
    } catch (error) {
        next(error);
    }
};