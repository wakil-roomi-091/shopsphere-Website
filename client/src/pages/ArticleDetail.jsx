import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import Navbar from '../components/common/Navbar'

function ArticleDetail() {
    const { slug } = useParams()
    const navigate = useNavigate()
    const [article, setArticle] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchArticle = async () => {
            try {
                const response = await fetch(`http://localhost:5000/api/articles/${slug}`)
                if (!response.ok) {
                    navigate('/journal')
                    return
                }
                const data = await response.json()
                setArticle(data)
                setLoading(false)
            } catch (error) {
                console.error('Error fetching article:', error)
                navigate('/journal')
            }
        }

        fetchArticle()
    }, [slug, navigate])

    if (loading) {
        return (
            <>
                <Navbar />
                <div className="min-h-screen bg-cream flex items-center justify-center pt-32">
                    <div className="text-text-light">Loading article...</div>
                </div>
            </>
        )
    }

    if (!article) {
        return null
    }

    return (
        <>
            <Navbar />
            <div className="min-h-screen bg-cream pt-32 pb-20">
                <div className="container-custom max-w-4xl mx-auto">
                    <div className="relative mb-8 rounded-xl overflow-hidden h-[400px] md:h-[500px]">
                        <img
                            src={article.image}
                            alt={article.title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/60" />
                        <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                            <span className="inline-block px-3 py-1 bg-gold text-white text-xs font-semibold tracking-wide uppercase mb-3">
                                {article.category}
                            </span>
                            <h1 className="text-3xl md:text-5xl font-playfair font-bold mb-2 drop-shadow-lg text-white">
                                {article.title}
                            </h1>
                            <p className="text-white/90 text-sm drop-shadow-md">
                                {new Date(article.createdAt).toLocaleDateString()} • By {article.author || 'ShopSphere Team'}
                            </p>
                        </div>
                    </div>

                    <div className="bg-warm-white border border-border rounded-xl p-8 md:p-12">
                        <div className="prose prose-lg max-w-none text-text-light whitespace-pre-wrap">
                            {article.content}
                        </div>
                    </div>

                    <div className="mt-8 text-center">
                        <Link to="/journal" className="inline-flex items-center gap-2 text-gold hover:gap-3 transition-all">
                            ← Back to Journal
                        </Link>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ArticleDetail