function FeaturesSection() {
    const features = [
        { title: 'FREE SHIPPING', desc: 'On all orders over $100 worldwide' },
        { title: 'EASY RETURNS', desc: '30-day return policy, no questions asked' },
        { title: 'ETHICAL SOURCING', desc: 'Sustainable materials & fair production' },
        { title: '24/7 SUPPORT', desc: 'Dedicated team ready to assist you' },
    ]

    return (
        <section className="py-16 bg-warm-white border-y border-border">
            <div className="container-custom">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                    {features.map((feature, index) => (
                        <div key={index} className="space-y-2">
                            <h3 className="font-playfair text-base font-bold text-charcoal tracking-wide">
                                {feature.title}
                            </h3>
                            <p className="text-text-light text-xs font-normal">
                                {feature.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default FeaturesSection