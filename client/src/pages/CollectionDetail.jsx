import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Navbar from '../components/common/Navbar'
import ShopProductCard from '../components/shop/ShopProductCard'

function CollectionDetail() {
    const { slug } = useParams()
    const navigate = useNavigate()
    const [products, setProducts] = useState([])
    const [collection, setCollection] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchCollectionAndProducts = async () => {
            try {
                // 1. Fetch collection details from API
                const collectionRes = await fetch(`http://localhost:5000/api/collections/${slug}`)

                if (!collectionRes.ok) {
                    navigate('/collections')
                    return
                }

                const collectionData = await collectionRes.json()
                setCollection(collectionData)

                // 2. Fetch all products and filter by category
                const productsRes = await fetch('http://localhost:5000/api/products')
                const allProducts = await productsRes.json()

                // Filter products by collection category
                const filteredProducts = allProducts.filter(
                    product => product.category === collectionData.category
                )
                setProducts(filteredProducts)
                setLoading(false)
            } catch (error) {
                console.error('Error fetching collection:', error)
                navigate('/collections')
            }
        }

        fetchCollectionAndProducts()
    }, [slug, navigate])

    if (loading) {
        return (
            <>
                <Navbar />
                <div className="min-h-screen bg-cream flex items-center justify-center pt-32">
                    <div className="text-text-light">Loading collection...</div>
                </div>
            </>
        )
    }

    if (!collection) {
        return null
    }

    return (
        <>
            <Navbar />

            {/* Hero Section */}
            <div className="relative h-[40vh] min-h-[300px] bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url("${collection.image || 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1920&h=400&fit=crop&q=80'}")` }}>
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
                    <h1 className="font-playfair text-4xl md:text-6xl font-bold text-white mb-3">
                        {collection.title}
                    </h1>
                    <p className="text-white/90 text-base md:text-lg max-w-2xl">
                        {collection.description}
                    </p>
                </div>
            </div>

            <div className="min-h-screen bg-cream py-12 pb-20">
                <div className="container-custom">
                    {/* Header with Product Count */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 pb-4 border-b border-border">
                        <div>
                            <p className="text-text-light text-sm">
                                Showing <span className="font-semibold text-charcoal">{products.length}</span> products
                            </p>
                        </div>
                    </div>

                    {/* Products Grid - 4 columns */}
                    {products.length === 0 ? (
                        <div className="text-center py-12">
                            <p className="text-text-light">No products found in this collection.</p>
                            <button
                                onClick={() => navigate('/shop')}
                                className="mt-4 text-gold hover:underline"
                            >
                                Browse all products
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                            {products.map((product) => (
                                <ShopProductCard key={product._id} product={product} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}

export default CollectionDetail