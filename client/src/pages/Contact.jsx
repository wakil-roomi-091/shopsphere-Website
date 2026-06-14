import { useState, useContext } from 'react'
import Navbar from '../components/common/Navbar'
import { ToastContext } from '../context/ToastContext'

function Contact() {
    const { showToast } = useContext(ToastContext)
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    })
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        // Basic validation
        if (!formData.name || !formData.email || !formData.message) {
            showToast('Please fill in all required fields.', 'error')
            return
        }

        setIsSubmitting(true)

        // Simulate form submission (you can replace with actual API call)
        setTimeout(() => {
            showToast(`Thanks ${formData.name}! We'll get back to you within 24 hours.`, 'success')
            setFormData({
                name: '',
                email: '',
                subject: '',
                message: ''
            })
            setIsSubmitting(false)
        }, 1000)
    }

    return (
        <>
            <Navbar />

            {/* Hero Section */}
            <div className="relative h-[35vh] min-h-[250px] bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1920&h=400&fit=crop&q=80")' }}>
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
                    <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-3">Contact Us</h1>
                    <p className="text-white/90 text-base max-w-2xl">
                        We'd love to hear from you
                    </p>
                </div>
            </div>

            <div className="min-h-screen bg-cream py-16 pb-24">
                <div className="container-custom max-w-6xl mx-auto px-4">

                    {/* Two Column Layout */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

                        {/* Left Column - Contact Form */}
                        <div>
                            <h2 className="font-playfair text-2xl md:text-3xl font-bold text-charcoal mb-4">Send us a message</h2>
                            <div className="w-16 h-0.5 bg-gold mb-6"></div>
                            <p className="text-text-light text-sm mb-8">
                                Have a question about an order, product, or just want to say hello?
                                Fill out the form and our team will get back to you within 24 hours.
                            </p>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <label className="block text-charcoal text-sm font-medium mb-2">
                                        Name <span className="text-gold">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 bg-white border border-border rounded-lg focus:outline-none focus:border-gold transition-colors"
                                        placeholder="Your full name"
                                    />
                                </div>

                                <div>
                                    <label className="block text-charcoal text-sm font-medium mb-2">
                                        Email <span className="text-gold">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 bg-white border border-border rounded-lg focus:outline-none focus:border-gold transition-colors"
                                        placeholder="your@email.com"
                                    />
                                </div>

                                <div>
                                    <label className="block text-charcoal text-sm font-medium mb-2">Subject</label>
                                    <input
                                        type="text"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 bg-white border border-border rounded-lg focus:outline-none focus:border-gold transition-colors"
                                        placeholder="What's this about?"
                                    />
                                </div>

                                <div>
                                    <label className="block text-charcoal text-sm font-medium mb-2">
                                        Message <span className="text-gold">*</span>
                                    </label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows="5"
                                        className="w-full px-4 py-3 bg-white border border-border rounded-lg focus:outline-none focus:border-gold transition-colors resize-none"
                                        placeholder="Tell us how we can help..."
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full py-3 bg-charcoal text-warm-white font-bold tracking-wide uppercase hover:bg-gold transition-colors disabled:bg-text-light disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? 'Sending...' : 'Send Message'}
                                </button>
                            </form>
                        </div>

                        {/* Right Column - Contact Info */}
                        <div>
                            <h2 className="font-playfair text-2xl md:text-3xl font-bold text-charcoal mb-4">Get in touch</h2>
                            <div className="w-16 h-0.5 bg-gold mb-6"></div>
                            <p className="text-text-light text-sm mb-8">
                                Prefer to reach us directly? Here are all the ways you can connect with our team.
                            </p>

                            {/* Contact Details */}
                            <div className="space-y-6 mb-8">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                                        <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-charcoal mb-1">Visit Us</h3>
                                        <p className="text-text-light text-sm">
                                            123 Fashion Avenue<br />
                                            Suite 100<br />
                                            New York, NY 10001<br />
                                            United States
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                                        <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-charcoal mb-1">Email Us</h3>
                                        <p className="text-text-light text-sm">
                                            hello@shopsphere.com<br />
                                            support@shopsphere.com
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                                        <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-charcoal mb-1">Call Us</h3>
                                        <p className="text-text-light text-sm">
                                            +1 (555) 123-4567<br />
                                            Mon-Fri, 9am - 6pm EST
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Business Hours */}
                            <div className="bg-white p-6 rounded-lg border border-border">
                                <h3 className="font-playfair text-lg font-bold text-charcoal mb-3">Business Hours</h3>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-text-light">Monday - Friday</span>
                                        <span className="text-charcoal">9:00 AM - 6:00 PM</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-text-light">Saturday</span>
                                        <span className="text-charcoal">10:00 AM - 4:00 PM</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-text-light">Sunday</span>
                                        <span className="text-charcoal">Closed</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Contact