const Notification = require('../models/Notification.model');
const ApiError = require('../utils/apiError');
const ApiFeatures = require('../utils/apiFeatures');

exports.createNotification = async (req, res, next) => {
    try {
        const notification = await Notification.create(req.body);
        res.status(201).json({
            status: 'success',
            data: { notification }
        });
    } catch (error) {
        next(error);
    }
};

exports.getMyNotifications = async (req, res, next) => {
    try {
        const features = new ApiFeatures(
            Notification.find({ recipient: req.user.id }),
            req.query
        ).sort().paginate();

        const notifications = await features.query;

        res.status(200).json({
            status: 'success',
            results: notifications.length,
            data: { notifications }
        });
    } catch (error) {
        next(error);
    }
};

exports.markAsRead = async (req, res, next) => {
    try {
        const notification = await Notification.findOneAndUpdate(
            { _id: req.params.id, recipient: req.user.id },
            { isRead: true },
            { new: true }
        );

        if (!notification) {
            return next(new ApiError('Notification not found or unauthorized', 404));
        }

        res.status(200).json({
            status: 'success',
            data: { notification }
        });
    } catch (error) {
        next(error);
    }
};