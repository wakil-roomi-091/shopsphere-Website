const ArticleTableRow = ({ article, onEdit, onDelete }) => {
    const getCategoryColor = (category) => {
        const colors = {
            'Style Tips': 'bg-blue-100 text-blue-800',
            'Lookbook': 'bg-purple-100 text-purple-800',
            'Behind the Scenes': 'bg-orange-100 text-orange-800',
            'Care Guides': 'bg-green-100 text-green-800',
        };
        return colors[category] || 'bg-gray-100 text-gray-800';
    };

    return (
        <tr className="hover:bg-gray-50">
            <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                    {article.image && (
                        <img
                            src={article.image}
                            alt={article.title}
                            className="w-10 h-10 rounded object-cover"
                        />
                    )}
                    <div>
                        <div className="text-sm font-medium text-gray-900">{article.title}</div>
                        <div className="text-xs text-gray-500">{article.slug}</div>
                    </div>
                </div>
            </td>
            <td className="px-6 py-4">
                <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getCategoryColor(article.category)}`}>
                    {article.category}
                </span>
            </td>
            <td className="px-6 py-4">
                <span className={`inline-flex px-2 py-1 text-xs rounded-full ${article.isPublished ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                    {article.isPublished ? 'Published' : 'Draft'}
                </span>
            </td>
            <td className="px-6 py-4">
                <div className="text-sm text-gray-600">
                    {new Date(article.createdAt).toLocaleDateString()}
                </div>
            </td>
            <td className="px-6 py-4">
                <div className="text-sm text-gray-600">{article.views || 0} views</div>
            </td>
            <td className="px-6 py-4 text-right">
                <div className="flex items-center justify-end space-x-3">
                    <button
                        onClick={() => onEdit(article)}
                        className="text-gray-600 hover:text-gray-900 transition-colors"
                        title="Edit"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                    </button>
                    <button
                        onClick={() => onDelete(article._id, article.title)}
                        className="text-red-600 hover:text-red-800 transition-colors"
                        title="Delete"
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

export default ArticleTableRow;