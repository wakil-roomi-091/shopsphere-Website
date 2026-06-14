import 'react';

const CollectionCard = ({ collection, onEdit, onDelete }) => {
    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-3">
            {/* Header with Collection Image and Title */}
            <div className="flex items-start gap-3">
                <img
                    src={collection.image || 'https://via.placeholder.com/60'}
                    alt={collection.title}
                    className="w-14 h-14 rounded-lg object-cover"
                />
                <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-gray-900 truncate">{collection.title}</h3>
                    <p className="text-xs text-gray-500 mt-0.5">Slug: {collection.slug}</p>
                    <div className="mt-1">
                        <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${collection.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                            {collection.isActive ? 'Active' : 'Inactive'}
                        </span>
                    </div>
                </div>
            </div>

            {/* Collection Details Grid */}
            <div className="grid grid-cols-2 gap-3 mt-4 pt-3 border-t border-gray-100">
                <div>
                    <p className="text-xs text-gray-500">Category</p>
                    <p className="text-sm font-medium text-gray-700">{collection.category}</p>
                </div>
                <div>
                    <p className="text-xs text-gray-500">Products</p>
                    <p className="text-sm font-medium text-gray-700">{collection.products || 0} items</p>
                </div>
                <div className="col-span-2">
                    <p className="text-xs text-gray-500">Description</p>
                    <p className="text-sm text-gray-600 line-clamp-2">{collection.description}</p>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 mt-4 pt-3 border-t border-gray-100">
                <button
                    onClick={() => onEdit(collection)}
                    className="flex-1 px-3 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-200 transition-colors flex items-center justify-center gap-1"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Edit
                </button>
                <button
                    onClick={() => onDelete(collection._id, collection.title)}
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

export default CollectionCard;