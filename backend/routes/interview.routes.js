const express = require('express');
const { 
    scheduleInterview, 
    getMyInterviews, 
    updateInterviewStatus 
} = require('../controllers/interview.controller');
const { protect, authorize } = require('../middlewares/auth.middleware');

const router = express.Router();

// All routes require login
router.use(protect);

// Student routes
router.get('/my-interviews', authorize('student'), getMyInterviews);

// Admin routes
router.post('/schedule', authorize('admin'), scheduleInterview);
router.put('/:id/status', authorize('admin'), updateInterviewStatus);

module.exports = router;