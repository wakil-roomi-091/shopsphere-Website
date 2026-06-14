import 'react';

const NewsletterCard = ({ subscriber, onDelete }) => {
    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-3">
            {/* Header with Email and Status */}
            <div className="flex justify-between items-start">
                <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-gray-900 truncate">{subscriber.email}</h3>
                </div>
                <span className={`inline-flex px-2 py-1 text-xs rounded-full ${subscriber.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {subscriber.isActive ? 'Active' : 'Inactive'}
                </span>
            </div>

            {/* Subscriber Details */}
            <div className="mt-3 pt-3 border-t border-gray-100">
                <div className="grid grid-cols-1 gap-2">
                    <div>
                        <p className="text-xs text-gray-500">Subscribed Date</p>
                        <p className="text-sm text-gray-700">{new Date(subscriber.subscribedAt).toLocaleDateString()}</p>
                    </div>
                    <div>
                        <p className="text-xs text-gray-500">Subscribed Time</p>
                        <p className="text-sm text-gray-700">{new Date(subscriber.subscribedAt).toLocaleTimeString()}</p>
                    </div>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 mt-4 pt-3 border-t border-gray-100">
                <button
                    onClick={() => onDelete(subscriber._id, subscriber.email)}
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

export default NewsletterCard;