import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { ToastContext } from '../../context/ToastContext'

function Footer() {
    const { showToast } = useContext(ToastContext)

    const handleSubscribe = async () => {
        const emailInput = document.getElementById('footerEmail');
        const email = emailInput?.value;

        if (!email) {
            showToast('Please enter your email address.', 'error');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showToast('Please enter a valid email address.', 'error');
            return;
        }

        try {
            const response = await fetch('http://localhost:5000/api/newsletter/subscribe', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email })
            });

            const data = await response.json();

            if (response.ok) {
                showToast(data.message || `Thanks for subscribing! Check your email for 15% off.`, 'success');
                emailInput.value = '';
            } else {
                showToast(data.message || 'Subscription failed. Please try again.', 'error');
            }
        } catch (error) {
            console.error('Error subscribing:', error);
            showToast('Network error. Please try again.', 'error');
        }
    };

    return (
        <footer className="pt-16 pb-8 bg-warm-white border-t border-border">
            <div className="container-custom">
                {/* Footer Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
                    {/* Brand Column */}
                    <div className="lg:col-span-2">
                        <Link to="/">
                            <h3 className="font-playfair text-2xl font-bold text-charcoal mb-4 hover:text-gold transition-colors cursor-pointer">SHOPSPHERE</h3>
                        </Link>
                        <p className="text-text-light text-sm leading-relaxed max-w-md">
                            Your destination for timeless style. We believe in quality over quantity,
                            crafting pieces that last beyond the season.
                        </p>
                    </div>

                    {/* Shop Links */}
                    <div>
                        <h4 className="font-playfair text-base font-bold text-charcoal mb-4">SHOP</h4>
                        <ul className="space-y-2">
                            <li><Link to="/shop?sort=newest" className="text-text-light text-sm hover:text-gold transition-colors">New Arrivals</Link></li>
                            <li><Link to="/shop?sort=bestselling" className="text-text-light text-sm hover:text-gold transition-colors">Bestsellers</Link></li>
                            <li><Link to="/shop?category=sale" className="text-text-light text-sm hover:text-gold transition-colors">Sale</Link></li>
                            <li><Link to="/shop" className="text-text-light text-sm hover:text-gold transition-colors">Gift Cards</Link></li>
                        </ul>
                    </div>

                    {/* Support Links */}
                    <div>
                        <h4 className="font-playfair text-base font-bold text-charcoal mb-4">SUPPORT</h4>
                        <ul className="space-y-2">
                            <li><Link to="/contact" className="text-text-light text-sm hover:text-gold transition-colors">Contact Us</Link></li>
                            <li><Link to="/shipping" className="text-text-light text-sm hover:text-gold transition-colors">Shipping</Link></li>
                            <li><Link to="/returns" className="text-text-light text-sm hover:text-gold transition-colors">Returns</Link></li>
                            <li><Link to="/size-guide" className="text-text-light text-sm hover:text-gold transition-colors">Size Guide</Link></li>
                        </ul>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h4 className="font-playfair text-base font-bold text-charcoal mb-4">COMPANY</h4>
                        <ul className="space-y-2">
                            <li><Link to="/about" className="text-text-light text-sm hover:text-gold transition-colors">About Us</Link></li>
                            <li><Link to="/careers" className="text-text-light text-sm hover:text-gold transition-colors">Careers</Link></li>
                            <li><Link to="/sustainability" className="text-text-light text-sm hover:text-gold transition-colors">Sustainability</Link></li>
                            <li><Link to="/press" className="text-text-light text-sm hover:text-gold transition-colors">Press</Link></li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Section - Newsletter + Social */}
                <div className="pt-8 border-t border-border">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                        {/* Newsletter */}
                        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                            <input
                                type="email"
                                id="footerEmail"
                                placeholder="Your email address"
                                className="px-4 py-3 w-72 bg-cream border border-border text-text text-sm focus:outline-none focus:border-gold"
                            />
                            <button
                                onClick={handleSubscribe}
                                className="px-6 py-3 bg-charcoal text-warm-white text-xs font-bold tracking-wide uppercase hover:bg-gold transition-colors"
                            >
                                Subscribe
                            </button>
                        </div>

                        {/* Social Links */}
                        <div className="flex gap-6">
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-text-light hover:text-gold transition-colors" aria-label="Instagram">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                                </svg>
                            </a>
                            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-text-light hover:text-gold transition-colors" aria-label="Twitter">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
                                </svg>
                            </a>
                            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-text-light hover:text-gold transition-colors" aria-label="Facebook">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                                </svg>
                            </a>
                            <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" className="text-text-light hover:text-gold transition-colors" aria-label="Pinterest">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M8 12a4 4 0 1 0 8 0 4 4 0 0 0-8 0z"></path>
                                    <path d="M2 16.2L6 12"></path>
                                    <path d="M18 12l4 4.2"></path>
                                    <path d="M12 2v4"></path>
                                    <path d="M12 18v4"></path>
                                    <path d="M4.8 6L8 9.6"></path>
                                    <path d="M16 9.6L19.2 6"></path>
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Copyright */}
                    <div className="text-center mt-8 pt-6 border-t border-border">
                        <p className="text-text-muted text-xs">
                            © 2026 ShopSphere. All rights reserved. Crafted with care.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer