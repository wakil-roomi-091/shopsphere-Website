import { Link } from 'react-router-dom'
import { useCart } from '../../hooks/useCart'

function CartDrawer({ isOpen, onClose }) {
    const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useCart()

    if (!isOpen) return null

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/50 z-50 transition-opacity"
                onClick={onClose}
            />

            {/* Drawer */}
            <div className="fixed right-0 top-0 h-full w-full max-w-md bg-warm-white shadow-xl z-50 transform transition-transform duration-300">
                <div className="flex flex-col h-full">
                    {/* Header */}
                    <div className="flex justify-between items-center p-6 border-b border-border">
                        <h2 className="text-xl font-playfair font-bold text-charcoal">Your Cart</h2>
                        <button
                            onClick={onClose}
                            className="text-text-light hover:text-gold text-2xl transition-colors"
                        >
                            ✕
                        </button>
                    </div>

                    {/* Cart Items */}
                    <div className="flex-1 overflow-y-auto p-6">
                        {cartItems.length === 0 ? (
                            <div className="text-center py-10">
                                <p className="text-text-light">Your cart is empty</p>
                                <button
                                    onClick={onClose}
                                    className="mt-4 text-gold hover:underline"
                                >
                                    Continue Shopping
                                </button>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {cartItems.map((item) => (
                                    <div key={item.id} className="flex gap-4 border-b border-border pb-4">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-20 h-20 object-cover rounded-md"
                                        />
                                        <div className="flex-1">
                                            <h3 className="font-semibold text-charcoal">{item.name}</h3>
                                            <p className="text-gold font-semibold">${item.price}</p>
                                            <div className="flex items-center gap-3 mt-2">
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                    className="px-2 py-1 border border-border rounded hover:bg-cream transition-colors"
                                                >
                                                    -
                                                </button>
                                                <span className="text-sm">{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                    className="px-2 py-1 border border-border rounded hover:bg-cream transition-colors"
                                                >
                                                    +
                                                </button>
                                                <button
                                                    onClick={() => removeFromCart(item.id)}
                                                    className="ml-auto text-text-muted hover:text-red-500 text-sm transition-colors"
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Footer */}
                    {cartItems.length > 0 && (
                        <div className="border-t border-border p-6">
                            <div className="flex justify-between mb-4">
                                <span className="font-semibold">Total:</span>
                                <span className="font-bold text-xl">${getCartTotal()}</span>
                            </div>
                            <Link
                                to="/checkout"
                                onClick={onClose}
                                className="w-full py-3 bg-charcoal text-warm-white font-semibold rounded-md hover:bg-gold transition-colors text-center block"
                            >
                                Checkout
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}

export default CartDrawer