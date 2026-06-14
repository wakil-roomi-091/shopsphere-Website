function ShopFilters({ categories, selectedCategory, onCategoryChange, priceRange, onPriceChange }) {
    return (
        <div className="space-y-6">
            {/* Categories */}
            <div>
                <h3 className="font-semibold text-charcoal mb-3">Categories</h3>
                <div className="space-y-2">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => onCategoryChange(cat.id)}
                            className={`block w-full text-left px-3 py-2 text-sm transition-colors ${
                                selectedCategory === cat.id
                                    ? 'bg-gold text-white'
                                    : 'text-text-light hover:bg-cream'
                            }`}
                        >
                            {cat.name}
                            {cat.count !== null && cat.count > 0 && (
                                <span className="float-right text-xs opacity-70">
                                    {cat.count}
                                </span>
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* Price Range */}
            <div>
                <h3 className="font-semibold text-charcoal mb-3">Price Range</h3>
                <div className="px-2">
                    <input
                        type="range"
                        min="0"
                        max="500"
                        value={priceRange[1]}
                        onChange={(e) => onPriceChange([0, parseInt(e.target.value)])}
                        className="w-full accent-gold"
                    />
                    <div className="flex justify-between mt-2 text-sm text-text-light">
                        <span>$0</span>
                        <span>${priceRange[1]}+</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ShopFilters