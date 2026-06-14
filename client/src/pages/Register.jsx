import { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ToastContext } from '../context/ToastContext'
import { CartContext } from '../context/CartContext'

function Register() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const { showToast } = useContext(ToastContext)
    const { clearCart } = useContext(CartContext)
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (password !== confirmPassword) {
            showToast('Passwords do not match', 'error')
            return
        }

        if (password.length < 6) {
            showToast('Password must be at least 6 characters', 'error')
            return
        }

        setLoading(true)

        try {
            const response = await fetch('http://localhost:5000/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name, email, password }),
            })

            const data = await response.json()

            if (response.ok) {
                // Clear any existing cart data
                clearCart()

                showToast('Account created successfully! Please login.', 'success')

                setTimeout(() => {
                    navigate('/login')
                }, 1500)
            } else {
                showToast(data.message || 'Registration failed', 'error')
            }
        } catch (error) {
            console.error('Registration error:', error)
            showToast('Cannot connect to server. Please make sure backend is running.', 'error')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-cream flex items-center justify-center py-20">
            <div className="bg-warm-white p-8 md:p-12 w-full max-w-md border border-border">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-playfair font-bold text-charcoal">Create Account</h1>
                    <p className="text-text-light text-sm mt-2">Join ShopSphere today</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-text text-sm font-semibold mb-2">Full Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            className="w-full px-4 py-3 bg-cream border border-border focus:outline-none focus:border-gold text-text"
                            placeholder="John Doe"
                        />
                    </div>

                    <div>
                        <label className="block text-text text-sm font-semibold mb-2">Email Address</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full px-4 py-3 bg-cream border border-border focus:outline-none focus:border-gold text-text"
                            placeholder="hello@example.com"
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
                        <p className="text-text-muted text-xs mt-1">Minimum 6 characters</p>
                    </div>

                    <div>
                        <label className="block text-text text-sm font-semibold mb-2">Confirm Password</label>
                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                            className="w-full px-4 py-3 bg-cream border border-border focus:outline-none focus:border-gold text-text"
                            placeholder="••••••"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full btn-primary py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Creating account...' : 'Create Account'}
                    </button>
                </form>

                <div className="text-center mt-6">
                    <p className="text-text-light text-sm">
                        Already have an account?{' '}
                        <Link to="/login" className="text-gold font-semibold hover:underline">
                            Sign In
                        </Link>
                    </p>
                </div>

                <div className="text-center mt-6 pt-6 border-t border-border">
                    <p className="text-text-muted text-xs">
                        By creating an account, you agree to our <a href="#" className="text-gold">Terms</a> and <a href="#" className="text-gold">Privacy Policy</a>.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Register