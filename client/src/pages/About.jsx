import Navbar from '../components/common/Navbar'

function About() {
    return (
        <>
            <Navbar />

            {/* Hero Section */}
            <div className="relative h-[45vh] min-h-[350px] bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&h=500&fit=crop&q=80")' }}>
                <div className="absolute inset-0 bg-black/45"></div>
                <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
                    <h1 className="font-playfair text-4xl md:text-6xl font-bold text-white mb-4">About ShopSphere</h1>
                    <p className="text-white/90 text-base md:text-lg max-w-2xl">
                        Timeless style, thoughtfully curated
                    </p>
                </div>
            </div>

            {/* Main Content */}
            <div className="min-h-screen bg-cream py-16 pb-24">
                <div className="container-custom max-w-4xl mx-auto px-4">

                    {/* Our Story */}
                    <div className="mb-16">
                        <h2 className="font-playfair text-3xl md:text-4xl font-bold text-charcoal text-center mb-6">Our Story</h2>
                        <div className="w-20 h-0.5 bg-gold mx-auto mb-8"></div>
                        <p className="text-text-light leading-relaxed text-center mb-6">
                            Founded in 2020, ShopSphere was born from a simple idea: fashion should be timeless,
                            not disposable. We believe in creating pieces that transcend seasons and trends,
                            becoming cherished staples in your wardrobe for years to come.
                        </p>
                        <p className="text-text-light leading-relaxed text-center">
                            What started as a small online boutique has grown into a destination for quality-conscious
                            shoppers who value craftsmanship, sustainability, and authentic style. Today, we're proud
                            to serve customers worldwide with thoughtfully curated collections from ethical brands
                            and independent designers.
                        </p>
                    </div>

                    {/* Our Mission */}
                    <div className="bg-white p-8 md:p-10 rounded-lg shadow-sm mb-16">
                        <h2 className="font-playfair text-2xl md:text-3xl font-bold text-charcoal text-center mb-4">Our Mission</h2>
                        <div className="w-16 h-0.5 bg-gold mx-auto mb-6"></div>
                        <p className="text-text-light leading-relaxed text-center italic">
                            "To empower individuals to express their authentic selves through mindful fashion choices,
                            while championing sustainability, fair practices, and lasting quality."
                        </p>
                    </div>

                    {/* Our Values */}
                    <div className="mb-16">
                        <h2 className="font-playfair text-3xl md:text-4xl font-bold text-charcoal text-center mb-6">Our Values</h2>
                        <div className="w-20 h-0.5 bg-gold mx-auto mb-10"></div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {/* Value 1 */}
                            <div className="text-center">
                                <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-8 h-8 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 13l4 4L19 7"></path>
                                    </svg>
                                </div>
                                <h3 className="font-playfair text-xl font-bold text-charcoal mb-3">Quality First</h3>
                                <p className="text-text-light text-sm leading-relaxed">
                                    We never compromise on materials or craftsmanship. Every piece is chosen for its durability and timeless appeal.
                                </p>
                            </div>

                            {/* Value 2 */}
                            <div className="text-center">
                                <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-8 h-8 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064"></path>
                                    </svg>
                                </div>
                                <h3 className="font-playfair text-xl font-bold text-charcoal mb-3">Sustainability</h3>
                                <p className="text-text-light text-sm leading-relaxed">
                                    We're committed to reducing our environmental impact through eco-friendly packaging and ethical sourcing.
                                </p>
                            </div>

                            {/* Value 3 */}
                            <div className="text-center">
                                <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-8 h-8 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
                                    </svg>
                                </div>
                                <h3 className="font-playfair text-xl font-bold text-charcoal mb-3">Community</h3>
                                <p className="text-text-light text-sm leading-relaxed">
                                    We believe in building genuine connections with our customers and supporting the communities we serve.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Stats Section */}
                    <div className="bg-charcoal py-12 px-8 rounded-lg text-center">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                            <div>
                                <div className="text-gold text-3xl md:text-4xl font-bold mb-2">5k+</div>
                                <p className="text-warm-white text-sm">Happy Customers</p>
                            </div>
                            <div>
                                <div className="text-gold text-3xl md:text-4xl font-bold mb-2">50+</div>
                                <p className="text-warm-white text-sm">Brand Partners</p>
                            </div>
                            <div>
                                <div className="text-gold text-3xl md:text-4xl font-bold mb-2">30+</div>
                                <p className="text-warm-white text-sm">Countries Shipped</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default About