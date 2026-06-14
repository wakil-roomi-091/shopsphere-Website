import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import { useCart } from '../hooks/useCart';
import { ToastContext } from '../context/ToastContext';
import { useContext } from 'react';
import ReviewForm from '../components/product/ReviewForm';
import ReviewsList from '../components/product/ReviewsList';

function ProductDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [activeImage, setActiveImage] = useState(0);
    const [reviews, setReviews] = useState([]);
    const [averageRating, setAverageRating] = useState(0);
    const [totalReviews, setTotalReviews] = useState(0);
    const { addToCart } = useCart();
    const { showToast } = useContext(ToastContext);
    const userToken = localStorage.getItem('userToken');

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await fetch(`http://localhost:5000/api/products/${id}`);
                if (!response.ok) {
                    navigate('/shop');
                    return;
                }
                const data = await response.json();
                setProduct(data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching product:', error);
                navigate('/shop');
            }
        };

        fetchProduct();
    }, [id, navigate]);

    // Fetch reviews separately
    useEffect(() => {
        const fetchReviews = async () => {
            try {
                const response = await fetch(`http://localhost:5000/api/reviews/product/${id}`);
                const data = await response.json();
                setReviews(data.reviews || []);
                setAverageRating(data.averageRating || 0);
                setTotalReviews(data.totalReviews || 0);
            } catch (error) {
                console.error('Error fetching reviews:', error);
                setReviews([]);
            }
        };

        if (id) {
            fetchReviews();
        }
    }, [id]);

    const handleQuantityChange = (e) => {
        const value = parseInt(e.target.value);
        if (value >= 1 && value <= (product?.countInStock || 10)) {
            setQuantity(value);
        }
    };

    const incrementQuantity = () => {
        if (quantity < (product?.countInStock || 10)) {
            setQuantity(quantity + 1);
        }
    };

    const decrementQuantity = () => {
        if (quantity > 1) {
            setQuantity(quantity - 1);
        }
    };

    const handleAddToCart = () => {
        addToCart(product, quantity);
        showToast(`Added ${quantity} × ${product.name} to cart`, 'success');
    };

    const handleBuyNow = () => {
        addToCart(product, quantity);
        navigate('/checkout');
    };

    const handleHelpful = async (reviewId) => {
        try {
            const response = await fetch(`http://localhost:5000/api/reviews/${reviewId}/helpful`, {
                method: 'PUT'
            });
            if (response.ok) {
                // Refresh reviews
                const reviewsResponse = await fetch(`http://localhost:5000/api/reviews/product/${id}`);
                const data = await reviewsResponse.json();
                setReviews(data.reviews || []);
                showToast('Thanks for your feedback!', 'success');
            }
        } catch (error) {
            console.error('Error marking helpful:', error);
        }
    };

    const handleReviewSubmitted = async () => {
        // Refresh reviews after submission
        try {
            const response = await fetch(`http://localhost:5000/api/reviews/product/${id}`);
            const data = await response.json();
            setReviews(data.reviews || []);
            setAverageRating(data.averageRating || 0);
            setTotalReviews(data.totalReviews || 0);
            showToast('Review submitted successfully!', 'success');
        } catch (error) {
            console.error('Error refreshing reviews:', error);
        }
    };

    if (loading) {
        return (
            <>
                <Navbar />
                <div className="min-h-screen bg-cream flex items-center justify-center pt-32">
                    <div className="text-text-light">Loading product...</div>
                </div>
            </>
        );
    }

    if (!product) {
        return (
            <>
                <Navbar />
                <div className="min-h-screen bg-cream flex items-center justify-center pt-32">
                    <div className="text-text-light">Product not found</div>
                </div>
            </>
        );
    }

    const images = product.images || ['https://via.placeholder.com/600x700'];

    return (
        <>
            <Navbar />
            <div className="min-h-screen bg-cream pt-32 pb-20">
                <div className="container-custom">
                    {/* Breadcrumb */}
                    <div className="mb-6">
                        <div className="flex items-center gap-2 text-sm text-text-light">
                            <button onClick={() => navigate('/')} className="hover:text-gold">Home</button>
                            <span>/</span>
                            <button onClick={() => navigate('/shop')} className="hover:text-gold">Shop</button>
                            <span>/</span>
                            <span className="text-charcoal">{product.name}</span>
                        </div>
                    </div>

                    {/* Product Main Section */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                        {/* Image Gallery */}
                        <div className="flex flex-col items-center">
                            <div className="bg-cream border border-border rounded-lg overflow-hidden mb-4 w-full max-w-sm mx-auto">
                                <img
                                    src={images[activeImage]}
                                    alt={product.name}
                                    className="w-full h-auto object-cover aspect-[4/5]"
                                />
                            </div>
                            {images.length > 1 && (
                                <div className="flex gap-2 justify-center flex-wrap">
                                    {images.map((img, index) => (
                                        <button
                                            key={index}
                                            onClick={() => setActiveImage(index)}
                                            className={`w-12 h-12 rounded-lg overflow-hidden border-2 transition-all ${activeImage === index
                                                ? 'border-gold'
                                                : 'border-border hover:border-gold-light'
                                                }`}
                                        >
                                            <img
                                                src={img}
                                                alt={`${product.name} ${index + 1}`}
                                                className="w-full h-full object-cover"
                                            />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Product Info */}
                        <div>
                            {/* Badge */}
                            {product.badge && (
                                <div className={`inline-block px-3 py-1 text-white text-xs font-bold tracking-wide uppercase mb-4 ${product.badge === 'Sale' ? 'bg-charcoal' : 'bg-gold'
                                    }`}>
                                    {product.badge}
                                </div>
                            )}

                            <h1 className="font-playfair text-3xl md:text-4xl font-bold text-charcoal mb-3">
                                {product.name}
                            </h1>

                            {/* Rating */}
                            <div className="flex items-center gap-3 mb-4">
                                <div className="flex items-center gap-1">
                                    <div className="text-gold text-sm tracking-wide">
                                        {'★'.repeat(Math.floor(averageRating || 0))}
                                        {'☆'.repeat(5 - Math.floor(averageRating || 0))}
                                    </div>
                                    <span className="text-text-light text-sm ml-2">
                                        ({totalReviews || 0} reviews)
                                    </span>
                                </div>
                            </div>

                            {/* Price */}
                            <div className="text-3xl font-bold text-charcoal mb-4">
                                ${product.price}
                            </div>

                            {/* Description */}
                            <p className="text-text-light leading-relaxed mb-6">
                                {product.description}
                            </p>

                            {/* Stock Status */}
                            <div className="mb-4">
                                {product.countInStock > 0 ? (
                                    <span className="text-green-600 text-sm font-semibold">
                                        ✓ In Stock ({product.countInStock} available)
                                    </span>
                                ) : (
                                    <span className="text-red-500 text-sm font-semibold">
                                        ✗ Out of Stock
                                    </span>
                                )}
                            </div>

                            {/* Category */}
                            <div className="mb-6">
                                <span className="text-text-light text-sm">
                                    Category: <span className="text-charcoal font-medium">{product.category}</span>
                                </span>
                            </div>

                            {/* Quantity and Actions */}
                            {product.countInStock > 0 && (
                                <div className="space-y-4">
                                    <div className="flex items-center gap-4">
                                        <span className="text-text text-sm font-semibold">Quantity:</span>
                                        <div className="flex items-center border border-border rounded-md">
                                            <button
                                                onClick={decrementQuantity}
                                                className="px-3 py-2 text-text-light hover:text-charcoal transition-colors"
                                            >
                                                -
                                            </button>
                                            <input
                                                type="number"
                                                value={quantity}
                                                onChange={handleQuantityChange}
                                                className="w-16 text-center py-2 border-x border-border text-text focus:outline-none"
                                                min="1"
                                                max={product.countInStock}
                                            />
                                            <button
                                                onClick={incrementQuantity}
                                                className="px-3 py-2 text-text-light hover:text-charcoal transition-colors"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>

                                    <div className="flex flex-col sm:flex-row gap-3">
                                        <button
                                            onClick={handleAddToCart}
                                            className="flex-1 px-6 py-3 border-2 border-charcoal text-charcoal text-sm font-semibold tracking-wide uppercase transition-all duration-300 hover:bg-charcoal hover:text-warm-white"
                                        >
                                            Add to Cart
                                        </button>
                                        <button
                                            onClick={handleBuyNow}
                                            className="flex-1 px-6 py-3 bg-charcoal text-warm-white text-sm font-semibold tracking-wide uppercase transition-all duration-300 hover:bg-gold"
                                        >
                                            Buy Now
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Reviews Section */}
                    <ReviewsList
                        reviews={reviews}
                        onHelpful={handleHelpful}
                    />

                    {/* Review Form - Only show if user is logged in */}
                    {userToken && (
                        <ReviewForm
                            productId={id}
                            onReviewSubmitted={handleReviewSubmitted}
                        />
                    )}
                </div>
            </div>
        </>
    );
}

export default ProductDetail;