import Navbar from '../components/common/Navbar'

function Sustainability() {
    return (
        <>
            <Navbar />

            {/* Hero Section */}
            <div className="relative h-[40vh] min-h-[300px] bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=1920&h=500&fit=crop&q=80")' }}>
                <div className="absolute inset-0 bg-green-900/50"></div>
                <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
                    <h1 className="font-playfair text-4xl md:text-6xl font-bold text-white mb-4">Sustainability</h1>
                    <p className="text-white/90 text-base md:text-lg max-w-2xl">
                        Fashion that cares for our planet
                    </p>
                </div>
            </div>

            <div className="min-h-screen bg-cream py-16 pb-24">
                <div className="container-custom max-w-5xl mx-auto px-4">
                    
                    {/* Our Commitment */}
                    <div className="text-center mb-12">
                        <h2 className="font-playfair text-2xl md:text-3xl font-bold text-charcoal mb-4">Our Commitment</h2>
                        <div className="w-16 h-0.5 bg-gold mx-auto mb-6"></div>
                        <p className="text-text-light leading-relaxed max-w-3xl mx-auto">
                            At ShopSphere, we believe that style and sustainability can coexist. 
                            We're committed to reducing our environmental impact while delivering 
                            the quality and design you love.
                        </p>
                    </div>

                    {/* Key Pillars */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                        <div className="bg-white p-6 rounded-lg border border-border text-center">
                            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-charcoal mb-2">Eco-Friendly Materials</h3>
                            <p className="text-text-light text-sm">Organic cotton, recycled polyester, and sustainable fabrics</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg border border-border text-center">
                            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-charcoal mb-2">Ethical Production</h3>
                            <p className="text-text-light text-sm">Fair wages and safe working conditions for all workers</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg border border-border text-center">
                            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <h3 className="font-bold text-charcoal mb-2">Carbon Neutral</h3>
                            <p className="text-text-light text-sm">Offsetting our carbon footprint through verified projects</p>
                        </div>
                    </div>

                    {/* Sustainable Practices */}
                    <div className="mb-12">
                        <h2 className="font-playfair text-2xl md:text-3xl font-bold text-charcoal text-center mb-8">Our Sustainable Practices</h2>
                        
                        <div className="space-y-6">
                            <div className="flex flex-col md:flex-row gap-4 bg-white p-5 rounded-lg border border-border">
                                <div className="md:w-1/4">
                                    <h3 className="font-bold text-charcoal text-lg">Packaging</h3>
                                </div>
                                <div className="md:w-3/4">
                                    <p className="text-text-light text-sm mb-2">
                                        100% recyclable and compostable packaging. No plastic bags or unnecessary wrapping.
                                    </p>
                                    <p className="text-text-muted text-xs">✓ FSC-certified cardboard ✓ Biodegradable mailers ✓ Recycled tissue paper</p>
                                </div>
                            </div>

                            <div className="flex flex-col md:flex-row gap-4 bg-white p-5 rounded-lg border border-border">
                                <div className="md:w-1/4">
                                    <h3 className="font-bold text-charcoal text-lg">Materials</h3>
                                </div>
                                <div className="md:w-3/4">
                                    <p className="text-text-light text-sm mb-2">
                                        Prioritizing sustainable materials that reduce water usage and chemical impact.
                                    </p>
                                    <p className="text-text-muted text-xs">✓ Organic cotton ✓ Tencel ✓ Recycled nylon ✓ Linen</p>
                                </div>
                            </div>

                            <div className="flex flex-col md:flex-row gap-4 bg-white p-5 rounded-lg border border-border">
                                <div className="md:w-1/4">
                                    <h3 className="font-bold text-charcoal text-lg">Manufacturing</h3>
                                </div>
                                <div className="md:w-3/4">
                                    <p className="text-text-light text-sm mb-2">
                                        Partnering with factories that share our commitment to ethical and sustainable production.
                                    </p>
                                    <p className="text-text-muted text-xs">✓ WRAP certified ✓ Solar-powered facilities ✓ Water recycling systems</p>
                                </div>
                            </div>

                            <div className="flex flex-col md:flex-row gap-4 bg-white p-5 rounded-lg border border-border">
                                <div className="md:w-1/4">
                                    <h3 className="font-bold text-charcoal text-lg">End of Life</h3>
                                </div>
                                <div className="md:w-3/4">
                                    <p className="text-text-light text-sm mb-2">
                                        Encouraging circular fashion through our take-back and recycling program.
                                    </p>
                                    <p className="text-text-muted text-xs">✓ Clothing recycling ✓ Repair services ✓ Donation partnerships</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Impact Numbers */}
                    <div className="bg-green-50 p-8 rounded-lg mb-12">
                        <h2 className="font-playfair text-2xl font-bold text-charcoal text-center mb-8">Our Impact So Far</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-center">
                            <div>
                                <div className="text-3xl font-bold text-green-600 mb-1">50k+</div>
                                <p className="text-text-light text-sm">Plastic bottles recycled</p>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-green-600 mb-1">10k+</div>
                                <p className="text-text-light text-sm">Trees planted</p>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-green-600 mb-1">100%</div>
                                <p className="text-text-light text-sm">Carbon neutral shipping</p>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-green-600 mb-1">30%</div>
                                <p className="text-text-light text-sm">Less water usage</p>
                            </div>
                        </div>
                    </div>

                    {/* Certifications */}
                    <div className="text-center mb-12">
                        <h2 className="font-playfair text-2xl md:text-3xl font-bold text-charcoal mb-6">Certifications & Partnerships</h2>
                        <div className="flex flex-wrap justify-center gap-8">
                            <div className="text-center">
                                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-2 border border-border">
                                    <span className="text-xs font-bold text-charcoal">GOTS</span>
                                </div>
                                <p className="text-text-muted text-xs">Organic Certified</p>
                            </div>
                            <div className="text-center">
                                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-2 border border-border">
                                    <span className="text-xs font-bold text-charcoal">B Corp</span>
                                </div>
                                <p className="text-text-muted text-xs">Pending 2025</p>
                            </div>
                            <div className="text-center">
                                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-2 border border-border">
                                    <span className="text-xs font-bold text-charcoal">1% for the Planet</span>
                                </div>
                                <p className="text-text-muted text-xs">Member</p>
                            </div>
                        </div>
                    </div>

                    {/* Learn More */}
                    <div className="bg-white p-6 rounded-lg border border-border text-center">
                        <h3 className="font-playfair text-lg font-bold text-charcoal mb-2">Want to learn more?</h3>
                        <p className="text-text-light text-sm mb-4">
                            Have questions about our sustainability practices or want to partner with us?
                        </p>
                        <a href="/contact" className="inline-block px-6 py-2 bg-charcoal text-warm-white text-sm font-bold tracking-wide uppercase hover:bg-gold transition-colors">
                            Contact Us
                        </a>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Sustainability