import { useState, useEffect, useContext } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../../hooks/useCart'
import { useWishlist } from '../../hooks/useWishlist'
import { CartContext } from '../../context/CartContext'

function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [user, setUser] = useState(() => {
        const userInfo = localStorage.getItem('userInfo')
        return userInfo ? JSON.parse(userInfo) : null
    })
    const [searchQuery, setSearchQuery] = useState('')
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [mobileSearchOpen, setMobileSearchOpen] = useState(false)
    const { getCartCount } = useCart()
    const { wishlist } = useWishlist()
    const { clearCartForLogout } = useContext(CartContext)
    const location = useLocation()

    // Check if on admin page
    const isAdminPage = location.pathname.startsWith('/admin')

    const getActivePage = () => {
        const currentPath = window.location.pathname
        if (currentPath === '/') return 'home'
        if (currentPath === '/shop') return 'shop'
        if (currentPath === '/collections') return 'collections'
        if (currentPath === '/journal') return 'journal'
        if (currentPath === '/profile') return 'profile'
        if (currentPath.startsWith('/admin')) return 'admin'
        return 'home'
    }

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)

        const handleStorageChange = () => {
            const userInfo = localStorage.getItem('userInfo')
            setUser(userInfo ? JSON.parse(userInfo) : null)
        }
        window.addEventListener('storage', handleStorageChange)

        return () => {
            window.removeEventListener('scroll', handleScroll)
            window.removeEventListener('storage', handleStorageChange)
        }
    }, [])

    // Close mobile menu when window resizes to desktop
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setMobileMenuOpen(false)
                setMobileSearchOpen(false)
            }
        }
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'unset'
        }
        return () => {
            document.body.style.overflow = 'unset'
        }
    }, [mobileMenuOpen])

    const handleLogout = () => {
        clearCartForLogout()
        localStorage.removeItem('userToken')
        localStorage.removeItem('userInfo')
        setUser(null)
        setMobileMenuOpen(false)
        window.location.href = '/'
    }

    const handleSearch = (e) => {
        e.preventDefault()
        if (searchQuery.trim()) {
            window.location.href = `/shop?search=${encodeURIComponent(searchQuery.trim())}`
            setMobileMenuOpen(false)
            setMobileSearchOpen(false)
        }
    }

    const closeMenu = () => setMobileMenuOpen(false)

    const activePage = getActivePage()

    // Navigation links array for reuse
    const navLinks = [
        { name: 'Home', path: '/', key: 'home' },
        { name: 'Shop', path: '/shop', key: 'shop' },
        { name: 'Collections', path: '/collections', key: 'collections' },
        { name: 'Journal', path: '/journal', key: 'journal' },
    ]

    // Don't render navbar on mobile admin pages
    if (isAdminPage && window.innerWidth < 768) {
        return null;
    }

    return (
        <>
            <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-cream/95 backdrop-blur-md py-4 shadow-sm' : 'bg-cream py-5'
                } border-b border-border`}>
                <div className="container-custom flex justify-between items-center">
                    {/* Logo */}
                    <Link to="/" className="font-playfair text-2xl font-extrabold tracking-tight text-charcoal hover:text-gold transition-colors">
                        SHOPSPHERE
                    </Link>

                    {/* Nav Links - Desktop */}
                    <ul className="hidden md:flex gap-8 items-center">
                        {navLinks.map((link) => (
                            <li key={link.key}>
                                <Link
                                    to={link.path}
                                    className={`text-sm font-medium tracking-wide transition-colors hover:text-gold relative ${activePage === link.key
                                        ? 'text-gold after:content-[""] after:absolute after:bottom-[-8px] after:left-0 after:w-full after:h-0.5 after:bg-gold'
                                        : 'text-text'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                        {user?.role?.toLowerCase() === 'admin' && (
                            <li>
                                <Link
                                    to="/admin"
                                    className={`text-sm font-medium tracking-wide transition-colors hover:text-gold relative ${activePage === 'admin'
                                        ? 'text-gold after:content-[""] after:absolute after:bottom-[-8px] after:left-0 after:w-full after:h-0.5 after:bg-gold'
                                        : 'text-text'
                                        }`}
                                >
                                    Admin
                                </Link>
                            </li>
                        )}
                    </ul>

                    {/* Right Section */}
                    <div className="flex items-center gap-4 md:gap-6">
                        {/* Search Input - Desktop */}
                        <form onSubmit={handleSearch} className="hidden md:block">
                            <div className="relative">
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search products..."
                                    className="w-56 bg-cream border border-border rounded-md py-2 pl-4 pr-10 text-text text-sm outline-none focus:border-gold focus:bg-warm-white transition-all"
                                />
                                <button
                                    type="submit"
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-text-light hover:text-gold transition-colors"
                                    aria-label="Search"
                                >
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                        <circle cx="10" cy="10" r="7" />
                                        <line x1="21" y1="21" x2="15" y2="15" />
                                    </svg>
                                </button>
                            </div>
                        </form>

                        {/* Icons */}
                        <div className="flex items-center gap-3 md:gap-4">
                            {/* Mobile Search Icon - Now toggles search input */}
                            <button
                                onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
                                className="md:hidden text-text hover:text-gold transition-colors"
                                aria-label="Search"
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <circle cx="10" cy="10" r="7" />
                                    <line x1="21" y1="21" x2="15" y2="15" />
                                </svg>
                            </button>

                            <Link to="/wishlist" className="relative text-text hover:text-gold transition-colors" aria-label="Wishlist">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                                </svg>
                                {wishlist.length > 0 && (
                                    <span className="absolute -top-2 -right-3 bg-gold text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                                        {wishlist.length}
                                    </span>
                                )}
                            </Link>

                            {/* Cart Icon */}
                            <Link to="/cart" className="relative text-text hover:text-gold transition-colors" aria-label="Cart">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <circle cx="9" cy="21" r="1" />
                                    <circle cx="20" cy="21" r="1" />
                                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                                </svg>
                                <span className="absolute -top-2 -right-3 bg-gold text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                                    {getCartCount()}
                                </span>
                            </Link>
                        </div>

                        {/* Divider - Desktop */}
                        <div className="w-px h-6 bg-border hidden md:block"></div>

                        {/* Sign In/Logout Button - Desktop */}
                        <div className="hidden md:block">
                            {user ? (
                                <div className="flex items-center gap-3">
                                    <Link
                                        to="/profile"
                                        className="text-text-light text-sm hover:text-gold transition-colors"
                                    >
                                        Hi, {user.name?.split(' ')[0] || 'User'}
                                    </Link>
                                    <button
                                        onClick={handleLogout}
                                        className="px-5 py-2 bg-charcoal text-warm-white text-sm font-semibold tracking-wide rounded-md transition-all duration-300 hover:bg-gold hover:-translate-y-0.5 hover:shadow-md"
                                    >
                                        Logout
                                    </button>
                                </div>
                            ) : (
                                <Link
                                    to="/login"
                                    className="px-5 py-2 bg-charcoal text-warm-white text-sm font-semibold tracking-wide rounded-md transition-all duration-300 hover:bg-gold hover:-translate-y-0.5 hover:shadow-md"
                                >
                                    Sign In
                                </Link>
                            )}
                        </div>

                        {/* Hamburger Menu Button - Mobile */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden flex flex-col items-center justify-center w-8 h-8 text-text hover:text-gold transition-colors focus:outline-none"
                            aria-label="Menu"
                        >
                            <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
                            <span className={`block w-5 h-0.5 bg-current transition-all duration-300 my-1 ${mobileMenuOpen ? 'opacity-0' : ''}`} />
                            <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Search Bar - Toggleable */}
            <div className={`fixed top-[72px] left-0 right-0 z-40 bg-cream border-b border-border transition-all duration-300 md:hidden ${mobileSearchOpen ? 'opacity-100 visible py-4' : 'opacity-0 invisible py-0'}`}>
                <div className="container-custom">
                    <form onSubmit={handleSearch} className="relative">
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search products..."
                            className="w-full bg-warm-white border border-border rounded-md py-3 pl-4 pr-12 text-text text-base outline-none focus:border-gold"
                            autoFocus={mobileSearchOpen}
                        />
                        <button
                            type="submit"
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-text-light hover:text-gold transition-colors"
                            aria-label="Search"
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <circle cx="10" cy="10" r="7" />
                                <line x1="21" y1="21" x2="15" y2="15" />
                            </svg>
                        </button>
                    </form>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <div
                className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 md:hidden ${mobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
                    }`}
                onClick={closeMenu}
            />

            {/* Mobile Menu Drawer */}
            <div
                className={`fixed top-0 right-0 h-full w-80 bg-cream z-50 shadow-xl transition-transform duration-300 ease-out md:hidden ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}
            >
                <div className="flex flex-col h-full">
                    {/* Mobile Menu Header */}
                    <div className="flex justify-between items-center p-5 border-b border-border">
                        <Link
                            to="/"
                            className="font-playfair text-xl font-extrabold tracking-tight text-charcoal"
                            onClick={closeMenu}
                        >
                            SHOPSPHERE
                        </Link>
                        <button
                            onClick={closeMenu}
                            className="p-2 text-text hover:text-gold transition-colors"
                            aria-label="Close menu"
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                        </button>
                    </div>

                    {/* Mobile Search Form */}
                    <div className="p-5 border-b border-border">
                        <form onSubmit={handleSearch} className="relative">
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search products..."
                                className="w-full bg-warm-white border border-border rounded-md py-3 pl-4 pr-10 text-text text-sm outline-none focus:border-gold"
                            />
                            <button
                                type="submit"
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-light hover:text-gold transition-colors"
                                aria-label="Search"
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <circle cx="10" cy="10" r="7" />
                                    <line x1="21" y1="21" x2="15" y2="15" />
                                </svg>
                            </button>
                        </form>
                    </div>

                    {/* Mobile Navigation Links */}
                    <ul className="flex-1 py-5">
                        {navLinks.map((link) => (
                            <li key={link.key}>
                                <Link
                                    to={link.path}
                                    onClick={closeMenu}
                                    className={`block px-5 py-3 text-base font-medium tracking-wide transition-colors hover:bg-warm-white hover:text-gold ${activePage === link.key
                                        ? 'text-gold bg-warm-white border-l-4 border-gold'
                                        : 'text-text'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                        {user?.role?.toLowerCase() === 'admin' && (
                            <li>
                                <Link
                                    to="/admin"
                                    onClick={closeMenu}
                                    className={`block px-5 py-3 text-base font-medium tracking-wide transition-colors hover:bg-warm-white hover:text-gold ${activePage === 'admin'
                                        ? 'text-gold bg-warm-white border-l-4 border-gold'
                                        : 'text-text'
                                        }`}
                                >
                                    Admin Dashboard
                                </Link>
                            </li>
                        )}
                    </ul>

                    {/* Mobile Auth Section */}
                    <div className="p-5 border-t border-border">
                        {user ? (
                            <div className="space-y-3">
                                <Link
                                    to="/profile"
                                    onClick={closeMenu}
                                    className="block px-4 py-2 text-text hover:text-gold transition-colors"
                                >
                                    My Profile
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="w-full px-4 py-3 bg-charcoal text-warm-white text-sm font-semibold tracking-wide rounded-md transition-all duration-300 hover:bg-gold"
                                >
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <Link
                                to="/login"
                                onClick={closeMenu}
                                className="block w-full px-4 py-3 bg-charcoal text-warm-white text-sm font-semibold tracking-wide rounded-md transition-all duration-300 hover:bg-gold text-center"
                            >
                                Sign In
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </>
    )
}

export default Navbar