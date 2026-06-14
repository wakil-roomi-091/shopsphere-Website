import { Link } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';
import { useWishlist } from '../../hooks/useWishlist';
import { useContext } from 'react';
import { ToastContext } from '../../context/ToastContext';

function ShopProductCard({ product }) {
    const { addToCart } = useCart();
    const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
    const { showToast } = useContext(ToastContext);

    const handleWishlistClick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (isInWishlist(product._id)) {
            removeFromWishlist(product._id, product.name);
        } else {
            addToWishlist(product);
        }
    };

    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(product, 1);
        showToast(`Added ${product.name} to cart`, 'success');
    };

    // Calculate star rating display
    const fullStars = Math.floor(product.averageRating || 0);
    const emptyStars = 5 - fullStars;

    return (
        <div className="block group bg-warm-white border border-border transition-all duration-300 hover:shadow-xl hover:-translate-y-2 hover:border-gold-light cursor-pointer">
            {/* Product Image */}
            <div className="relative overflow-hidden h-72">
                <Link to={`/product/${product._id}`}>
                    <img
                        src={product.images?.[0] || 'https://via.placeholder.com/400x500'}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                </Link>

                {/* Wishlist Heart Button */}
                <button
                    onClick={handleWishlistClick}
                    className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 shadow-md ${isInWishlist(product._id)
                            ? 'bg-gold text-white'
                            : 'bg-white text-gray-400 hover:text-gold'
                        }`}
                    aria-label="Wishlist"
                >
                    <svg className="w-4 h-4" fill={isInWishlist(product._id) ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                </button>

                {/* Badges */}
                {product.badge && (
                    <div className={`absolute top-3 left-3 px-2 py-1 text-white text-[0.65rem] font-bold tracking-wide uppercase ${product.badge === 'Sale' ? 'bg-charcoal' : 'bg-gold'}`}>
                        {product.badge}
                    </div>
                )}

                {/* Stock Status */}
                <div className="absolute bottom-3 left-3 px-2 py-1 bg-warm-white text-success text-[0.6rem] font-bold tracking-wide uppercase shadow-sm">
                    {product.countInStock > 0 ? 'IN STOCK' : 'OUT OF STOCK'}
                </div>

                {/* ADD TO CART Overlay */}
                <div
                    onClick={handleAddToCart}
                    className="absolute bottom-0 left-0 right-0 bg-charcoal text-warm-white text-center py-3 text-[0.7rem] font-bold tracking-wide translate-y-full group-hover:translate-y-0 transition-transform duration-300 cursor-pointer"
                >
                    ADD TO CART
                </div>
            </div>

            {/* Product Info */}
            <div className="p-4">
                {/* Rating Stars */}
                <div className="flex items-center gap-2 mb-2">
                    <div className="text-gold text-sm tracking-wide">
                        {'★'.repeat(fullStars)}
                        {'☆'.repeat(emptyStars)}
                    </div>
                    <div className="text-text-muted text-[0.7rem] font-medium">
                        ({product.numReviews || 0})
                    </div>
                </div>

                {/* Product Name */}
                <Link to={`/product/${product._id}`}>
                    <h3 className="font-playfair text-base font-bold text-charcoal mb-1 hover:text-gold transition-colors line-clamp-2">
                        {product.name}
                    </h3>
                </Link>

                {/* Category */}
                <div className="text-text-light text-[0.7rem] tracking-wide uppercase mb-2">
                    {product.category}
                </div>

                {/* Price */}
                <div className="text-charcoal text-lg font-bold">
                    ${product.price}
                </div>
            </div>
        </div>
    );
}

export default ShopProductCard;