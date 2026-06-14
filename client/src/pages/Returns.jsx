import Navbar from '../components/common/Navbar'

function Returns() {
    return (
        <>
            <Navbar />

            {/* Hero Section */}
            <div className="relative h-[35vh] min-h-[250px] bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1587293852726-70cdb0c3e0e6?w=1920&h=400&fit=crop&q=80")' }}>
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
                    <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-3">Returns & Refunds</h1>
                    <p className="text-white/90 text-base max-w-2xl">
                        Hassle-free returns within 30 days
                    </p>
                </div>
            </div>

            <div className="min-h-screen bg-cream py-16 pb-24">
                <div className="container-custom max-w-4xl mx-auto px-4">

                    {/* Policy Summary */}
                    <div className="bg-white p-6 rounded-lg border border-border mb-10 text-center">
                        <svg className="w-12 h-12 text-gold mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        <h2 className="font-playfair text-2xl font-bold text-charcoal mb-2">30-Day Return Policy</h2>
                        <p className="text-text-light text-sm">
                            Not completely satisfied? You have 30 days from delivery to return your item for a full refund.
                        </p>
                    </div>

                    {/* Return Process */}
                    <div className="mb-12">
                        <h2 className="font-playfair text-2xl md:text-3xl font-bold text-charcoal text-center mb-4">How to Return an Item</h2>
                        <div className="w-16 h-0.5 bg-gold mx-auto mb-8"></div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="text-center">
                                <div className="w-12 h-12 rounded-full bg-gold text-white flex items-center justify-center mx-auto mb-4 text-xl font-bold">1</div>
                                <h3 className="font-bold text-charcoal mb-2">Start Your Return</h3>
                                <p className="text-text-light text-sm">
                                    Log into your account and go to Order History. Select the item you wish to return.
                                </p>
                            </div>

                            <div className="text-center">
                                <div className="w-12 h-12 rounded-full bg-gold text-white flex items-center justify-center mx-auto mb-4 text-xl font-bold">2</div>
                                <h3 className="font-bold text-charcoal mb-2">Pack Your Item</h3>
                                <p className="text-text-light text-sm">
                                    Pack the item in original packaging with all tags attached. Include the return slip.
                                </p>
                            </div>

                            <div className="text-center">
                                <div className="w-12 h-12 rounded-full bg-gold text-white flex items-center justify-center mx-auto mb-4 text-xl font-bold">3</div>
                                <h3 className="font-bold text-charcoal mb-2">Ship It Back</h3>
                                <p className="text-text-light text-sm">
                                    Use the provided return label or ship to our returns center. We'll process your refund within 5-7 business days.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Return Conditions */}
                    <div className="mb-12">
                        <h2 className="font-playfair text-xl md:text-2xl font-bold text-charcoal mb-4">Return Conditions</h2>
                        <div className="space-y-3 text-text-light text-sm">
                            <p>✅ Items must be returned within 30 days of delivery</p>
                            <p>✅ Items must be unworn, unwashed, and in original condition</p>
                            <p>✅ All original tags and packaging must be attached</p>
                            <p>✅ Swimwear and undergarments must have hygiene liners intact</p>
                            <p>✅ Final sale items cannot be returned (marked clearly on product page)</p>
                            <p>✅ Gift cards are non-refundable</p>
                        </div>
                    </div>

                    {/* Refund Information */}
                    <div className="mb-12">
                        <h2 className="font-playfair text-xl md:text-2xl font-bold text-charcoal mb-4">Refund Information</h2>
                        <div className="space-y-3 text-text-light text-sm">
                            <p><span className="font-semibold text-charcoal">Processing Time:</span> Refunds are processed within 5-7 business days after we receive your return</p>
                            <p><span className="font-semibold text-charcoal">Original Payment Method:</span> Refunds will be issued to your original payment method</p>
                            <p><span className="font-semibold text-charcoal">Shipping Costs:</span> Original shipping fees are non-refundable unless the return is due to our error</p>
                            <p><span className="font-semibold text-charcoal">Return Shipping:</span> Customer is responsible for return shipping costs unless item is defective</p>
                            <p><span className="font-semibold text-charcoal">Store Credit:</span> Choose store credit for instant processing and an extra 10% bonus</p>
                        </div>
                    </div>

                    {/* Exchanges */}
                    <div className="bg-gold/10 p-6 rounded-lg mb-12">
                        <h3 className="font-playfair text-xl font-bold text-charcoal mb-3 text-center">Exchanges</h3>
                        <p className="text-text-light text-sm text-center mb-4">
                            Want a different size or color? The fastest way is to return your item and place a new order.
                            Once your return is accepted, you'll receive a refund and can purchase the correct item.
                        </p>
                        <div className="text-center">
                            <a href="/shop" className="inline-block px-6 py-2 bg-charcoal text-warm-white text-sm font-bold tracking-wide uppercase hover:bg-gold transition-colors">
                                Shop Now
                            </a>
                        </div>
                    </div>

                    {/* Defective Items */}
                    <div className="mb-12">
                        <h2 className="font-playfair text-xl md:text-2xl font-bold text-charcoal mb-4">Damaged or Defective Items</h2>
                        <p className="text-text-light text-sm mb-3">
                            If you received a damaged, defective, or incorrect item, please contact us immediately:
                        </p>
                        <div className="space-y-2 text-text-light text-sm">
                            <p>📸 Take photos of the damage or defect</p>
                            <p>📧 Email us at <a href="mailto:returns@shopsphere.com" className="text-gold hover:underline">returns@shopsphere.com</a> within 7 days of delivery</p>
                            <p>📝 Include your order number and photos in the email</p>
                        </div>
                    </div>

                    {/* FAQ */}
                    <div className="mb-12">
                        <h2 className="font-playfair text-xl md:text-2xl font-bold text-charcoal mb-4">Frequently Asked Questions</h2>

                        <div className="space-y-4">
                            <div>
                                <h4 className="font-semibold text-charcoal mb-1">How long does it take to process a return?</h4>
                                <p className="text-text-light text-sm">Once we receive your return, please allow 5-7 business days for inspection and processing. You'll receive email notifications at each step.</p>
                            </div>

                            <div>
                                <h4 className="font-semibold text-charcoal mb-1">Can I return sale items?</h4>
                                <p className="text-text-light text-sm">Items marked "Final Sale" cannot be returned. Regular sale items follow the same 30-day return policy.</p>
                            </div>

                            <div>
                                <h4 className="font-semibold text-charcoal mb-1">Do I need a printer for the return label?</h4>
                                <p className="text-text-light text-sm">Yes, you'll need to print the return label. If you don't have a printer, you can request a QR code for drop-off at select locations.</p>
                            </div>

                            <div>
                                <h4 className="font-semibold text-charcoal mb-1">What if I lost my return slip?</h4>
                                <p className="text-text-light text-sm">No problem! Log into your account, go to Order History, and print a new return slip. Or email us for assistance.</p>
                            </div>
                        </div>
                    </div>

                    {/* Contact Support */}
                    <div className="bg-white p-6 rounded-lg border border-border text-center">
                        <h3 className="font-playfair text-lg font-bold text-charcoal mb-2">Need Help With Your Return?</h3>
                        <p className="text-text-light text-sm mb-3">
                            Our customer service team is here to help Monday-Friday, 9am-6pm EST.
                        </p>
                        <div className="space-x-3">
                            <a href="/contact" className="inline-block px-6 py-2 bg-charcoal text-warm-white text-sm font-bold tracking-wide uppercase hover:bg-gold transition-colors">
                                Contact Us
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Returns