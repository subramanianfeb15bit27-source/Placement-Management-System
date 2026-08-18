const Job = require('../models/Job.model');
const ApiError = require('../utils/apiError');
const ApiFeatures = require('../utils/apiFeatures');

exports.createJob = async (req, res, next) => {
    try {
        const newJob = await Job.create(req.body);
        res.status(201).json({
            status: 'success',
            data: { job: newJob }
        });
    } catch (error) {
        next(error);
    }
};

exports.getJobs = async (req, res, next) => {
    try {
        const features = new ApiFeatures(Job.find().populate('company', 'name website logo'), req.query)
            .filter()
            .search(['title', 'skillsRequired', 'location'])
            .sort()
            .paginate();

        const jobs = await features.query;
        const total = await Job.countDocuments();

        res.status(200).json({
            status: 'success',
            results: jobs.length,
            total,
            data: { jobs }
        });
    } catch (error) {
        next(error);
    }
};

exports.getJob = async (req, res, next) => {
    try {
        const job = await Job.findById(req.params.id).populate('company');
        if (!job) {
            return next(new ApiError('No job found with that ID', 404));
        }
        res.status(200).json({
            status: 'success',
            data: { job }
        });
    } catch (error) {
        next(error);
    }
};

exports.updateJob = async (req, res, next) => {
    try {
        const job = await Job.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        if (!job) {
            return next(new ApiError('No job found with that ID', 404));
        }
        res.status(200).json({
            status: 'success',
            data: { job }
        });
    } catch (error) {
        next(error);
    }
};

exports.deleteJob = async (req, res, next) => {
    try {
        const job = await Job.findByIdAndDelete(req.params.id);
        if (!job) {
            return next(new ApiError('No job found with that ID', 404));
        }
        res.status(204).json({
            status: 'success',
            data: null
        });
    } catch (error) {
        next(error);
    }
};