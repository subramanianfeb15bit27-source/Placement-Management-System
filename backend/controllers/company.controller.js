const Company = require('../models/Company.model');
const ApiError = require('../utils/apiError');
const ApiFeatures = require('../utils/apiFeatures');

exports.createCompany = async (req, res, next) => {
    try {
        const newCompany = await Company.create(req.body);
        res.status(201).json({
            status: 'success',
            data: { company: newCompany }
        });
    } catch (error) {
        next(error);
    }
};

exports.getCompanies = async (req, res, next) => {
    try {
        const features = new ApiFeatures(Company.find(), req.query)
            .filter()
            .search(['name', 'industry', 'location'])
            .sort()
            .paginate();

        const companies = await features.query;
        const total = await Company.countDocuments();

        res.status(200).json({
            status: 'success',
            results: companies.length,
            total,
            data: { companies }
        });
    } catch (error) {
        next(error);
    }
};

exports.getCompany = async (req, res, next) => {
    try {
        const company = await Company.findById(req.params.id);
        if (!company) {
            return next(new ApiError('No company found with that ID', 404));
        }
        res.status(200).json({
            status: 'success',
            data: { company }
        });
    } catch (error) {
        next(error);
    }
};

exports.updateCompany = async (req, res, next) => {
    try {
        const company = await Company.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        if (!company) {
            return next(new ApiError('No company found with that ID', 404));
        }
        res.status(200).json({
            status: 'success',
            data: { company }
        });
    } catch (error) {
        next(error);
    }
};

exports.deleteCompany = async (req, res, next) => {
    try {
        const company = await Company.findByIdAndDelete(req.params.id);
        if (!company) {
            return next(new ApiError('No company found with that ID', 404));
        }
        res.status(204).json({
            status: 'success',
            data: null
        });
    } catch (error) {
        next(error);
    }
};