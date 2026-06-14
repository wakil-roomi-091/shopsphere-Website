import { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../hooks/useCart'
import { ToastContext } from '../context/ToastContext'
import Navbar from '../components/common/Navbar'

function Checkout() {
    const navigate = useNavigate()
    const { cartItems, getCartTotal, clearCart } = useCart()
    const { showToast } = useContext(ToastContext)

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        country: '',
        paymentMethod: 'credit_card'
    })

    const [loading, setLoading] = useState(false)

    // Get user token from localStorage
    const getUserToken = () => {
        return localStorage.getItem('userToken')
    }

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        const token = getUserToken()

        if (!token) {
            showToast('Please login to continue', 'error')
            navigate('/login')
            return
        }

        if (cartItems.length === 0) {
            showToast('Your cart is empty', 'error')
            navigate('/shop')
            return
        }

        setLoading(true)

        // Prepare order items - FIXED: use 'product' field name
        const orderItems = cartItems.map(item => ({
            product: item.id,  // ← Changed from 'productId' to 'product' to match schema
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            image: item.image
        }))

        // Prepare order data - FIXED: use 'totalPrice' not 'itemsPrice'
        const orderData = {
            orderItems,
            shippingAddress: {
                fullName: formData.fullName,
                email: formData.email,
                address: formData.address,
                city: formData.city,
                state: formData.state,
                zipCode: formData.zipCode,
                country: formData.country,
            },
            paymentMethod: formData.paymentMethod,
            totalPrice: getCartTotal(),  // ← Changed from itemsPrice + totalPrice to just totalPrice
        }

        console.log('Order Data:', orderData)  // Debug: Check what's being sent

        try {
            const response = await fetch('http://localhost:5000/api/orders', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(orderData)
            })

            const data = await response.json()

            if (response.ok) {
                showToast('Order placed successfully!', 'success')
                clearCart()
                navigate('/')
            } else {
                showToast(data.message || 'Order failed', 'error')
            }
        } catch (error) {
            console.error('Order error:', error)
            showToast('Something went wrong. Please try again.', 'error')
        } finally {
            setLoading(false)
        }
    }

    if (cartItems.length === 0) {
        return (
            <>
                <Navbar />
                <div className="min-h-screen bg-cream pt-32 pb-20">
                    <div className="container-custom text-center">
                        <h2 className="text-2xl font-playfair text-charcoal mb-4">Your cart is empty</h2>
                        <button
                            onClick={() => navigate('/shop')}
                            className="btn-primary"
                        >
                            Continue Shopping
                        </button>
                    </div>
                </div>
            </>
        )
    }

    return (
        <>
            <Navbar />
            <div className="min-h-screen bg-cream pt-32 pb-20">
                <div className="container-custom">
                    <h1 className="text-3xl md:text-4xl font-playfair font-bold text-charcoal text-center mb-8">
                        Checkout
                    </h1>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Checkout Form - Left Side */}
                        <div className="lg:col-span-2">
                            <div className="bg-warm-white border border-border rounded-lg p-6">
                                <h2 className="text-xl font-playfair font-bold text-charcoal mb-6">
                                    Shipping Information
                                </h2>

                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-text text-sm font-semibold mb-2">
                                                Full Name *
                                            </label>
                                            <input
                                                type="text"
                                                name="fullName"
                                                value={formData.fullName}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-2 bg-cream border border-border rounded-md focus:outline-none focus:border-gold"
                                                placeholder="John Doe"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-text text-sm font-semibold mb-2">
                                                Email *
                                            </label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-2 bg-cream border border-border rounded-md focus:outline-none focus:border-gold"
                                                placeholder="john@example.com"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-text text-sm font-semibold mb-2">
                                            Address *
                                        </label>
                                        <input
                                            type="text"
                                            name="address"
                                            value={formData.address}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-2 bg-cream border border-border rounded-md focus:outline-none focus:border-gold"
                                            placeholder="123 Main St"
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <div>
                                            <label className="block text-text text-sm font-semibold mb-2">
                                                City *
                                            </label>
                                            <input
                                                type="text"
                                                name="city"
                                                value={formData.city}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-2 bg-cream border border-border rounded-md focus:outline-none focus:border-gold"
                                                placeholder="New York"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-text text-sm font-semibold mb-2">
                                                State *
                                            </label>
                                            <input
                                                type="text"
                                                name="state"
                                                value={formData.state}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-2 bg-cream border border-border rounded-md focus:outline-none focus:border-gold"
                                                placeholder="NY"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-text text-sm font-semibold mb-2">
                                                Zip Code *
                                            </label>
                                            <input
                                                type="text"
                                                name="zipCode"
                                                value={formData.zipCode}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-2 bg-cream border border-border rounded-md focus:outline-none focus:border-gold"
                                                placeholder="10001"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-text text-sm font-semibold mb-2">
                                            Country *
                                        </label>
                                        <input
                                            type="text"
                                            name="country"
                                            value={formData.country}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-2 bg-cream border border-border rounded-md focus:outline-none focus:border-gold"
                                            placeholder="United States"
                                        />
                                    </div>

                                    <div className="pt-4">
                                        <h3 className="text-lg font-playfair font-bold text-charcoal mb-4">
                                            Payment Method
                                        </h3>

                                        <div className="space-y-3">
                                            <label className="flex items-center gap-3 cursor-pointer">
                                                <input
                                                    type="radio"
                                                    name="paymentMethod"
                                                    value="credit_card"
                                                    checked={formData.paymentMethod === 'credit_card'}
                                                    onChange={handleChange}
                                                    className="w-4 h-4 accent-gold"
                                                />
                                                <span className="text-text">Credit / Debit Card</span>
                                            </label>

                                            <label className="flex items-center gap-3 cursor-pointer">
                                                <input
                                                    type="radio"
                                                    name="paymentMethod"
                                                    value="paypal"
                                                    checked={formData.paymentMethod === 'paypal'}
                                                    onChange={handleChange}
                                                    className="w-4 h-4 accent-gold"
                                                />
                                                <span className="text-text">PayPal</span>
                                            </label>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>

                        {/* Order Summary - Right Side */}
                        <div className="lg:col-span-1">
                            <div className="bg-warm-white border border-border rounded-lg p-6 sticky top-32">
                                <h2 className="text-xl font-playfair font-bold text-charcoal mb-4">
                                    Order Summary
                                </h2>

                                <div className="space-y-3 max-h-80 overflow-y-auto mb-4">
                                    {cartItems.map((item) => (
                                        <div key={item.id} className="flex gap-3 pb-3 border-b border-border">
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="w-16 h-16 object-cover rounded-md"
                                            />
                                            <div className="flex-1">
                                                <h4 className="font-semibold text-charcoal text-sm">
                                                    {item.name}
                                                </h4>
                                                <p className="text-text-light text-xs">
                                                    Qty: {item.quantity}
                                                </p>
                                                <p className="text-gold font-semibold text-sm">
                                                    ${item.price * item.quantity}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="border-t border-border pt-4 space-y-2">
                                    <div className="flex justify-between">
                                        <span className="text-text-light">Subtotal:</span>
                                        <span className="text-charcoal font-semibold">
                                            ${getCartTotal()}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-text-light">Shipping:</span>
                                        <span className="text-charcoal font-semibold">Free</span>
                                    </div>
                                    <div className="flex justify-between pt-2 border-t border-border">
                                        <span className="text-text font-bold">Total:</span>
                                        <span className="text-gold font-bold text-xl">
                                            ${getCartTotal()}
                                        </span>
                                    </div>
                                </div>

                                <button
                                    onClick={handleSubmit}
                                    disabled={loading}
                                    className="w-full mt-6 py-3 bg-charcoal text-warm-white font-semibold rounded-md hover:bg-gold transition-all duration-300 disabled:opacity-50"
                                >
                                    {loading ? 'Placing Order...' : 'Place Order'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Checkout