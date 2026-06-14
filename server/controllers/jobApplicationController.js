const JobApplication = require('../models/JobApplication')
const Job = require('../models/Job')

// @desc    Submit job application
// @route   POST /api/job-applications
// @access  Public
const submitApplication = async (req, res) => {
    try {
        const { jobId, name, email, phone, coverLetter } = req.body

        // Check if job exists and is active
        const job = await Job.findById(jobId)
        if (!job) {
            return res.status(404).json({ message: 'Job not found' })
        }
        if (!job.isActive) {
            return res.status(400).json({ message: 'This job is no longer accepting applications' })
        }

        const application = new JobApplication({
            jobId,
            jobTitle: job.title,
            name,
            email,
            phone,
            coverLetter
        })

        const savedApplication = await application.save()
        res.status(201).json({ 
            message: 'Application submitted successfully',
            application: savedApplication 
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// @desc    Get all applications (Admin)
// @route   GET /api/job-applications/admin
// @access  Private/Admin
const getApplications = async (req, res) => {
    try {
        const { status, jobId } = req.query
        let filter = {}
        
        if (status) filter.status = status
        if (jobId) filter.jobId = jobId
        
        const applications = await JobApplication.find(filter)
            .sort({ appliedDate: -1 })
            .populate('jobId', 'title department location')
        
        res.json(applications)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// @desc    Get single application (Admin)
// @route   GET /api/job-applications/admin/:id
// @access  Private/Admin
const getApplicationById = async (req, res) => {
    try {
        const application = await JobApplication.findById(req.params.id)
            .populate('jobId', 'title department location')
        
        if (!application) {
            return res.status(404).json({ message: 'Application not found' })
        }
        
        res.json(application)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// @desc    Update application status (Admin)
// @route   PUT /api/job-applications/admin/:id
// @access  Private/Admin
const updateApplicationStatus = async (req, res) => {
    try {
        const { status } = req.body
        const application = await JobApplication.findById(req.params.id)
        
        if (!application) {
            return res.status(404).json({ message: 'Application not found' })
        }
        
        application.status = status
        const updatedApplication = await application.save()
        
        res.json({ 
            message: 'Application status updated',
            application: updatedApplication 
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// @desc    Delete application (Admin)
// @route   DELETE /api/job-applications/admin/:id
// @access  Private/Admin
const deleteApplication = async (req, res) => {
    try {
        const application = await JobApplication.findById(req.params.id)
        
        if (!application) {
            return res.status(404).json({ message: 'Application not found' })
        }
        
        await application.deleteOne()
        res.json({ message: 'Application deleted' })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

module.exports = {
    submitApplication,
    getApplications,
    getApplicationById,
    updateApplicationStatus,
    deleteApplication
}