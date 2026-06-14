import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/common/Navbar'
import { ToastContext } from '../context/ToastContext'
import { useContext } from 'react'

// Address Display Component
const AddressDisplay = ({ address }) => {
    const hasAddress = address?.street || address?.city || address?.country

    if (!hasAddress) {
        return <p className="text-text-light italic">No address saved</p>
    }

    const addressLines = []

    if (address.street) addressLines.push(address.street)

    const cityState = []
    if (address.city) cityState.push(address.city)
    if (address.state) cityState.push(address.state)
    if (cityState.length) addressLines.push(cityState.join(', '))

    const zipCountry = []
    if (address.zipCode) zipCountry.push(address.zipCode)
    if (address.country) zipCountry.push(address.country)
    if (zipCountry.length) addressLines.push(zipCountry.join(' - '))

    return (
        <div className="text-charcoal space-y-0.5">
            {addressLines.map((line, index) => (
                <p key={index}>{line}</p>
            ))}
        </div>
    )
}

function UserProfile() {
    const [user, setUser] = useState(null)
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)
    const [isEditing, setIsEditing] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        address: {
            street: '',
            city: '',
            state: '',
            zipCode: '',
            country: ''
        }
    })
    const navigate = useNavigate()
    const { showToast } = useContext(ToastContext)

    useEffect(() => {
        const fetchUserData = async () => {
            const token = localStorage.getItem('userToken')

            if (!token) {
                navigate('/login')
                return
            }

            try {
                // Fetch user profile
                const profileResponse = await fetch('http://localhost:5000/api/users/profile', {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                })

                if (!profileResponse.ok) {
                    throw new Error('Failed to fetch profile')
                }

                const profileData = await profileResponse.json()
                setUser(profileData)
                setFormData({
                    name: profileData.name || '',
                    email: profileData.email || '',
                    address: {
                        street: profileData.address?.street || '',
                        city: profileData.address?.city || '',
                        state: profileData.address?.state || '',
                        zipCode: profileData.address?.zipCode || '',
                        country: profileData.address?.country || ''
                    }
                })

                // Fetch user orders
                const ordersResponse = await fetch('http://localhost:5000/api/orders/myorders', {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                })

                if (ordersResponse.ok) {
                    const ordersData = await ordersResponse.json()
                    setOrders(ordersData)
                }
            } catch (error) {
                console.error('Error fetching user data:', error)
                showToast('Failed to load profile', 'error')
            } finally {
                setLoading(false)
            }
        }

        fetchUserData()
    }, [navigate, showToast])

    const handleInputChange = (e) => {
        const { name, value } = e.target
        if (name.includes('.')) {
            const [parent, child] = name.split('.')
            setFormData(prev => ({
                ...prev,
                [parent]: {
                    ...prev[parent],
                    [child]: value
                }
            }))
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: value
            }))
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        const token = localStorage.getItem('userToken')

        try {
            const response = await fetch('http://localhost:5000/api/users/profile', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    name: formData.name,
                    address: formData.address
                })
            })

            if (response.ok) {
                const updatedUser = await response.json()
                setUser(updatedUser)
                setIsEditing(false)
                showToast('Profile updated successfully', 'success')

                // Update localStorage
                const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}')
                userInfo.name = updatedUser.name
                localStorage.setItem('userInfo', JSON.stringify(userInfo))
            } else {
                showToast('Failed to update profile', 'error')
            }
        } catch (error) {
            console.error('Error updating profile:', error)
            showToast('Something went wrong', 'error')
        }
    }

    const getInitials = (name) => {
        return name
            ?.split(' ')
            .map(word => word[0])
            .join('')
            .toUpperCase()
            .slice(0, 2) || 'U'
    }

    const getStatusColor = (status) => {
        switch (status) {
            case 'pending': return 'bg-yellow-100 text-yellow-800'
            case 'processing': return 'bg-blue-100 text-blue-800'
            case 'shipped': return 'bg-purple-100 text-purple-800'
            case 'delivered': return 'bg-green-100 text-green-800'
            default: return 'bg-gray-100 text-gray-800'
        }
    }

    if (loading) {
        return (
            <>
                <Navbar />
                <div className="min-h-screen bg-cream flex items-center justify-center pt-32">
                    <div className="text-text-light">Loading profile...</div>
                </div>
            </>
        )
    }

    return (
        <>
            <Navbar />
            <div className="min-h-screen bg-cream pt-32 pb-20">
                <div className="container-custom">
                    {/* Page Header */}
                    <div className="mb-8">
                        <h1 className="font-playfair text-3xl font-bold text-charcoal">My Account</h1>
                        <p className="text-text-light mt-1">Manage your profile and view order history</p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Sidebar - Profile Info */}
                        <div className="lg:col-span-1">
                            <div className="bg-warm-white border border-border rounded-lg p-6 text-center">
                                {/* Avatar */}
                                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gold flex items-center justify-center">
                                    <span className="text-white text-2xl font-bold">
                                        {getInitials(user?.name)}
                                    </span>
                                </div>

                                <h2 className="font-playfair text-xl font-bold text-charcoal">
                                    {user?.name}
                                </h2>
                                <p className="text-text-light text-sm mt-1">{user?.email}</p>

                                <div className="mt-4 pt-4 border-t border-border">
                                    <div className="text-left">
                                        <h3 className="font-semibold text-charcoal mb-2">Account Details</h3>
                                        <p className="text-text-light text-sm">
                                            <span className="font-medium">Member since:</span>{' '}
                                            {new Date(user?.createdAt).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Main Content - Profile Form & Orders */}
                        <div className="lg:col-span-2">
                            {/* Profile Edit Section */}
                            <div className="bg-warm-white border border-border rounded-lg p-6 mb-8">
                                <div className="flex justify-between items-center mb-6">
                                    <h3 className="font-playfair text-xl font-bold text-charcoal">
                                        Profile Information
                                    </h3>
                                    {!isEditing && (
                                        <button
                                            onClick={() => setIsEditing(true)}
                                            className="px-4 py-2 text-sm font-medium text-gold border border-gold rounded-md hover:bg-gold hover:text-white transition-all duration-200"
                                        >
                                            Edit Profile
                                        </button>
                                    )}
                                </div>

                                {isEditing ? (
                                    <form onSubmit={handleSubmit} className="space-y-5">
                                        <div>
                                            <label className="block text-text text-sm font-semibold mb-2">
                                                Full Name
                                            </label>
                                            <input
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleInputChange}
                                                required
                                                className="w-full px-4 py-3 bg-cream border border-border focus:outline-none focus:border-gold text-text rounded-md"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-text text-sm font-semibold mb-2">
                                                Email Address
                                            </label>
                                            <input
                                                type="email"
                                                value={user?.email}
                                                disabled
                                                className="w-full px-4 py-3 bg-gray-100 border border-border text-text-light rounded-md cursor-not-allowed"
                                            />
                                            <p className="text-xs text-text-light mt-1">
                                                Email cannot be changed. Contact support for assistance.
                                            </p>
                                        </div>

                                        <div>
                                            <h4 className="font-semibold text-charcoal mb-3">Shipping Address</h4>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-text text-sm font-semibold mb-2">
                                                        Street Address
                                                    </label>
                                                    <input
                                                        type="text"
                                                        name="address.street"
                                                        value={formData.address.street}
                                                        onChange={handleInputChange}
                                                        className="w-full px-4 py-3 bg-cream border border-border focus:outline-none focus:border-gold text-text rounded-md"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-text text-sm font-semibold mb-2">
                                                        City
                                                    </label>
                                                    <input
                                                        type="text"
                                                        name="address.city"
                                                        value={formData.address.city}
                                                        onChange={handleInputChange}
                                                        className="w-full px-4 py-3 bg-cream border border-border focus:outline-none focus:border-gold text-text rounded-md"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-text text-sm font-semibold mb-2">
                                                        State/Province
                                                    </label>
                                                    <input
                                                        type="text"
                                                        name="address.state"
                                                        value={formData.address.state}
                                                        onChange={handleInputChange}
                                                        className="w-full px-4 py-3 bg-cream border border-border focus:outline-none focus:border-gold text-text rounded-md"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-text text-sm font-semibold mb-2">
                                                        Zip/Postal Code
                                                    </label>
                                                    <input
                                                        type="text"
                                                        name="address.zipCode"
                                                        value={formData.address.zipCode}
                                                        onChange={handleInputChange}
                                                        className="w-full px-4 py-3 bg-cream border border-border focus:outline-none focus:border-gold text-text rounded-md"
                                                    />
                                                </div>
                                                <div className="md:col-span-2">
                                                    <label className="block text-text text-sm font-semibold mb-2">
                                                        Country
                                                    </label>
                                                    <input
                                                        type="text"
                                                        name="address.country"
                                                        value={formData.address.country}
                                                        onChange={handleInputChange}
                                                        className="w-full px-4 py-3 bg-cream border border-border focus:outline-none focus:border-gold text-text rounded-md"
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex gap-3 pt-4">
                                            <button
                                                type="submit"
                                                className="px-6 py-2 bg-charcoal text-warm-white text-sm font-semibold rounded-md hover:bg-gold transition-all duration-200"
                                            >
                                                Save Changes
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setIsEditing(false)}
                                                className="px-6 py-2 border border-border text-text-light text-sm font-semibold rounded-md hover:bg-gray-100 transition-all duration-200"
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    </form>
                                ) : (
                                    <div className="space-y-4">
                                        <div className="flex items-center py-2 border-b border-border">
                                            <span className="w-32 text-text-light text-sm">Full Name</span>
                                            <span className="text-charcoal font-medium">{user?.name}</span>
                                        </div>
                                        <div className="flex items-center py-2 border-b border-border">
                                            <span className="w-32 text-text-light text-sm">Email Address</span>
                                            <span className="text-charcoal font-medium">{user?.email}</span>
                                        </div>
                                        <div className="py-2 border-b border-border">
                                            <span className="text-text-light text-sm block mb-2">Shipping Address</span>
                                            <AddressDisplay address={user?.address} />
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Order History Section */}
                            <div className="bg-warm-white border border-border rounded-lg p-6">
                                <h3 className="font-playfair text-xl font-bold text-charcoal mb-6">
                                    Order History
                                </h3>

                                {orders.length === 0 ? (
                                    <div className="text-center py-8">
                                        <p className="text-text-light">No orders yet.</p>
                                        <button
                                            onClick={() => navigate('/shop')}
                                            className="mt-3 text-gold hover:underline"
                                        >
                                            Start Shopping
                                        </button>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {orders.map((order) => (
                                            <div
                                                key={order._id}
                                                className="border border-border rounded-lg p-4 hover:shadow-md transition-all"
                                            >
                                                <div className="flex flex-wrap justify-between items-start gap-3">
                                                    <div>
                                                        <p className="text-xs text-text-light">Order ID</p>
                                                        <p className="font-mono text-sm font-medium text-charcoal">
                                                            #{order._id?.slice(-8)}
                                                        </p>
                                                    </div>
                                                    <div>
                                                        <p className="text-xs text-text-light">Date</p>
                                                        <p className="text-sm text-charcoal">
                                                            {new Date(order.createdAt).toLocaleDateString()}
                                                        </p>
                                                    </div>
                                                    <div>
                                                        <p className="text-xs text-text-light">Total</p>
                                                        <p className="text-sm font-bold text-charcoal">
                                                            ${order.totalPrice ? order.totalPrice.toFixed(2) : '0.00'}
                                                        </p>
                                                    </div>
                                                    <div>
                                                        <p className="text-xs text-text-light">Status</p>
                                                        <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(order.status)}`}>
                                                            {order.status || 'pending'}
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <p className="text-xs text-text-light">Items</p>
                                                        <p className="text-sm text-charcoal">{order.orderItems?.length || 0}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default UserProfile