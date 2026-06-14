import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../components/common/Navbar'
import { useCart } from '../hooks/useCart'

function Cart() {
    const navigate = useNavigate()
    const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useCart()

    if (cartItems.length === 0) {
        return (
            <>
                <Navbar />
                <div className="min-h-screen bg-cream pt-32 pb-20">
                    <div className="container-custom text-center">
                        <h1 className="text-3xl font-playfair font-bold text-charcoal mb-4">Your Cart is Empty</h1>
                        <p className="text-text-light mb-6">Looks like you haven't added anything yet.</p>
                        <Link to="/shop" className="btn-primary">
                            Continue Shopping
                        </Link>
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
                    <h1 className="text-3xl md:text-4xl font-playfair font-bold text-charcoal mb-8">
                        Shopping Cart ({cartItems.reduce((a, b) => a + b.quantity, 0)} items)
                    </h1>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Cart Items - Left Side */}
                        <div className="lg:col-span-2">
                            <div className="bg-warm-white border border-border rounded-xl overflow-hidden">
                                {/* Header */}
                                <div className="hidden md:grid grid-cols-12 gap-4 p-4 bg-cream border-b border-border text-text-muted text-sm font-semibold">
                                    <div className="col-span-6">Product</div>
                                    <div className="col-span-2 text-center">Price</div>
                                    <div className="col-span-2 text-center">Quantity</div>
                                    <div className="col-span-2 text-right">Total</div>
                                </div>

                                {/* Cart Items */}
                                <div className="divide-y divide-border">
                                    {cartItems.map((item) => (
                                        <div key={item.id} className="p-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                                            {/* Product Info */}
                                            <div className="md:col-span-6 flex gap-4">
                                                <img
                                                    src={item.image}
                                                    alt={item.name}
                                                    className="w-20 h-20 object-cover rounded-md"
                                                />
                                                <div>
                                                    <h3 className="font-semibold text-charcoal">{item.name}</h3>
                                                    <button
                                                        onClick={() => removeFromCart(item.id)}
                                                        className="text-text-muted text-sm hover:text-red-500 transition-colors mt-1"
                                                    >
                                                        Remove
                                                    </button>
                                                </div>
                                            </div>

                                            {/* Price */}
                                            <div className="md:col-span-2 text-left md:text-center">
                                                <span className="md:hidden text-text-muted text-sm mr-2">Price:</span>
                                                <span className="text-text font-semibold">${item.price}</span>
                                            </div>

                                            {/* Quantity */}
                                            <div className="md:col-span-2 flex items-center gap-3">
                                                <span className="md:hidden text-text-muted text-sm mr-2">Qty:</span>
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                    className="w-8 h-8 border border-border rounded hover:bg-cream transition-colors"
                                                >
                                                    -
                                                </button>
                                                <span className="w-8 text-center">{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                    className="w-8 h-8 border border-border rounded hover:bg-cream transition-colors"
                                                >
                                                    +
                                                </button>
                                            </div>

                                            {/* Total */}
                                            <div className="md:col-span-2 text-left md:text-right">
                                                <span className="md:hidden text-text-muted text-sm mr-2">Total:</span>
                                                <span className="text-gold font-bold">${item.price * item.quantity}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Continue Shopping Link */}
                            <div className="mt-4">
                                <Link to="/shop" className="text-gold hover:underline inline-flex items-center gap-2">
                                    ← Continue Shopping
                                </Link>
                            </div>
                        </div>

                        {/* Order Summary - Right Side */}
                        <div className="lg:col-span-1">
                            <div className="bg-warm-white border border-border rounded-xl p-6 sticky top-32">
                                <h2 className="text-xl font-playfair font-bold text-charcoal mb-4">
                                    Order Summary
                                </h2>

                                <div className="space-y-3 mb-4">
                                    <div className="flex justify-between">
                                        <span className="text-text-light">Subtotal:</span>
                                        <span className="text-charcoal">${getCartTotal()}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-text-light">Shipping:</span>
                                        <span className="text-charcoal">Free</span>
                                    </div>
                                    <div className="flex justify-between pt-3 border-t border-border">
                                        <span className="text-text font-bold">Total:</span>
                                        <span className="text-gold font-bold text-xl">${getCartTotal()}</span>
                                    </div>
                                </div>

                                <button
                                    onClick={() => navigate('/checkout')}
                                    className="w-full py-3 bg-charcoal text-warm-white font-semibold rounded-md hover:bg-gold transition-colors"
                                >
                                    Proceed to Checkout
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Cart