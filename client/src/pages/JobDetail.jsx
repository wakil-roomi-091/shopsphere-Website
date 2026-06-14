import { useState, useEffect, useContext } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Navbar from '../components/common/Navbar'
import { ToastContext } from '../context/ToastContext'

function JobDetail() {
    const { id } = useParams()
    const navigate = useNavigate()
    const { showToast } = useContext(ToastContext)
    const [job, setJob] = useState(null)
    const [loading, setLoading] = useState(true)
    const [showApplyForm, setShowApplyForm] = useState(false)
    const [applicationData, setApplicationData] = useState({
        name: '',
        email: '',
        phone: '',
        coverLetter: '',
        resume: null
    })
    const [submitting, setSubmitting] = useState(false)

    // Fetch job details
    useEffect(() => {
        const fetchJob = async () => {
            try {
                const response = await fetch(`http://localhost:5000/api/jobs/${id}`)
                const data = await response.json()
                setJob(data)
                setLoading(false)
            } catch (error) {
                console.error('Error fetching job:', error)
                setLoading(false)
            }
        }

        fetchJob()
    }, [id])

    const handleApplicationChange = (e) => {
        const { name, value, files } = e.target
        if (name === 'resume') {
            setApplicationData(prev => ({ ...prev, resume: files[0] }))
        } else {
            setApplicationData(prev => ({ ...prev, [name]: value }))
        }
    }

    const handleSubmitApplication = async (e) => {
        e.preventDefault()

        // Validate required fields
        if (!applicationData.name || !applicationData.email) {
            showToast('Please fill in all required fields.', 'error')
            return
        }

        setSubmitting(true)

        try {
            const response = await fetch('http://localhost:5000/api/job-applications', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    jobId: job._id,
                    name: applicationData.name,
                    email: applicationData.email,
                    phone: applicationData.phone,
                    coverLetter: applicationData.coverLetter
                })
            })

            const data = await response.json()

            if (response.ok) {
                showToast(
                    `Thank you ${applicationData.name}! Your application for ${job.title} has been submitted successfully. We'll review it and get back to you soon.`,
                    'success'
                )
                setShowApplyForm(false)
                setApplicationData({
                    name: '',
                    email: '',
                    phone: '',
                    coverLetter: '',
                    resume: null
                })
            } else {
                showToast(data.message || 'Failed to submit application. Please try again.', 'error')
            }
        } catch (error) {
            console.error('Error submitting application:', error)
            showToast('Network error. Please try again.', 'error')
        } finally {
            setSubmitting(false)
        }
    }

    if (loading) {
        return (
            <>
                <Navbar />
                <div className="min-h-screen bg-cream flex items-center justify-center pt-32">
                    <div className="text-text-light">Loading job details...</div>
                </div>
            </>
        )
    }

    if (!job) {
        return (
            <>
                <Navbar />
                <div className="min-h-screen bg-cream flex items-center justify-center pt-32">
                    <div className="text-center">
                        <p className="text-text-light">Job not found</p>
                        <button
                            onClick={() => navigate('/careers')}
                            className="mt-4 text-gold hover:underline"
                        >
                            Back to Careers
                        </button>
                    </div>
                </div>
            </>
        )
    }

    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-cream py-16 pb-24">
                <div className="container-custom max-w-4xl mx-auto px-4">

                    {/* Back Button */}
                    <button
                        onClick={() => navigate('/careers')}
                        className="flex items-center gap-2 text-text-light hover:text-gold transition-colors mb-6"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back to All Jobs
                    </button>

                    {/* Job Header */}
                    <div className="bg-white rounded-lg border border-border p-6 mb-6">
                        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
                            <div>
                                <h1 className="font-playfair text-2xl md:text-3xl font-bold text-charcoal mb-2">{job.title}</h1>
                                <div className="flex flex-wrap gap-3 text-sm text-text-light">
                                    <span className="flex items-center gap-1">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                        </svg>
                                        {job.location}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                        {job.department}
                                    </span>
                                </div>
                            </div>
                            <span className={`inline-flex px-3 py-1 text-sm font-medium rounded-full ${job.type === 'Full-time' ? 'bg-green-100 text-green-800' :
                                    job.type === 'Part-time' ? 'bg-blue-100 text-blue-800' :
                                        job.type === 'Contract' ? 'bg-orange-100 text-orange-800' :
                                            'bg-purple-100 text-purple-800'
                                }`}>
                                {job.type}
                            </span>
                        </div>

                        <button
                            onClick={() => setShowApplyForm(true)}
                            className="w-full md:w-auto px-6 py-3 bg-charcoal text-warm-white font-bold tracking-wide uppercase hover:bg-gold transition-colors"
                        >
                            Apply Now
                        </button>
                    </div>

                    {/* Job Description */}
                    <div className="bg-white rounded-lg border border-border p-6 mb-6">
                        <h2 className="font-playfair text-xl font-bold text-charcoal mb-4">Job Description</h2>
                        <p className="text-text-light leading-relaxed whitespace-pre-wrap">{job.description}</p>
                    </div>

                    {/* Requirements */}
                    {job.requirements && job.requirements.length > 0 && (
                        <div className="bg-white rounded-lg border border-border p-6 mb-6">
                            <h2 className="font-playfair text-xl font-bold text-charcoal mb-4">Requirements</h2>
                            <ul className="space-y-2">
                                {job.requirements.map((req, index) => (
                                    <li key={index} className="flex items-start gap-2 text-text-light">
                                        <svg className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        {req}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Apply Form Modal */}
                    {showApplyForm && (
                        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                            <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                                <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center sticky top-0 bg-white">
                                    <h3 className="text-lg font-medium text-gray-900">
                                        Apply for {job.title}
                                    </h3>
                                    <button
                                        onClick={() => setShowApplyForm(false)}
                                        className="text-gray-400 hover:text-gray-600"
                                    >
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>

                                <form onSubmit={handleSubmitApplication} className="p-6 space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                                        <input
                                            type="text"
                                            name="name"
                                            required
                                            value={applicationData.name}
                                            onChange={handleApplicationChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                                        <input
                                            type="email"
                                            name="email"
                                            required
                                            value={applicationData.email}
                                            onChange={handleApplicationChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={applicationData.phone}
                                            onChange={handleApplicationChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Cover Letter</label>
                                        <textarea
                                            name="coverLetter"
                                            rows="4"
                                            value={applicationData.coverLetter}
                                            onChange={handleApplicationChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500"
                                            placeholder="Tell us why you're interested in this position..."
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Resume (PDF/DOC)</label>
                                        <input
                                            type="file"
                                            name="resume"
                                            accept=".pdf,.doc,.docx"
                                            onChange={handleApplicationChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500"
                                        />
                                        <p className="text-xs text-gray-500 mt-1">Accepted formats: PDF, DOC, DOCX</p>
                                    </div>

                                    <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                                        <button
                                            type="button"
                                            onClick={() => setShowApplyForm(false)}
                                            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            type="submit"
                                            disabled={submitting}
                                            className="px-4 py-2 text-sm font-medium text-white bg-gray-900 rounded-md hover:bg-gray-800 disabled:bg-gray-400"
                                        >
                                            {submitting ? 'Submitting...' : 'Submit Application'}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}

export default JobDetail