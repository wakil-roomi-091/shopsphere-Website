function ShopHeader({ totalProducts, sortBy, onSortChange }) {
    return (
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 pb-4 border-b border-border">
            <div>
                <p className="text-text-light text-sm">
                    Showing <span className="font-semibold text-charcoal">{totalProducts}</span> products
                </p>
            </div>

            <div className="flex items-center gap-3">
                <label className="text-text-light text-sm">Sort by:</label>
                <select
                    value={sortBy}
                    onChange={(e) => onSortChange(e.target.value)}
                    className="px-4 py-2 bg-warm-white border border-border text-text-light text-sm focus:outline-none focus:border-gold cursor-pointer"
                >
                    <option value="featured">Featured</option>
                    <option value="price_asc">Price: Low to High</option>
                    <option value="price_desc">Price: High to Low</option>
                    <option value="newest">Newest First</option>
                </select>
            </div>
        </div>
    )
}

export default ShopHeader