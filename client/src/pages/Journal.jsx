import { useState, useEffect } from 'react'
import Navbar from '../components/common/Navbar'
import ArticleCard from '../components/journal/ArticleCard'

function Journal() {
    const [selectedCategory, setSelectedCategory] = useState('all')
    const [articles, setArticles] = useState([])
    const [loading, setLoading] = useState(true)

    const categories = ['all', 'Style Tips', 'Lookbook', 'Behind the Scenes', 'Care Guides']

    useEffect(() => {
        const fetchArticles = async () => {
            try {
                const url = selectedCategory === 'all'
                    ? 'http://localhost:5000/api/articles'
                    : `http://localhost:5000/api/articles?category=${selectedCategory}`
                const response = await fetch(url)
                const data = await response.json()
                setArticles(data)
                setLoading(false)
            } catch (error) {
                console.error('Error fetching articles:', error)
                setLoading(false)
            }
        }

        fetchArticles()
    }, [selectedCategory])

    if (loading) {
        return (
            <>
                <Navbar />
                <div className="min-h-screen bg-cream flex items-center justify-center pt-32">
                    <div className="text-text-light">Loading articles...</div>
                </div>
            </>
        )
    }

    return (
        <>
            <Navbar />

            <div className="relative h-[40vh] min-h-[300px] bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1920&h=400&fit=crop&q=80")' }}>
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
                    <h1 className="font-playfair text-4xl md:text-6xl font-bold text-white mb-3">The Journal</h1>
                    <p className="text-white/90 text-base md:text-lg max-w-2xl">
                        Stories, style guides, and inspiration from the ShopSphere community.
                    </p>
                </div>
            </div>

            <div className="min-h-screen bg-cream py-12 pb-20">
                <div className="container-custom">
                    <div className="flex flex-wrap justify-center gap-3 mb-10">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-4 py-2 text-sm font-semibold tracking-wide transition-all duration-200 rounded-md ${selectedCategory === cat
                                    ? 'bg-charcoal text-warm-white'
                                    : 'bg-warm-white border border-border text-text-light hover:bg-charcoal hover:text-warm-white'
                                    }`}
                            >
                                {cat === 'all' ? 'All' : cat}
                            </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {articles.map((article) => (
                            <ArticleCard key={article._id} article={article} />
                        ))}
                    </div>

                    {articles.length === 0 && (
                        <div className="text-center py-12">
                            <p className="text-text-light">No articles found in this category.</p>
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}

export default Journal