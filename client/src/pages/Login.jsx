import { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ToastContext } from '../context/ToastContext'
import { CartContext } from '../context/CartContext'

function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const { showToast } = useContext(ToastContext)
    const { clearCart, setCartItems } = useContext(CartContext)
    const navigate = useNavigate()

    const loadCartFromBackend = async (token) => {
        console.log("Loading cart from backend...")
        try {
            const response = await fetch('http://localhost:5000/api/cart', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            })
            console.log("Response status:", response.status)
            if (response.ok) {
                const backendCart = await response.json()
                console.log("Backend cart data:", backendCart)
                if (backendCart && backendCart.length > 0) {
                    const formattedCart = backendCart.map(item => ({
                        id: item.productId?._id || item.productId,
                        name: item.name,
                        price: item.price,
                        image: item.image,
                        quantity: item.quantity,
                        inStock: 10
                    }))
                    console.log("Setting cart items:", formattedCart)
                    setCartItems(formattedCart)
                    localStorage.setItem('cart', JSON.stringify(formattedCart))
                } else {
                    console.log("Backend cart is empty")
                    setCartItems([])
                }
            }
        } catch (error) {
            console.error('Error loading cart:', error)
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)

        try {
            const response = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            })

            const data = await response.json()

            if (response.ok) {
                // Clear previous user's cart from UI
                clearCart()

                // Store token
                localStorage.setItem('userToken', data.token)

                // Store user info
                localStorage.setItem('userInfo', JSON.stringify({
                    _id: data._id,
                    name: data.name,
                    email: data.email,
                    role: data.role
                }))

                // Load cart from backend for this user
                await loadCartFromBackend(data.token)

                showToast('Login successful! Welcome back.', 'success')

                setTimeout(() => {
                    navigate('/')
                }, 1000)
            } else {
                showToast(data.message || 'Login failed', 'error')
            }
        } catch (error) {
            console.error('Login error:', error)
            showToast('Cannot connect to server. Please make sure backend is running.', 'error')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-cream flex items-center justify-center py-20">
            <div className="bg-warm-white p-8 md:p-12 w-full max-w-md border border-border">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-playfair font-bold text-charcoal">Welcome Back</h1>
                    <p className="text-text-light text-sm mt-2">Sign in to your account</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-text text-sm font-semibold mb-2">Email Address</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full px-4 py-3 bg-cream border border-border focus:outline-none focus:border-gold text-text"
                            placeholder="admin@shopsphere.com"
                        />
                    </div>

                    <div>
                        <label className="block text-text text-sm font-semibold mb-2">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="w-full px-4 py-3 bg-cream border border-border focus:outline-none focus:border-gold text-text"
                            placeholder="••••••"
                        />
                    </div>

                    <div className="flex justify-between items-center">
                        <label className="flex items-center gap-2">
                            <input type="checkbox" className="w-4 h-4 accent-gold" />
                            <span className="text-text-light text-sm">Remember me</span>
                        </label>
                        <a href="#" className="text-gold text-sm hover:underline">Forgot password?</a>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full btn-primary py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>

                <div className="text-center mt-6">
                    <p className="text-text-light text-sm">
                        Don't have an account?{' '}
                        <Link to="/register" className="text-gold font-semibold hover:underline">
                            Create Account
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Login