import { Link } from 'react-router-dom'

function ArticleCard({ article }) {
    return (
        <Link
            to={`/journal/${article.slug}`}
            className="group block bg-warm-white border border-border overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
        >
            <div className="relative overflow-hidden aspect-[4/3]">
                <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3">
                    <span className="px-2 py-1 bg-gold text-white text-xs font-semibold tracking-wide uppercase">
                        {article.category}
                    </span>
                </div>
            </div>

            <div className="p-5">
                <div className="text-text-muted text-xs mb-2">
                    {article.date}
                </div>
                <h3 className="text-xl font-playfair font-bold text-charcoal mb-2 line-clamp-2">
                    {article.title}
                </h3>
                <p className="text-text-light text-sm mb-4 line-clamp-3">
                    {article.excerpt}
                </p>
                <div className="inline-flex items-center gap-2 text-gold text-sm font-semibold group-hover:gap-3 transition-all">
                    <span>Read More</span>
                    <span className="text-lg">→</span>
                </div>
            </div>
        </Link>
    )
}

export default ArticleCard