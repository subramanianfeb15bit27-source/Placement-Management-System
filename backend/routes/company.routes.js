const express = require('express');
const { 
    getCompanies, 
    getCompany, 
    createCompany, 
    updateCompany, 
    deleteCompany 
} = require('../controllers/company.controller');
const { protect, authorize } = require('../middlewares/auth.middleware');

const router = express.Router();

// All routes require login
router.use(protect);

// Both Students and Admins can view companies
router.get('/', getCompanies);
router.get('/:id', getCompany);

// Only Admins can modify companies
router.post('/', authorize('admin'), createCompany);
router.put('/:id', authorize('admin'), updateCompany);
router.delete('/:id', authorize('admin'), deleteCompany);

module.exports = router;