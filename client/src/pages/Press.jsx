import { useState, useEffect } from 'react'
import Navbar from '../components/common/Navbar'

function Press() {
    const [press, setPress] = useState([])
    const [featuredPress, setFeaturedPress] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchPress = async () => {
            try {
                const [allRes, featuredRes] = await Promise.all([
                    fetch('http://localhost:5000/api/press'),
                    fetch('http://localhost:5000/api/press/featured')
                ])

                const allData = await allRes.json()
                const featuredData = await featuredRes.json()

                setPress(allData)
                setFeaturedPress(featuredData)
                setLoading(false)
            } catch (error) {
                console.error('Error fetching press:', error)
                setLoading(false)
            }
        }

        fetchPress()
    }, [])

    if (loading) {
        return (
            <>
                <Navbar />
                <div className="min-h-screen bg-cream flex items-center justify-center pt-32">
                    <div className="text-text-light">Loading press mentions...</div>
                </div>
            </>
        )
    }

    return (
        <>
            <Navbar />

            {/* Hero Section */}
            <div className="relative h-[35vh] min-h-[250px] bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1920&h=400&fit=crop&q=80")' }}>
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
                    <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-3">Press & Media</h1>
                    <p className="text-white/90 text-base max-w-2xl">
                        ShopSphere in the news
                    </p>
                </div>
            </div>

            <div className="min-h-screen bg-cream py-16 pb-24">
                <div className="container-custom max-w-6xl mx-auto px-4">

                    {/* Featured Press Logos Strip */}
                    {featuredPress.length > 0 && (
                        <div className="mb-12">
                            <h2 className="font-playfair text-2xl font-bold text-charcoal text-center mb-8">As Seen In</h2>
                            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
                                {featuredPress.map((item) => (
                                    <a
                                        key={item._id}
                                        href={item.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="grayscale hover:grayscale-0 transition-all duration-300"
                                    >
                                        {item.outletLogo ? (
                                            <img
                                                src={item.outletLogo}
                                                alt={item.outlet}
                                                className="h-8 md:h-10 w-auto object-contain"
                                            />
                                        ) : (
                                            <span className="text-xl font-bold text-gray-400">{item.outlet}</span>
                                        )}
                                    </a>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Press Mentions Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {press.map((item) => (
                            <div key={item._id} className="bg-white rounded-lg border border-border overflow-hidden hover:shadow-md transition-shadow">
                                <div className="p-6">
                                    <div className="flex items-center gap-3 mb-3">
                                        {item.outletLogo && (
                                            <img
                                                src={item.outletLogo}
                                                alt={item.outlet}
                                                className="h-6 w-auto object-contain"
                                            />
                                        )}
                                        <span className="text-gold text-xs font-semibold uppercase tracking-wider">
                                            {item.outlet}
                                        </span>
                                    </div>
                                    <h3 className="font-playfair text-lg font-bold text-charcoal mb-2 line-clamp-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-text-light text-sm mb-3 line-clamp-3">
                                        {item.description}
                                    </p>
                                    <div className="flex items-center justify-between">
                                        <span className="text-text-muted text-xs">
                                            {new Date(item.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                                        </span>
                                        <a
                                            href={item.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-gold text-sm font-medium hover:underline"
                                        >
                                            Read More →
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {press.length === 0 && (
                        <div className="text-center py-12">
                            <p className="text-text-light">No press mentions yet.</p>
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}

export default Press