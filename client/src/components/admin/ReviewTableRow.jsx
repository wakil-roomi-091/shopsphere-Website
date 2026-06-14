const ReviewTableRow = ({ review, onStatusChange, onDelete, onView }) => {
    const getStatusBadge = (status) => {
        const styles = {
            approved: 'bg-green-100 text-green-800',
            pending: 'bg-yellow-100 text-yellow-800',
            rejected: 'bg-red-100 text-red-800'
        };
        return styles[status] || 'bg-gray-100 text-gray-800';
    };

    const renderStars = (rating) => {
        return '★'.repeat(rating) + '☆'.repeat(5 - rating);
    };

    return (
        <tr className="hover:bg-gray-50">
            <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                    {review.productId?.images?.[0] && (
                        <img
                            src={review.productId.images[0]}
                            alt={review.productId?.name}
                            className="w-10 h-10 rounded object-cover"
                        />
                    )}
                    <div className="text-sm font-medium text-gray-900">
                        {review.productId?.name || 'Deleted Product'}
                    </div>
                </div>
            </td>
            <td className="px-6 py-4">
                <div className="text-sm text-gray-900">{review.userName}</div>
                <div className="text-xs text-gray-500">{review.userId?.email}</div>
            </td>
            <td className="px-6 py-4">
                <div className="text-sm font-medium text-gray-900">{review.title}</div>
                <div className="text-sm text-gray-600 truncate max-w-xs">{review.comment}</div>
            </td>
            <td className="px-6 py-4">
                <div className="flex items-center gap-1">
                    <span className="text-sm font-medium text-gray-900">{review.rating}</span>
                    <span className="text-sm text-yellow-500">{renderStars(review.rating)}</span>
                </div>
            </td>
            <td className="px-6 py-4">
                <select
                    value={review.status}
                    onChange={(e) => onStatusChange(review._id, e.target.value)}
                    className={`text-xs px-2 py-1 rounded-md border-0 focus:ring-1 focus:ring-gray-500 cursor-pointer ${getStatusBadge(review.status)}`}
                >
                    <option value="approved">Approved</option>
                    <option value="pending">Pending</option>
                    <option value="rejected">Rejected</option>
                </select>
            </td>
            <td className="px-6 py-4">
                <div className="text-sm text-gray-600">
                    {new Date(review.createdAt).toLocaleDateString()}
                </div>
            </td>
            <td className="px-6 py-4 text-right">
                <div className="flex items-center justify-end space-x-3">
                    <button
                        onClick={() => onView(review)}
                        className="text-gray-600 hover:text-gray-900 transition-colors"
                        title="View Details"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                    </button>
                    <button
                        onClick={() => onDelete(review._id, review.title || `Review by ${review.userName}`)}
                        className="text-red-600 hover:text-red-800 transition-colors"
                        title="Delete Review"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    </button>
                </div>
            </td>
        </tr>
    );
};

export default ReviewTableRow;