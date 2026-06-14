function TestimonialsSection() {
    const testimonials = [
        {
            id: 1,
            name: "Sarah Johnson",
            initials: "SJ",
            title: "Verified Buyer",
            rating: 5,
            text: "Absolutely in love with my purchase! The quality is exceptional and the shipping was faster than expected. Will definitely be ordering again.",
        },
        {
            id: 2,
            name: "Michael Chen",
            initials: "MC",
            title: "Repeat Customer",
            rating: 5,
            text: "ShopSphere has become my go-to for timeless pieces. Their customer service is outstanding and the quality is unmatched for the price point.",
        },
        {
            id: 3,
            name: "Emma Davis",
            initials: "ED",
            title: "First-time Shopper",
            rating: 5,
            text: "The attention to detail and packaging made me feel like I was unwrapping a gift. The leather journal exceeded all my expectations.",
        },
    ]

    return (
        <section className="py-20 bg-cream">
            <div className="container-custom">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <div className="section-tag">TESTIMONIALS</div>
                    <h2 className="section-title">What Our Customers Say</h2>
                    <p className="section-desc">
                        Join thousands of satisfied shoppers worldwide
                    </p>
                </div>

                {/* Testimonials Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {testimonials.map((testimonial) => (
                        <div
                            key={testimonial.id}
                            className="p-6 bg-warm-white border border-border transition-all duration-300 hover:border-gold-light hover:shadow-md"
                        >
                            {/* Stars */}
                            <div className="text-gold text-sm tracking-wide mb-4">
                                {'★'.repeat(testimonial.rating)}
                            </div>

                            {/* Text */}
                            <p className="text-text text-sm leading-relaxed mb-5">
                                "{testimonial.text}"
                            </p>

                            {/* Author */}
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-cream flex items-center justify-center font-bold text-gold text-sm">
                                    {testimonial.initials}
                                </div>
                                <div>
                                    <div className="font-bold text-charcoal text-sm">
                                        {testimonial.name}
                                    </div>
                                    <div className="text-text-muted text-[0.7rem]">
                                        {testimonial.title}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default TestimonialsSection