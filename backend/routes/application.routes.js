const express = require('express');
const { 
    applyForJob, 
    getMyApplications, 
    getJobApplications, 
    updateApplicationStatus 
} = require('../controllers/application.controller');
const { protect, authorize } = require('../middlewares/auth.middleware');

const router = express.Router();

// All routes require login
router.use(protect);

// Student routes
router.post('/apply', authorize('student'), applyForJob);
router.get('/my-applications', authorize('student'), getMyApplications);

// Admin routes
router.get('/job/:jobId', authorize('admin'), getJobApplications);
router.put('/:id/status', authorize('admin'), updateApplicationStatus);

module.exports = router;