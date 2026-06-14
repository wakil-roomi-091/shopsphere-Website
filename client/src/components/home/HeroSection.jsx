import { useNavigate } from 'react-router-dom'

function HeroSection() {
    const navigate = useNavigate()

    return (
        <section className="py-12">
            <div className="container-custom">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    {/* Left Content */}
                    <div className="animate-fade-up">
                        <div className="text-gold text-[0.7rem] font-bold tracking-[0.2em] uppercase mb-3">
                            SPRING SUMMER 2026
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-extrabold text-charcoal leading-tight mb-3">
                            Quality you can feel, style you can trust
                        </h1>

                        <p className="text-text-light text-base leading-relaxed mb-4 max-w-lg">
                            Ethically crafted essentials designed to last beyond the season.
                            From minimalist pieces to statement finds — made with purpose.
                        </p>

                        {/* Rating Badge */}
                        <div className="flex items-center gap-3 mb-4">
                            <div className="text-gold text-sm tracking-wide">★★★★★</div>
                            <div className="text-text-muted text-xs font-semibold">
                                Rated 4.9/5 by 12,000+ customers
                            </div>
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-wrap gap-4 mb-6">
                            <button
                                onClick={() => navigate('/shop')}
                                className="btn-primary"
                            >
                                Shop Collection
                            </button>
                            <button
                                onClick={() => navigate('/collections')}
                                className="btn-secondary"
                            >
                                View Lookbook
                            </button>
                        </div>

                        {/* Trust Bar */}
                        <div className="flex flex-wrap items-center gap-3 mb-4">
                            <span className="text-text-light text-xs font-medium">Free shipping worldwide</span>
                            <span className="w-1 h-1 bg-gold rounded-full"></span>
                            <span className="text-text-light text-xs font-medium">30-day returns</span>
                            <span className="w-1 h-1 bg-gold rounded-full"></span>
                            <span className="text-text-light text-xs font-medium">2-year warranty</span>
                        </div>

                        {/* Payment Badges */}
                        <div className="flex gap-2">
                            {['VISA', 'MASTERCARD', 'PAYPAL', 'AFTERPAY'].map((badge) => (
                                <span key={badge} className="px-3 py-1 bg-warm-white border border-border text-text-muted text-[0.65rem] font-semibold tracking-wide">
                                    {badge}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Right Content - Image Showcase - LARGER IMAGES */}
                    <div className="grid grid-cols-2 gap-3 animate-fade-up animation-delay-200">
                        <div className="row-span-2 relative overflow-hidden rounded-lg group">
                            <img
                                src="https://plus.unsplash.com/premium_photo-1683147813288-463127a0fd13?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                                alt="Featured Product"
                                className="w-full h-[520px] object-cover transition-transform duration-500 group-hover:scale-105"
                            />

                        </div>
                        <div className="relative overflow-hidden rounded-lg group">
                            <img
                                src="https://plus.unsplash.com/premium_photo-1673644093577-5f3b69ab5c35?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                                alt="Fashion"
                                className="w-full h-[250px] object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                        </div>
                        <div className="relative overflow-hidden rounded-lg group">
                            <img
                                src="https://media.istockphoto.com/id/615828186/photo/women-selecting-clothes-in-the-store.jpg?s=612x612&w=0&k=20&c=QPHD-nXg7DCc-uYL3Gl4lhKXLv41mQ7mJFoovmEm_88="
                                alt="Accessories"
                                className="w-full h-[250px] object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default HeroSection