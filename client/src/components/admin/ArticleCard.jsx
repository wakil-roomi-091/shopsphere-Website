import 'react';

const ArticleCard = ({ article, onEdit, onDelete }) => {
    const getCategoryColor = (category) => {
        switch (category) {
            case 'Style Tips':
                return 'bg-pink-100 text-pink-800';
            case 'Lookbook':
                return 'bg-purple-100 text-purple-800';
            case 'Behind the Scenes':
                return 'bg-blue-100 text-blue-800';
            case 'Care Guides':
                return 'bg-green-100 text-green-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-3">
            {/* Header with Title and Status */}
            <div className="flex justify-between items-start">
                <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-gray-900 truncate">{article.title}</h3>
                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                        <span className={`inline-flex px-2 py-0.5 text-xs font-medium rounded-full ${getCategoryColor(article.category)}`}>
                            {article.category}
                        </span>
                        <span className={`inline-flex px-2 py-0.5 text-xs rounded-full ${article.isPublished ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                            {article.isPublished ? 'Published' : 'Draft'}
                        </span>
                    </div>
                </div>
            </div>

            {/* Excerpt */}
            {article.excerpt && (
                <div className="mt-2">
                    <p className="text-xs text-gray-600 line-clamp-2">{article.excerpt}</p>
                </div>
            )}

            {/* Article Details Grid */}
            <div className="grid grid-cols-2 gap-3 mt-3 pt-3 border-t border-gray-100">
                <div>
                    <p className="text-xs text-gray-500">Published Date</p>
                    <p className="text-sm text-gray-700">{new Date(article.publishedAt || article.createdAt).toLocaleDateString()}</p>
                </div>
                <div>
                    <p className="text-xs text-gray-500">Views</p>
                    <p className="text-sm font-medium text-gray-700">{article.views || 0} views</p>
                </div>
            </div>

            {/* Author */}
            {article.author && (
                <div className="mt-2">
                    <p className="text-xs text-gray-500">Author</p>
                    <p className="text-sm text-gray-700">{article.author}</p>
                </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-2 mt-4 pt-3 border-t border-gray-100">
                <button
                    onClick={() => onEdit(article)}
                    className="flex-1 px-3 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-200 transition-colors flex items-center justify-center gap-1"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Edit
                </button>
                <button
                    onClick={() => onDelete(article._id, article.title)}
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

export default ArticleCard;