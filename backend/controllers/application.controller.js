const Application = require('../models/Application.model');
const Job = require('../models/Job.model');
const ApiError = require('../utils/apiError');
const ApiFeatures = require('../utils/apiFeatures');

exports.applyForJob = async (req, res, next) => {
    try {
        const jobId = req.body.jobId;
        const studentId = req.user.id;

        // Check if student profile is complete
        if (!req.user.isProfileComplete) {
            return next(new ApiError('Please complete your profile and add a resume link before applying.', 400));
        }

        // Check if job exists and is active
        const job = await Job.findById(jobId);
        if (!job || !job.isActive) {
            return next(new ApiError('Job not found or is no longer active', 404));
        }

        // Eligibility check
        if (req.user.cgpa < job.eligibilityCriteria.cgpaRequired) {
            return next(new ApiError(`You do not meet the minimum CGPA requirement of ${job.eligibilityCriteria.cgpaRequired}`, 400));
        }

        if (job.eligibilityCriteria.allowedDepartments.length > 0 && 
            !job.eligibilityCriteria.allowedDepartments.includes(req.user.department)) {
            return next(new ApiError('Your department is not eligible for this job', 400));
        }

        const application = await Application.create({
            student: studentId,
            job: jobId
        });

        res.status(201).json({
            status: 'success',
            data: { application }
        });
    } catch (error) {
        if (error.code === 11000) {
            return next(new ApiError('You have already applied for this job', 400));
        }
        next(error);
    }
};

exports.getMyApplications = async (req, res, next) => {
    try {
        const features = new ApiFeatures(
            Application.find({ student: req.user.id }).populate({
                path: 'job',
                populate: { path: 'company', select: 'name' }
            }), 
            req.query
        ).sort().paginate();

        const applications = await features.query;

        res.status(200).json({
            status: 'success',
            results: applications.length,
            data: { applications }
        });
    } catch (error) {
        next(error);
    }
};

exports.getJobApplications = async (req, res, next) => {
    try {
        const features = new ApiFeatures(
            Application.find({ job: req.params.jobId }).populate('student', 'name email cgpa department resumeLink'),
            req.query
        ).sort().paginate();

        const applications = await features.query;

        res.status(200).json({
            status: 'success',
            results: applications.length,
            data: { applications }
        });
    } catch (error) {
        next(error);
    }
};

exports.updateApplicationStatus = async (req, res, next) => {
    try {
        const { status } = req.body;
        const application = await Application.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!application) {
            return next(new ApiError('Application not found', 404));
        }

        res.status(200).json({
            status: 'success',
            data: { application }
        });
    } catch (error) {
        next(error);
    }
};