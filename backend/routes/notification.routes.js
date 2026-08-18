const express = require('express');
const { 
    createNotification, 
    getMyNotifications, 
    markAsRead 
} = require('../controllers/notification.controller');
const { protect, authorize } = require('../middlewares/auth.middleware');

const router = express.Router();

// All routes require login
router.use(protect);

// Student routes
router.get('/my-notifications', authorize('student'), getMyNotifications);
router.put('/:id/read', authorize('student'), markAsRead);

// Admin routes
router.post('/', authorize('admin'), createNotification);

module.exports = router;