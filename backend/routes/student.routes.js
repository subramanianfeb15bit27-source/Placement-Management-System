const express = require('express');
const { getProfile, updateProfile } = require('../controllers/student.controller');
const { protect, authorize } = require('../middlewares/auth.middleware');

const router = express.Router();

// All routes below require login and student role
router.use(protect);
router.use(authorize('student'));

router.get('/profile', getProfile);
router.put('/profile', updateProfile);

module.exports = router;