import { Link } from 'react-router-dom'
import Navbar from '../components/common/Navbar'
import { useWishlist } from '../hooks/useWishlist'
import { useCart } from '../hooks/useCart'
import { ToastContext } from '../context/ToastContext'
import { useContext } from 'react'

function Wishlist() {
    const { wishlist, loading, removeFromWishlist } = useWishlist()
    const { addToCart } = useCart()
    const { showToast } = useContext(ToastContext)

    const handleMoveToCart = (product) => {
        addToCart(product, 1)
        removeFromWishlist(product._id, product.name)
        showToast(`${product.name} moved to cart`, 'success')
    }

    if (loading) {
        return (
            <>
                <Navbar />
                <div className="min-h-screen bg-cream flex items-center justify-center pt-32">
                    <div className="text-text-light">Loading wishlist...</div>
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
                        <h1 className="font-playfair text-3xl font-bold text-charcoal">My Wishlist</h1>
                        <p className="text-text-light mt-1">
                            {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved
                        </p>
                    </div>

                    {wishlist.length === 0 ? (
                        <div className="text-center py-16 bg-warm-white border border-border rounded-lg">
                            <svg className="w-20 h-20 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                            <h2 className="text-xl font-playfair text-charcoal mb-2">Your wishlist is empty</h2>
                            <p className="text-text-light mb-6">Save your favorite items here</p>
                            <Link
                                to="/shop"
                                className="inline-block px-6 py-3 bg-charcoal text-warm-white text-sm font-semibold rounded-md hover:bg-gold transition-all duration-200"
                            >
                                Continue Shopping
                            </Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {wishlist.map((product) => (
                                <div
                                    key={product._id}
                                    className="group bg-warm-white border border-border transition-all duration-300 hover:shadow-xl hover:-translate-y-2 hover:border-gold-light"
                                >
                                    {/* Product Image */}
                                    <div className="relative overflow-hidden h-72">
                                        <Link to={`/product/${product._id}`}>
                                            <img
                                                src={product.images?.[0] || 'https://via.placeholder.com/400x500'}
                                                alt={product.name}
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                            />
                                        </Link>

                                        {/* Remove Button */}
                                        <button
                                            onClick={() => removeFromWishlist(product._id, product.name)}
                                            className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-all duration-200 shadow-md"
                                            aria-label="Remove from wishlist"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                        </button>

                                        {/* Add to Cart Overlay */}
                                        <div
                                            onClick={() => handleMoveToCart(product)}
                                            className="absolute bottom-0 left-0 right-0 bg-charcoal text-warm-white text-center py-3 text-[0.7rem] font-bold tracking-wide translate-y-full group-hover:translate-y-0 transition-transform duration-300 cursor-pointer"
                                        >
                                            MOVE TO CART
                                        </div>
                                    </div>

                                    {/* Product Info */}
                                    <div className="p-4">
                                        <Link to={`/product/${product._id}`}>
                                            <h3 className="font-playfair text-base font-bold text-charcoal mb-1 hover:text-gold transition-colors">
                                                {product.name}
                                            </h3>
                                        </Link>
                                        <div className="text-text-light text-[0.7rem] tracking-wide uppercase mb-2">
                                            {product.category}
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <div className="text-charcoal text-lg font-bold">
                                                ${product.price}
                                            </div>
                                            <button
                                                onClick={() => handleMoveToCart(product)}
                                                className="text-gold text-xs font-medium hover:underline"
                                            >
                                                Move to Cart
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}

export default Wishlist