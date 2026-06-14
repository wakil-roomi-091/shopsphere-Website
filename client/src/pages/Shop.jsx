import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import Navbar from '../components/common/Navbar'
import LoadingSpinner from '../components/common/LoadingSpinner'
import ShopProductCard from '../components/shop/ShopProductCard'

function Shop() {
    const [searchParams, setSearchParams] = useSearchParams()
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [selectedCategory, setSelectedCategory] = useState(() => {
        return searchParams.get('category') || 'all'
    })
    const [searchQuery, setSearchQuery] = useState(() => {
        return searchParams.get('search') || ''
    })
    const [sortBy, setSortBy] = useState('featured')

    const categories = [
        { id: 'all', name: 'All Products' },
        { id: 'Women', name: 'Women' },
        { id: 'Men', name: 'Men' },
        { id: 'Accessories', name: 'Accessories' },
        { id: 'Outerwear', name: 'Outerwear' },
        { id: 'Footwear', name: 'Footwear' },
        { id: 'Bags', name: 'Bags' },
    ]

    // Update URL when category or search changes
    useEffect(() => {
        if (selectedCategory === 'all') {
            searchParams.delete('category')
        } else {
            searchParams.set('category', selectedCategory)
        }

        if (searchQuery) {
            searchParams.set('search', searchQuery)
        } else {
            searchParams.delete('search')
        }

        setSearchParams(searchParams)
    }, [selectedCategory, searchQuery, searchParams, setSearchParams])

    // Fetch products on mount only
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

    // Calculate filtered products during rendering
    const getFilteredProducts = () => {
        if (products.length === 0) return []

        let result = [...products]

        // Filter by search query
        if (searchQuery) {
            const query = searchQuery.toLowerCase()
            result = result.filter(p =>
                p.name.toLowerCase().includes(query) ||
                p.description.toLowerCase().includes(query) ||
                p.category.toLowerCase().includes(query)
            )
        }

        // Filter by category
        if (selectedCategory !== 'all') {
            result = result.filter(p => p.category === selectedCategory)
        }

        // Sort
        if (sortBy === 'price_asc') {
            result.sort((a, b) => a.price - b.price)
        } else if (sortBy === 'price_desc') {
            result.sort((a, b) => b.price - a.price)
        } else if (sortBy === 'newest') {
            result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        }

        return result
    }

    const filteredProducts = getFilteredProducts()

    if (loading) {
        return (
            <>
                <Navbar />
                <LoadingSpinner />
            </>
        )
    }

    return (
        <>
            <Navbar />

            {/* Hero Section */}
            <div className="relative h-[40vh] min-h-[300px] bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1920&h=400&fit=crop&q=80")' }}>
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
                    <h1 className="font-playfair text-4xl md:text-6xl font-bold text-white mb-3">The Shop</h1>
                    <p className="text-white/90 text-base md:text-lg max-w-2xl">
                        Discover our curated collection of timeless pieces
                    </p>
                </div>
            </div>

            <div className="min-h-screen bg-cream py-12 pb-20">
                <div className="container-custom">
                    {/* Search Results Header */}
                    {searchQuery && (
                        <div className="mb-6">
                            <p className="text-text-light">
                                Search results for: <span className="font-semibold text-charcoal">"{searchQuery}"</span>
                                <button
                                    onClick={() => {
                                        setSearchQuery('')
                                        setSearchParams({})
                                    }}
                                    className="ml-3 text-gold text-sm hover:underline"
                                >
                                    Clear
                                </button>
                            </p>
                        </div>
                    )}

                    {/* Header with Product Count and Sort */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                        <div>
                            <p className="text-text-light text-sm">
                                Showing <span className="font-semibold text-charcoal">{filteredProducts.length}</span> products
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            <label className="text-text-light text-sm">Sort by:</label>
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="px-4 py-2 bg-warm-white border border-border text-text-light text-sm focus:outline-none focus:border-gold cursor-pointer"
                            >
                                <option value="featured">Featured</option>
                                <option value="price_asc">Price: Low to High</option>
                                <option value="price_desc">Price: High to Low</option>
                                <option value="newest">Newest First</option>
                            </select>
                        </div>
                    </div>

                    {/* Horizontal Filter Tabs */}
                    <div className="border-b border-border mb-8">
                        <div className="flex flex-wrap gap-1">
                            {categories.map((cat) => (
                                <button
                                    key={cat.id}
                                    onClick={() => setSelectedCategory(cat.id)}
                                    className={`px-5 py-2 text-sm font-medium tracking-wide transition-all duration-200 ${selectedCategory === cat.id
                                            ? 'text-gold border-b-2 border-gold -mb-px'
                                            : 'text-text-light hover:text-charcoal'
                                        }`}
                                >
                                    {cat.name}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Products Grid - 5 columns */}
                    {filteredProducts.length === 0 ? (
                        <div className="text-center py-12">
                            <p className="text-text-light">No products found matching your search.</p>
                            <button
                                onClick={() => {
                                    setSearchQuery('')
                                    setSelectedCategory('all')
                                    setSearchParams({})
                                }}
                                className="mt-4 text-gold hover:underline"
                            >
                                Clear all filters
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
                            {filteredProducts.map((product) => (
                                <ShopProductCard key={product._id} product={product} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}

export default Shop