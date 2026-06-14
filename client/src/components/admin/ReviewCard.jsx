import 'react';

const ReviewCard = ({ review, onStatusChange, onDelete, onView }) => {
    const getStatusColor = (status) => {
        switch (status) {
            case 'approved':
                return 'bg-green-100 text-green-800';
            case 'pending':
                return 'bg-yellow-100 text-yellow-800';
            case 'rejected':
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const renderStars = (rating) => {
        return '★'.repeat(rating) + '☆'.repeat(5 - rating);
    };

    const statusOptions = ['pending', 'approved', 'rejected'];

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-3">
            {/* Header with Product and Customer */}
            <div className="flex justify-between items-start">
                <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-gray-900 truncate">
                        {review.productId?.name || 'Deleted Product'}
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5">
                        By {review.userName} • {new Date(review.createdAt).toLocaleDateString()}
                    </p>
                </div>
                <select
                    value={review.status || 'pending'}
                    onChange={(e) => onStatusChange(review._id, e.target.value)}
                    className={`px-2 py-1 text-xs font-medium rounded-full border-0 focus:ring-1 focus:ring-gray-500 ${getStatusColor(review.status)}`}
                >
                    {statusOptions.map((status) => (
                        <option key={status} value={status} className="text-gray-900">
                            {status.charAt(0).toUpperCase() + status.slice(1)}
                        </option>
                    ))}
                </select>
            </div>

            {/* Rating */}
            <div className="mt-2 flex items-center gap-2">
                <span className="text-sm font-semibold text-gray-900">{review.rating}</span>
                <span className="text-sm text-yellow-500">{renderStars(review.rating)}</span>
            </div>

            {/* Review Content */}
            <div className="mt-2">
                <p className="text-sm font-medium text-gray-900">{review.title}</p>
                <p className="text-xs text-gray-600 mt-1 line-clamp-2">{review.comment}</p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 mt-3 pt-3 border-t border-gray-100">
                <button
                    onClick={() => onView(review)}
                    className="flex-1 px-3 py-1.5 bg-gray-100 text-gray-700 text-xs font-medium rounded-md hover:bg-gray-200 transition-colors flex items-center justify-center gap-1"
                >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    View
                </button>
                <button
                    onClick={() => onDelete(review._id, review.title || 'Review')}
                    className="flex-1 px-3 py-1.5 bg-red-50 text-red-600 text-xs font-medium rounded-md hover:bg-red-100 transition-colors flex items-center justify-center gap-1"
                >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Delete
                </button>
            </div>
        </div>
    );
};

export default ReviewCard;