import { useState, useEffect } from 'react'
import Navbar from '../components/common/Navbar'
import CollectionCard from '../components/collections/CollectionCard'

function Collections() {
    const [collections, setCollections] = useState([])
    const [loading, setLoading] = useState(true)
    const [selectedCategory, setSelectedCategory] = useState('all')

    const categories = [
        { id: 'all', name: 'All Collections' },
        { id: 'Women', name: 'Women' },
        { id: 'Men', name: 'Men' },
        { id: 'Outerwear', name: 'Outerwear' },
        { id: 'Accessories', name: 'Accessories' }
    ]

    // Fetch collections from API
    useEffect(() => {
        const fetchCollections = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/collections')
                const data = await response.json()
                setCollections(data)
                setLoading(false)
            } catch (error) {
                console.error('Error fetching collections:', error)
                setLoading(false)
            }
        }

        fetchCollections()
    }, [])

    // Filter collections based on selected category
    const filteredCollections = selectedCategory === 'all'
        ? collections
        : collections.filter(c => c.category === selectedCategory)

    if (loading) {
        return (
            <>
                <Navbar />
                <div className="min-h-screen bg-cream flex items-center justify-center pt-32">
                    <div className="text-text-light">Loading collections...</div>
                </div>
            </>
        )
    }

    return (
        <>
            <Navbar />

            {/* Hero Section */}
            <div className="relative h-[40vh] min-h-[300px] bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: 'url("https://plus.unsplash.com/premium_photo-1664202526559-e21e9c0fb46a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")' }}>
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
                    <h1 className="font-playfair text-4xl md:text-6xl font-bold text-white mb-3">Our Collections</h1>
                    <p className="text-white/90 text-base md:text-lg max-w-2xl">
                        Curated edits for every season, every occasion.
                    </p>
                </div>
            </div>

            <div className="min-h-screen bg-cream py-12 pb-20">
                <div className="container-custom">
                    {/* Header with Collection Count */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                        <div>
                            <p className="text-text-light text-sm">
                                Showing <span className="font-semibold text-charcoal">{filteredCollections.length}</span> collections
                            </p>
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

                    {/* Collections Grid - 4 cards per row */}
                    {filteredCollections.length === 0 ? (
                        <div className="text-center py-12">
                            <p className="text-text-light">No collections found in this category.</p>
                            <button
                                onClick={() => setSelectedCategory('all')}
                                className="mt-4 text-gold hover:underline"
                            >
                                View all collections
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {filteredCollections.map((collection) => (
                                <CollectionCard key={collection._id} collection={collection} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}

export default Collections