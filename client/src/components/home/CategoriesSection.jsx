import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function CategoriesSection() {
    const navigate = useNavigate()
    const [productCounts, setProductCounts] = useState({
        Women: 0,
        Men: 0,
        Accessories: 0
    })
    const [loading, setLoading] = useState(true)

    const categories = [
        {
            title: 'Women',
            image: 'https://plus.unsplash.com/premium_photo-1689575247968-d1040651e57f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            category: 'Women'
        },
        {
            title: 'Men',
            image: 'https://images.unsplash.com/photo-1622519407650-3df9883f76a5?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            category: 'Men'
        },
        {
            title: 'Accessories',
            image: 'https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            category: 'Accessories'
        },
    ]

    // Fetch real product counts from API
    useEffect(() => {
        const fetchProductCounts = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/products')
                const products = await response.json()

                // Count products by category
                const counts = {
                    Women: products.filter(p => p.category === 'Women').length,
                    Men: products.filter(p => p.category === 'Men').length,
                    Accessories: products.filter(p => p.category === 'Accessories').length
                }

                setProductCounts(counts)
                setLoading(false)
            } catch (error) {
                console.error('Error fetching product counts:', error)
                setLoading(false)
            }
        }

        fetchProductCounts()
    }, [])

    const getDisplayCount = (category) => {
        const count = productCounts[category]
        if (loading) return 'Loading...'
        return `${count}+ Products`
    }

    return (
        <section className="py-20 bg-cream">
            <div className="container-custom">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <div className="section-tag">EXPLORE</div>
                    <h2 className="section-title">Shop by Category</h2>
                    <p className="section-desc">
                        Browse our carefully curated collections designed to inspire and delight.
                    </p>
                </div>

                {/* Categories Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {categories.map((category, index) => (
                        <div
                            key={index}
                            onClick={() => navigate(`/shop?category=${category.category}`)}
                            className="group relative overflow-hidden rounded-lg cursor-pointer transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
                        >
                            <img
                                src={category.image}
                                alt={category.title}
                                className="w-full h-[450px] object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/70 to-transparent">
                                <h3 className="font-playfair text-3xl font-bold text-white mb-1">
                                    {category.title}
                                </h3>
                                <p className="text-white/80 text-xs tracking-wide">
                                    {getDisplayCount(category.category)}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default CategoriesSection