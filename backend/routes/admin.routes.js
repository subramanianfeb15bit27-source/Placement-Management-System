const express = require('express');
const { getAllStudents, getDashboardStats } = require('../controllers/admin.controller');
const { protect, authorize } = require('../middlewares/auth.middleware');

const router = express.Router();

// All routes below require login and admin role
router.use(protect);
router.use(authorize('admin'));

router.get('/students', getAllStudents);
router.get('/dashboard-stats', getDashboardStats);

module.exports = router;