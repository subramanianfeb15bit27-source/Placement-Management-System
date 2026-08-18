const Interview = require('../models/Interview.model');
const Application = require('../models/Application.model');
const ApiError = require('../utils/apiError');
const ApiFeatures = require('../utils/apiFeatures');

exports.scheduleInterview = async (req, res, next) => {
    try {
        const { applicationId, interviewType, scheduledDate, meetingLink, venue, roundNumber, interviewerName } = req.body;

        const application = await Application.findById(applicationId);
        if (!application) {
            return next(new ApiError('Application not found', 404));
        }

        const interview = await Interview.create({
            application: applicationId,
            interviewType,
            scheduledDate,
            meetingLink,
            venue,
            roundNumber,
            interviewerName
        });

        // Update application status automatically
        application.status = 'Interviewing';
        await application.save();

        res.status(201).json({
            status: 'success',
            data: { interview }
        });
    } catch (error) {
        next(error);
    }
};

exports.getMyInterviews = async (req, res, next) => {
    try {
        // First get all applications for this student
        const applications = await Application.find({ student: req.user.id }).select('_id');
        const applicationIds = applications.map(app => app._id);

        // Find interviews for these applications
        const features = new ApiFeatures(
            Interview.find({ application: { $in: applicationIds } })
                .populate({
                    path: 'application',
                    populate: {
                        path: 'job',
                        select: 'title company',
                        populate: { path: 'company', select: 'name' }
                    }
                }),
            req.query
        ).sort().paginate();

        const interviews = await features.query;

        res.status(200).json({
            status: 'success',
            results: interviews.length,
            data: { interviews }
        });
    } catch (error) {
        next(error);
    }
};

exports.updateInterviewStatus = async (req, res, next) => {
    try {
        const { status, feedback } = req.body;
        
        const interview = await Interview.findByIdAndUpdate(
            req.params.id,
            { status, feedback },
            { new: true, runValidators: true }
        );

        if (!interview) {
            return next(new ApiError('Interview not found', 404));
        }

        res.status(200).json({
            status: 'success',
            data: { interview }
        });
    } catch (error) {
        next(error);
    }
};