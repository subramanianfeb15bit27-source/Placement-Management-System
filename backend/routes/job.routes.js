const express = require('express');
const { 
    getJobs, 
    getJob, 
    createJob, 
    updateJob, 
    deleteJob 
} = require('../controllers/job.controller');
const { protect, authorize } = require('../middlewares/auth.middleware');

const router = express.Router();

// All routes require login
router.use(protect);

// Both Students and Admins can view jobs
router.get('/', getJobs);
router.get('/:id', getJob);

// Only Admins can modify jobs
router.post('/', authorize('admin'), createJob);
router.put('/:id', authorize('admin'), updateJob);
router.delete('/:id', authorize('admin'), deleteJob);

module.exports = router;