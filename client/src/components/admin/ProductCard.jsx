import 'react';

const ProductCard = ({ product, onEdit, onDelete }) => {
    const getBadgeColor = (badge) => {
        switch (badge) {
            case 'New':
                return 'bg-green-100 text-green-800';
            case 'Sale':
                return 'bg-red-100 text-red-800';
            case 'Best Seller':
                return 'bg-yellow-100 text-yellow-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-3">
            {/* Header with Product Image and Name */}
            <div className="flex items-start gap-3">
                <img
                    src={product.images?.[0] || 'https://via.placeholder.com/60'}
                    alt={product.name}
                    className="w-14 h-14 rounded-lg object-cover"
                />
                <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-gray-900 truncate">{product.name}</h3>
                    <p className="text-xs text-gray-500 mt-0.5">ID: {product._id?.slice(-8)}</p>
                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                        <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${getBadgeColor(product.badge)}`}>
                            {product.badge || 'No Badge'}
                        </span>
                        {product.isFeatured && (
                            <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-gray-100 text-gray-700">
                                Featured
                            </span>
                        )}
                    </div>
                </div>
            </div>

            {/* Product Details Grid */}
            <div className="grid grid-cols-2 gap-3 mt-4 pt-3 border-t border-gray-100">
                <div>
                    <p className="text-xs text-gray-500">Price</p>
                    <p className="text-sm font-semibold text-gray-900">${product.price?.toFixed(2)}</p>
                </div>
                <div>
                    <p className="text-xs text-gray-500">Category</p>
                    <p className="text-sm text-gray-700">{product.category}</p>
                </div>
                <div>
                    <p className="text-xs text-gray-500">Stock</p>
                    <p className={`text-sm font-medium ${product.countInStock < 10 ? 'text-red-600' : 'text-gray-700'}`}>
                        {product.countInStock} {product.countInStock === 1 ? 'unit' : 'units'}
                    </p>
                </div>
                <div>
                    <p className="text-xs text-gray-500">Status</p>
                    <p className={`text-sm font-medium ${product.countInStock === 0 ? 'text-red-600' : 'text-green-600'}`}>
                        {product.countInStock === 0 ? 'Out of Stock' : product.countInStock < 10 ? 'Low Stock' : 'In Stock'}
                    </p>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 mt-4 pt-3 border-t border-gray-100">
                <button
                    onClick={() => onEdit(product)}
                    className="flex-1 px-3 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-200 transition-colors flex items-center justify-center gap-1"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Edit
                </button>
                <button
                    onClick={() => onDelete(product._id, product.name)}
                    className="flex-1 px-3 py-2 bg-red-50 text-red-600 text-sm font-medium rounded-md hover:bg-red-100 transition-colors flex items-center justify-center gap-1"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Delete
                </button>
            </div>
        </div>
    );
};

export default ProductCard;