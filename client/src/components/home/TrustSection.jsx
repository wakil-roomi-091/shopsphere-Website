function TrustSection() {
    const trustItems = [
        { text: '30-DAY RETURNS', sub: 'Hassle-free exchanges' },
        { text: '2-YEAR WARRANTY', sub: 'Quality guaranteed' },
        { text: 'SECURE PAYMENT', sub: 'SSL encrypted checkout' },
        { text: 'CARBON NEUTRAL', sub: 'Eco-friendly shipping' },
    ]

    return (
        <section className="py-16 bg-warm-white border-y border-border">
            <div className="container-custom">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                    {trustItems.map((item, index) => (
                        <div key={index} className="space-y-1">
                            <div className="text-charcoal text-sm font-bold tracking-wide">
                                ✓ {item.text}
                            </div>
                            <div className="text-text-muted text-xs">
                                {item.sub}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default TrustSection