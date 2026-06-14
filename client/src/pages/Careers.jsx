import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/common/Navbar'

function Careers() {
    const navigate = useNavigate()
    const [selectedDepartment, setSelectedDepartment] = useState('all')
    const [jobs, setJobs] = useState([])
    const [loading, setLoading] = useState(true)

    const departments = ['all', 'Retail', 'Design', 'Marketing', 'Technology', 'Operations']

    // Fetch jobs from API
    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/jobs')
                const data = await response.json()
                // Only show active jobs on the public careers page
                const activeJobs = data.filter(job => job.isActive === true)
                setJobs(activeJobs)
                setLoading(false)
            } catch (error) {
                console.error('Error fetching jobs:', error)
                setLoading(false)
            }
        }

        fetchJobs()
    }, [])

    // Filter jobs based on selected department
    const filteredJobs = selectedDepartment === 'all'
        ? jobs
        : jobs.filter(job => job.department === selectedDepartment)

    // Format date to "X days/weeks ago"
    const getTimeAgo = (dateString) => {
        const date = new Date(dateString)
        const now = new Date()
        const diffTime = Math.abs(now - date)
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
        
        if (diffDays === 1) return '1 day ago'
        if (diffDays < 7) return `${diffDays} days ago`
        if (diffDays < 30) return `${Math.floor(diffDays / 7)} week${Math.floor(diffDays / 7) > 1 ? 's' : ''} ago`
        return `${Math.floor(diffDays / 30)} month${Math.floor(diffDays / 30) > 1 ? 's' : ''} ago`
    }

    if (loading) {
        return (
            <>
                <Navbar />
                <div className="min-h-screen bg-cream flex items-center justify-center pt-32">
                    <div className="text-text-light">Loading career opportunities...</div>
                </div>
            </>
        )
    }

    return (
        <>
            <Navbar />

            {/* Hero Section */}
            <div className="relative h-[40vh] min-h-[300px] bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1920&h=500&fit=crop&q=80")' }}>
                <div className="absolute inset-0 bg-black/50"></div>
                <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
                    <h1 className="font-playfair text-4xl md:text-6xl font-bold text-white mb-4">Join Our Team</h1>
                    <p className="text-white/90 text-base md:text-lg max-w-2xl">
                        Build your career at ShopSphere
                    </p>
                </div>
            </div>

            <div className="min-h-screen bg-cream py-16 pb-24">
                <div className="container-custom max-w-5xl mx-auto px-4">
                    
                    {/* Why Join Us */}
                    <div className="text-center mb-12">
                        <h2 className="font-playfair text-2xl md:text-3xl font-bold text-charcoal mb-4">Why Work With Us?</h2>
                        <div className="w-16 h-0.5 bg-gold mx-auto mb-8"></div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                            <div>
                                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-3">
                                    <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <h3 className="font-bold text-charcoal mb-1">Competitive Pay</h3>
                                <p className="text-text-light text-xs">Industry-leading salaries</p>
                            </div>
                            <div>
                                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-3">
                                    <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                    </svg>
                                </div>
                                <h3 className="font-bold text-charcoal mb-1">Health Benefits</h3>
                                <p className="text-text-light text-xs">Medical, dental, vision</p>
                            </div>
                            <div>
                                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-3">
                                    <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 3h18M3 3v18M3 3l6 6m12-6l-6 6m6 12H3m18 0v-6m0 6l-6-6M3 18l6-6" />
                                    </svg>
                                </div>
                                <h3 className="font-bold text-charcoal mb-1">401(k) Matching</h3>
                                <p className="text-text-light text-xs">Plan for your future</p>
                            </div>
                            <div>
                                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-3">
                                    <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.66 0 3-4 3-9s-1.34-9-3-9m0 18c-1.66 0-3-4-3-9s1.34-9 3-9" />
                                    </svg>
                                </div>
                                <h3 className="font-bold text-charcoal mb-1">Remote Friendly</h3>
                                <p className="text-text-light text-xs">Work from anywhere</p>
                            </div>
                        </div>
                    </div>

                    {/* Open Positions */}
                    <div className="mb-12">
                        <h2 className="font-playfair text-2xl md:text-3xl font-bold text-charcoal text-center mb-4">Open Positions</h2>
                        <div className="w-16 h-0.5 bg-gold mx-auto mb-8"></div>

                        {/* Department Filters */}
                        <div className="flex flex-wrap justify-center gap-2 mb-8">
                            {departments.map(dept => (
                                <button
                                    key={dept}
                                    onClick={() => setSelectedDepartment(dept)}
                                    className={`px-4 py-2 text-sm capitalize transition-colors ${
                                        selectedDepartment === dept
                                            ? 'bg-charcoal text-warm-white'
                                            : 'bg-white text-charcoal border border-border hover:bg-gold/10'
                                    }`}
                                >
                                    {dept}
                                </button>
                            ))}
                        </div>

                        {/* Job Listings */}
                        <div className="space-y-3">
                            {filteredJobs.length === 0 ? (
                                <p className="text-center text-text-light py-8">
                                    No open positions in this department.
                                </p>
                            ) : (
                                filteredJobs.map(job => (
                                    <div key={job._id} className="bg-white p-5 rounded-lg border border-border hover:border-gold transition-colors">
                                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                                            <div>
                                                <h3 className="font-bold text-charcoal text-lg mb-1">{job.title}</h3>
                                                <div className="flex flex-wrap gap-3 text-sm text-text-light">
                                                    <span className="flex items-center gap-1">
                                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                                        </svg>
                                                        {job.location}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                        </svg>
                                                        {getTimeAgo(job.postedDate)}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <span className={`text-xs px-2 py-1 rounded ${
                                                    job.type === 'Full-time' ? 'bg-green-100 text-green-800' :
                                                    job.type === 'Part-time' ? 'bg-blue-100 text-blue-800' :
                                                    job.type === 'Contract' ? 'bg-orange-100 text-orange-800' :
                                                    'bg-purple-100 text-purple-800'
                                                }`}>
                                                    {job.type}
                                                </span>
                                                <button 
                                                    onClick={() => navigate(`/careers/${job._id}`)}
                                                    className="px-4 py-2 bg-charcoal text-warm-white text-sm hover:bg-gold transition-colors"
                                                >
                                                    Apply Now
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    {/* Culture Section */}
                    <div className="bg-white p-6 rounded-lg border border-border mb-12">
                        <h2 className="font-playfair text-xl md:text-2xl font-bold text-charcoal text-center mb-4">Our Culture</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="text-center">
                                <p className="text-3xl mb-2">🚀</p>
                                <p className="text-text-light text-sm">Innovation-driven environment where ideas are valued</p>
                            </div>
                            <div className="text-center">
                                <p className="text-3xl mb-2">🌱</p>
                                <p className="text-text-light text-sm">Growth opportunities and continuous learning</p>
                            </div>
                            <div className="text-center">
                                <p className="text-3xl mb-2">🤝</p>
                                <p className="text-text-light text-sm">Collaborative team spirit and inclusive culture</p>
                            </div>
                        </div>
                    </div>

                    {/* How to Apply */}
                    <div className="bg-gold/10 p-6 rounded-lg text-center">
                        <h3 className="font-playfair text-lg font-bold text-charcoal mb-3">How to Apply</h3>
                        <p className="text-text-light text-sm mb-4">
                            Submit your resume and cover letter to <a href="mailto:careers@shopsphere.com" className="text-gold hover:underline">careers@shopsphere.com</a>
                        </p>
                        <p className="text-text-muted text-xs">
                            ShopSphere is an equal opportunity employer. We celebrate diversity and are committed to creating an inclusive environment.
                        </p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Careers