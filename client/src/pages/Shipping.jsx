import Navbar from '../components/common/Navbar'

function Shipping() {
    return (
        <>
            <Navbar />

            {/* Hero Section */}
            <div className="relative h-[35vh] min-h-[250px] bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1920&h=400&fit=crop&q=80")' }}>
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
                    <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-3">Shipping Information</h1>
                    <p className="text-white/90 text-base max-w-2xl">
                        Fast, reliable delivery worldwide
                    </p>
                </div>
            </div>

            <div className="min-h-screen bg-cream py-16 pb-24">
                <div className="container-custom max-w-4xl mx-auto px-4">

                    {/* Shipping Options */}
                    <div className="mb-12">
                        <h2 className="font-playfair text-2xl md:text-3xl font-bold text-charcoal text-center mb-4">Shipping Options</h2>
                        <div className="w-16 h-0.5 bg-gold mx-auto mb-8"></div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-white p-6 rounded-lg border border-border text-center">
                                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                    </svg>
                                </div>
                                <h3 className="font-bold text-charcoal mb-2">Standard Shipping</h3>
                                <p className="text-2xl font-bold text-gold mb-2">$5.99</p>
                                <p className="text-text-light text-sm">3-7 business days</p>
                                <p className="text-text-muted text-xs mt-2">Free on orders $50+</p>
                            </div>

                            <div className="bg-white p-6 rounded-lg border-2 border-gold text-center relative">
                                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gold text-white text-xs px-3 py-1 rounded-full">
                                    Most Popular
                                </div>
                                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                </div>
                                <h3 className="font-bold text-charcoal mb-2">Express Shipping</h3>
                                <p className="text-2xl font-bold text-gold mb-2">$12.99</p>
                                <p className="text-text-light text-sm">2-3 business days</p>
                            </div>

                            <div className="bg-white p-6 rounded-lg border border-border text-center">
                                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 6M17 13l1.5 6M9 21h6M12 18v3" />
                                    </svg>
                                </div>
                                <h3 className="font-bold text-charcoal mb-2">Overnight Shipping</h3>
                                <p className="text-2xl font-bold text-gold mb-2">$24.99</p>
                                <p className="text-text-light text-sm">1-2 business days</p>
                            </div>
                        </div>
                    </div>

                    {/* Free Shipping Threshold */}
                    <div className="bg-gold/10 p-6 rounded-lg mb-12 text-center">
                        <svg className="w-12 h-12 text-gold mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 13l4 4L19 7" />
                        </svg>
                        <h3 className="font-playfair text-xl font-bold text-charcoal mb-2">Free Shipping on Orders Over $50</h3>
                        <p className="text-text-light text-sm">
                            Applies to standard shipping within the continental United States
                        </p>
                    </div>

                    {/* Delivery Information */}
                    <div className="space-y-8">
                        <div>
                            <h3 className="font-playfair text-xl font-bold text-charcoal mb-3">Domestic Shipping (USA)</h3>
                            <div className="space-y-2 text-text-light text-sm">
                                <p>• Orders are processed within 1-2 business days</p>
                                <p>• You'll receive a tracking number via email once your order ships</p>
                                <p>• We ship to all 50 states, including PO boxes and APO/FPO addresses</p>
                                <p>• Shipping times are estimates and may vary during holidays</p>
                            </div>
                        </div>

                        <div>
                            <h3 className="font-playfair text-xl font-bold text-charcoal mb-3">International Shipping</h3>
                            <div className="space-y-2 text-text-light text-sm">
                                <p>• We ship to over 50 countries worldwide</p>
                                <p>• International delivery: 7-14 business days</p>
                                <p>• Customs duties and taxes are the responsibility of the customer</p>
                                <p>• International shipping rates calculated at checkout</p>
                            </div>
                        </div>

                        <div>
                            <h3 className="font-playfair text-xl font-bold text-charcoal mb-3">Order Tracking</h3>
                            <div className="space-y-2 text-text-light text-sm">
                                <p>• Once your order ships, you'll receive a confirmation email with tracking information</p>
                                <p>• You can also track your order from your <a href="/profile" className="text-gold hover:underline">Account Dashboard</a></p>
                                <p>• Tracking updates may take 24 hours to appear after shipment</p>
                            </div>
                        </div>

                        <div>
                            <h3 className="font-playfair text-xl font-bold text-charcoal mb-3">Holiday Shipping</h3>
                            <div className="space-y-2 text-text-light text-sm">
                                <p>• During peak seasons (Black Friday, Christmas), please allow extra time for delivery</p>
                                <p>• Check our homepage for holiday shipping deadlines</p>
                                <p>• Expedited shipping is recommended for time-sensitive gifts</p>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-lg border border-border">
                            <h3 className="font-playfair text-lg font-bold text-charcoal mb-2">Questions About Shipping?</h3>
                            <p className="text-text-light text-sm mb-3">
                                Need help with your order or have special shipping requests?
                            </p>
                            <a href="/contact" className="inline-block px-6 py-2 bg-charcoal text-warm-white text-sm font-bold tracking-wide uppercase hover:bg-gold transition-colors">
                                Contact Support
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Shipping