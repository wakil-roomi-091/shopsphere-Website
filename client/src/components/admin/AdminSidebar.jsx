import { NavLink } from 'react-router-dom';
import { useState, useEffect } from 'react';

// Desktop Sidebar Component
const DesktopSidebar = ({ userName, userEmail, getInitials, menuItems }) => (
    <aside className="hidden md:flex md:flex-col w-64 bg-gray-900 min-h-screen flex-shrink-0">
        <div className="p-6 border-b border-gray-800">
            <h2 className="text-xl font-semibold text-white tracking-wide">ShopSphere</h2>
            <p className="text-xs text-gray-400 mt-1">Administrator Panel</p>
        </div>

        <nav className="flex-1 overflow-y-auto p-4">
            {menuItems.map((item) => (
                <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === '/admin'}
                    className={({ isActive }) =>
                        `flex items-center px-4 py-3 rounded-lg mb-1 transition-colors ${isActive
                            ? 'bg-gray-800 text-white'
                            : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                        }`
                    }
                >
                    <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                    </svg>
                    <span className="text-sm font-medium">{item.name}</span>
                </NavLink>
            ))}
        </nav>

        <div className="p-4 border-t border-gray-800 bg-gray-900">
            <div className="flex items-center">
                <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center">
                    <span className="text-sm font-medium text-white">{getInitials()}</span>
                </div>
                <div className="ml-3 flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{userName}</p>
                    {userEmail && (
                        <p className="text-xs text-gray-400 truncate">{userEmail}</p>
                    )}
                </div>
            </div>
        </div>
    </aside>
);

// Mobile Hamburger Button Component
const MobileMenuButton = ({ onClick }) => (
    <button
        onClick={onClick}
        className="md:hidden fixed top-4 left-4 z-50 flex flex-col items-center justify-center w-10 h-10 bg-gray-800 rounded-lg text-white hover:bg-gray-700 transition-colors shadow-lg"
        aria-label="Open menu"
    >
        <span className="block w-5 h-0.5 bg-current mb-1.5" />
        <span className="block w-5 h-0.5 bg-current mb-1.5" />
        <span className="block w-5 h-0.5 bg-current" />
    </button>
);

// Mobile Drawer Sidebar Component
const MobileDrawer = ({ isOpen, onClose, userName, userEmail, getInitials, menuItems }) => (
    <>
        {/* Overlay */}
        <div
            className={`fixed inset-0 bg-black/50 z-50 transition-opacity duration-300 md:hidden ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
                }`}
            onClick={onClose}
        />

        {/* Drawer */}
        <aside
            className={`fixed top-0 left-0 h-full w-72 bg-gray-900 z-50 shadow-xl transition-transform duration-300 ease-out md:hidden ${isOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
        >
            {/* Drawer Header */}
            <div className="flex justify-between items-center p-5 border-b border-gray-800">
                <div>
                    <h2 className="text-xl font-semibold text-white tracking-wide">ShopSphere</h2>
                    <p className="text-xs text-gray-400 mt-1">Administrator Panel</p>
                </div>
                <button
                    onClick={onClose}
                    className="p-2 text-gray-400 hover:text-white transition-colors"
                    aria-label="Close menu"
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                </button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto p-4 h-[calc(100%-180px)]">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.path === '/admin'}
                        onClick={onClose}
                        className={({ isActive }) =>
                            `flex items-center px-4 py-3 rounded-lg mb-1 transition-colors ${isActive
                                ? 'bg-gray-800 text-white'
                                : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                            }`
                        }
                    >
                        <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                        </svg>
                        <span className="text-sm font-medium">{item.name}</span>
                    </NavLink>
                ))}
            </nav>

            {/* User Info */}
            <div className="p-4 border-t border-gray-800 bg-gray-900 absolute bottom-0 left-0 right-0">
                <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center">
                        <span className="text-sm font-medium text-white">{getInitials()}</span>
                    </div>
                    <div className="ml-3 flex-1 min-w-0">
                        <p className="text-sm font-medium text-white truncate">{userName}</p>
                        {userEmail && (
                            <p className="text-xs text-gray-400 truncate">{userEmail}</p>
                        )}
                    </div>
                </div>
            </div>
        </aside>
    </>
);

const AdminSidebar = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // Derive user data directly during render - no useEffect needed
    const getUserData = () => {
        try {
            const userInfo = localStorage.getItem('userInfo');
            if (userInfo) {
                const parsed = JSON.parse(userInfo);
                return {
                    name: parsed.name || 'Administrator',
                    email: parsed.email || ''
                };
            }
        } catch (error) {
            console.error('Error parsing user info:', error);
        }
        return { name: 'Administrator', email: '' };
    };

    const userData = getUserData();
    const userName = userData.name;
    const userEmail = userData.email;

    // Close menu when resizing to desktop
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setMobileMenuOpen(false);
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [mobileMenuOpen]);

    const menuItems = [
        { path: '/admin', name: 'Dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
        { path: '/admin/users', name: 'Users', icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z' },
        { path: '/admin/products', name: 'Products', icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4' },
        { path: '/admin/collections', name: 'Collections', icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10' },
        { path: '/admin/orders', name: 'Orders', icon: 'M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z' },
        { path: '/admin/reviews', name: 'Reviews', icon: 'M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z' },
        { path: '/admin/jobs', name: 'Jobs', icon: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
        { path: '/admin/job-applications', name: 'Applications', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
        { path: '/admin/newsletter', name: 'Newsletter', icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
        { path: '/admin/articles', name: 'Articles', icon: 'M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z' },
        { path: '/admin/press', name: 'Press', icon: 'M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 8h6M7 12h4m-4 4h6' },
        { path: '/', name: 'Home', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
    ];

    const getInitials = () => {
        return userName.charAt(0).toUpperCase();
    };

    return (
        <>
            <DesktopSidebar
                userName={userName}
                userEmail={userEmail}
                getInitials={getInitials}
                menuItems={menuItems}
            />
            <MobileMenuButton onClick={() => setMobileMenuOpen(true)} />
            <MobileDrawer
                isOpen={mobileMenuOpen}
                onClose={() => setMobileMenuOpen(false)}
                userName={userName}
                userEmail={userEmail}
                getInitials={getInitials}
                menuItems={menuItems}
            />
        </>
    );
};

export default AdminSidebar;