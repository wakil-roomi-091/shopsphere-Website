import { useState, useEffect, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../../hooks/useCart'
import { ToastContext } from '../../context/ToastContext'

function ProductsGrid() {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const { addToCart } = useCart()
    const { showToast } = useContext(ToastContext)
    const navigate = useNavigate()

    // Fetch products from backend
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/products')
                const data = await response.json()
                setProducts(data)
                setLoading(false)
            } catch (error) {
                console.error('Error fetching products:', error)
                setLoading(false)
            }
        }

        fetchProducts()
    }, [])

    // Show only first 8 products on homepage
    const displayedProducts = products.slice(0, 8)

    if (loading) {
        return (
            <section className="py-20 bg-cream">
                <div className="container-custom text-center">
                    <div className="text-text-light">Loading products...</div>
                </div>
            </section>
        )
    }

    return (
        <section className="py-20 bg-cream">
            <div className="container-custom">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <div className="section-tag">TRENDING NOW</div>
                    <h2 className="section-title">Bestsellers</h2>
                    <p className="section-desc">
                        Our most-loved pieces, handpicked by our community.
                    </p>
                </div>

                {/* Products Grid - 4 columns, 2 rows = 8 products */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {displayedProducts.map((product) => (
                        <Link
                            to={`/product/${product._id}`}
                            key={product._id}
                            className="block group bg-warm-white border border-border transition-all duration-300 hover:shadow-xl hover:-translate-y-2 hover:border-gold-light cursor-pointer"
                        >
                            {/* Product Image */}
                            <div className="relative overflow-hidden h-80">
                                <img
                                    src={product.images?.[0] || 'https://via.placeholder.com/400x500'}
                                    alt={product.name}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />

                                {/* Badges */}
                                {product.badge && (
                                    <div className={`absolute top-3 left-3 px-2 py-1 text-white text-[0.65rem] font-bold tracking-wide uppercase ${product.badge === 'Sale' ? 'bg-charcoal' : 'bg-gold'
                                        }`}>
                                        {product.badge}
                                    </div>
                                )}

                                <div className="absolute top-3 right-3 px-2 py-1 bg-warm-white text-success text-[0.6rem] font-bold tracking-wide uppercase">
                                    {product.countInStock > 0 ? 'IN STOCK' : 'OUT OF STOCK'}
                                </div>

                                {/* ADD TO CART Overlay */}
                                <div
                                    onClick={(e) => {
                                        e.preventDefault()
                                        addToCart(product, 1)
                                        showToast(`Added ${product.name} to cart`, 'success')
                                    }}
                                    className="absolute bottom-0 left-0 right-0 bg-charcoal text-warm-white text-center py-3 text-[0.7rem] font-bold tracking-wide translate-y-full group-hover:translate-y-0 transition-transform duration-300 cursor-pointer"
                                >
                                    ADD TO CART
                                </div>
                            </div>

                            {/* Product Info */}
                            <div className="p-5">
                                <div className="flex items-center gap-2 mb-2">
                                    <div className="text-gold text-sm tracking-wide">★★★★★</div>
                                    <div className="text-text-muted text-[0.7rem] font-medium">({product.numReviews || 0})</div>
                                </div>
                                <h3 className="font-playfair text-lg font-bold text-charcoal mb-1">
                                    {product.name}
                                </h3>
                                <div className="text-text-light text-[0.7rem] tracking-wide uppercase mb-2">
                                    {product.category}
                                </div>
                                <div className="text-charcoal text-xl font-bold">
                                    ${product.price}
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* View All Products Button */}
                <div className="text-center mt-12">
                    <button
                        onClick={() => navigate('/shop')}
                        className="px-8 py-3 bg-transparent border-2 border-charcoal text-charcoal text-sm font-semibold tracking-wide uppercase transition-all duration-300 hover:bg-charcoal hover:text-warm-white hover:border-charcoal"
                    >
                        View All Products
                    </button>
                </div>
            </div>
        </section>
    )
}

export default ProductsGrid