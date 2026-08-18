const Student = require('../models/Student.model');
const Company = require('../models/Company.model');
const Job = require('../models/Job.model');
const Application = require('../models/Application.model');
const ApiError = require('../utils/apiError');
const ApiFeatures = require('../utils/apiFeatures');

exports.getAllStudents = async (req, res, next) => {
    try {
        const features = new ApiFeatures(Student.find({ role: 'student' }), req.query)
            .filter()
            .search(['name', 'email', 'department', 'enrollmentNumber'])
            .sort()
            .paginate();

        const students = await features.query;
        const total = await Student.countDocuments({ role: 'student' });

        res.status(200).json({
            status: 'success',
            results: students.length,
            total,
            data: { students }
        });
    } catch (error) {
        next(error);
    }
};

exports.getDashboardStats = async (req, res, next) => {
    try {
        const totalStudents = await Student.countDocuments({ role: 'student' });
        const totalCompanies = await Company.countDocuments();
        const activeJobs = await Job.countDocuments({ isActive: true });
        
        const applicationStats = await Application.aggregate([
            {
                $group: {
                    _id: '$status',
                    count: { $sum: 1 }
                }
            }
        ]);

        const selectedStudentsCount = await Application.countDocuments({ status: 'Selected' });

        res.status(200).json({
            status: 'success',
            data: {
                metrics: {
                    totalStudents,
                    totalCompanies,
                    activeJobs,
                    placedStudents: selectedStudentsCount
                },
                applicationStats
            }
        });
    } catch (error) {
        next(error);
    }
};