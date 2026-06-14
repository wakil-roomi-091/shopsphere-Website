import { useState, useContext } from 'react'
import { useCart } from '../../hooks/useCart'
import { ToastContext } from '../../context/ToastContext'

function ProductInfo({ product }) {
    const [quantity, setQuantity] = useState(1)
    const { addToCart } = useCart()
    const { showToast } = useContext(ToastContext)

    const handleAddToCart = () => {
        addToCart(product, quantity)
        showToast(`Added ${quantity} x ${product.name} to cart`, 'success')
    }

    const increaseQuantity = () => {
        if (quantity < product.countInStock) {
            setQuantity(quantity + 1)
        }
    }

    const decreaseQuantity = () => {
        if (quantity > 1) {
            setQuantity(quantity - 1)
        }
    }

    return (
        <div>
            {product.badge && (
                <span className={`inline-block px-3 py-1 text-xs font-bold uppercase tracking-wide mb-4 ${product.badge === 'Sale' ? 'bg-charcoal text-white' : 'bg-gold text-white'
                    }`}>
                    {product.badge}
                </span>
            )}

            <h1 className="text-3xl md:text-4xl font-playfair font-bold text-charcoal mb-4">
                {product.name}
            </h1>

            <div className="flex items-center gap-3 mb-4">
                <div className="text-gold text-sm">★★★★★</div>
                <span className="text-text-muted text-sm">({product.numReviews || 0} reviews)</span>
            </div>

            <div className="text-3xl font-bold text-charcoal mb-6">
                ${product.price}
            </div>

            <p className="text-text-light leading-relaxed mb-6">
                {product.description}
            </p>

            <div className="border-t border-border pt-6 mb-6">
                <div className="flex items-center gap-3 mb-4">
                    <span className="text-text font-semibold">Availability:</span>
                    <span className={product.countInStock > 0 ? 'text-green-600' : 'text-red-500'}>
                        {product.countInStock > 0 ? 'In Stock' : 'Out of Stock'}
                    </span>
                </div>

                {product.countInStock > 0 && (
                    <>
                        <div className="flex items-center gap-4 mb-6">
                            <span className="text-text font-semibold">Quantity:</span>
                            <div className="flex items-center border border-border rounded-md">
                                <button
                                    onClick={decreaseQuantity}
                                    className="px-3 py-2 text-text hover:text-gold transition-colors"
                                >
                                    -
                                </button>
                                <span className="px-4 py-2 text-text min-w-[50px] text-center">
                                    {quantity}
                                </span>
                                <button
                                    onClick={increaseQuantity}
                                    className="px-3 py-2 text-text hover:text-gold transition-colors"
                                >
                                    +
                                </button>
                            </div>
                        </div>

                        <button
                            onClick={handleAddToCart}
                            className="w-full md:w-auto px-8 py-3 bg-charcoal text-warm-white font-semibold rounded-md transition-all duration-300 hover:bg-gold hover:-translate-y-0.5"
                        >
                            Add to Cart
                        </button>
                    </>
                )}
            </div>
        </div>
    )
}

export default ProductInfo