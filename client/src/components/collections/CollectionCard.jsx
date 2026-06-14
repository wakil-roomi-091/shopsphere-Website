import { useNavigate } from 'react-router-dom'

function CollectionCard({ collection }) {
    const navigate = useNavigate()

    const handleClick = () => {
        // Map collection titles to correct shop categories
        const categoryMapping = {
            // Footwear Collections
            "Men's Footwear": "Footwear",
            "Women's Footwear": "Footwear",
            "Footwear Collection": "Footwear",

            // Bags Collections
            "Men's Bags & Wallets": "Bags",
            "Women's Bags & Wallets": "Bags",
            "Bags & Wallets": "Bags",

            // Accessories Collections
            "Men's Accessories": "Accessories",
            "Women's Accessories": "Accessories",

            // Outerwear Collections
            "Sale Collection": "Outerwear",
            "Winter Collection": "Outerwear",

            // Men's Collections
            "Men's Fashion": "Men",
            "Men's Summer Collection": "Men",
            "Men's Winter Collection": "Men",

            // Women's Collections
            "Women's Fashion": "Women",
            "Women's Summer Collection": "Women",
            "Women's Winter Collection": "Women",
            "New Arrivals": "Women",
        }

        // Use mapping if exists, otherwise use collection category
        const targetCategory = categoryMapping[collection.title] || collection.category

        navigate(`/shop?category=${targetCategory}`)
    }

    return (
        <div
            onClick={handleClick}
            className="block group bg-warm-white border border-border transition-all duration-300 hover:shadow-lg hover:-translate-y-1 overflow-hidden cursor-pointer"
        >
            {/* Image Section */}
            <div className="relative overflow-hidden h-56">
                <img
                    src={collection.image}
                    alt={collection.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            {/* Content Section */}
            <div className="p-5">
                {/* Category Badge */}
                <div className="mb-2">
                    <span className="inline-block px-2 py-0.5 bg-cream text-text-light text-[0.65rem] font-medium tracking-wide uppercase">
                        {collection.category}
                    </span>
                </div>

                {/* Title */}
                <h3 className="font-playfair text-lg font-bold text-charcoal mb-2 group-hover:text-gold transition-colors duration-200">
                    {collection.title}
                </h3>

                {/* Description */}
                <p className="text-text-light text-sm leading-relaxed mb-3 line-clamp-2">
                    {collection.description}
                </p>

                {/* Products Count + Shop Link */}
                <div className="flex items-center justify-between pt-2 border-t border-border">
                    <span className="text-xs font-medium text-gold">
                        {collection.products || 0} products
                    </span>
                    <span className="text-xs text-text-light group-hover:text-gold transition-colors duration-200 flex items-center gap-1">
                        Explore
                        <svg className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </span>
                </div>
            </div>
        </div>
    )
}

export default CollectionCard