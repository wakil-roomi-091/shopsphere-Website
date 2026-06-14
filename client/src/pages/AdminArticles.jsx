import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from '../components/admin/AdminSidebar';
import ConfirmModal from '../components/common/ConfirmModal';
import ActionModal from '../components/common/ActionModal';
import ArticleFormModal from '../components/admin/ArticleFormModal';
import ArticleTableRow from '../components/admin/ArticleTableRow';
import ArticleCard from '../components/admin/ArticleCard';

const AdminArticles = () => {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showFormModal, setShowFormModal] = useState(false);
    const [editingArticle, setEditingArticle] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('');
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [showActionModal, setShowActionModal] = useState(false);
    const [deleteId, setDeleteId] = useState(null);
    const [deleteName, setDeleteName] = useState('');
    const [actionType, setActionType] = useState('');
    const [actionItemName, setActionItemName] = useState('');
    const navigate = useNavigate();
    const token = localStorage.getItem('userToken');

    const categories = ['Style Tips', 'Lookbook', 'Behind the Scenes', 'Care Guides'];

    const fetchArticles = useCallback(async () => {
        if (!token) {
            navigate('/login');
            return;
        }

        try {
            const response = await fetch('http://localhost:5000/api/articles/admin/all', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.status === 401 || response.status === 403) {
                navigate('/login');
                return;
            }

            const data = await response.json();
            setArticles(data);
        } catch (error) {
            console.error('Error fetching articles:', error);
        } finally {
            setLoading(false);
        }
    }, [token, navigate]);

    useEffect(() => {
        const loadArticles = async () => {
            await fetchArticles();
        };
        loadArticles();
    }, [fetchArticles]);

    const handleSubmit = async (formData) => {
        const isEditing = !!editingArticle;
        const url = isEditing
            ? `http://localhost:5000/api/articles/admin/${editingArticle._id}`
            : 'http://localhost:5000/api/articles/admin';

        const method = isEditing ? 'PUT' : 'POST';

        try {
            const response = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                await fetchArticles();
                setShowFormModal(false);
                setEditingArticle(null);
                setActionType(isEditing ? 'edit' : 'add');
                setActionItemName(formData.title);
                setShowActionModal(true);
            }
        } catch (error) {
            console.error('Error saving article:', error);
        }
    };

    const confirmDelete = (articleId, articleTitle) => {
        setDeleteId(articleId);
        setDeleteName(articleTitle);
        setShowConfirmModal(true);
    };

    const handleDelete = async () => {
        if (!deleteId) return;

        try {
            const response = await fetch(`http://localhost:5000/api/articles/admin/${deleteId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                await fetchArticles();
                setShowConfirmModal(false);
                setActionType('delete');
                setActionItemName(deleteName);
                setShowActionModal(true);
                setDeleteId(null);
                setDeleteName('');
            }
        } catch (error) {
            console.error('Error deleting article:', error);
        }
    };

    const handleEdit = (article) => {
        setEditingArticle(article);
        setShowFormModal(true);
    };

    const filteredArticles = articles.filter(article => {
        const matchesSearch = article.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            article.excerpt?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = categoryFilter ? article.category === categoryFilter : true;
        return matchesSearch && matchesCategory;
    });

    const stats = {
        total: articles.length,
        published: articles.filter(a => a.isPublished).length,
        drafts: articles.filter(a => !a.isPublished).length,
    };

    if (loading) {
        return (
            <div className="flex min-h-screen bg-gray-100">
                <AdminSidebar />
                <div className="flex-1 flex items-center justify-center pt-20">
                    <div className="text-gray-500">Loading articles...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen bg-gray-100">
            <AdminSidebar />
            <main className="flex-1 overflow-y-auto pt-20">
                <div className="p-4 md:p-8">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 md:mb-8">
                        <div>
                            <h1 className="text-xl md:text-2xl font-semibold text-gray-900">Journal Articles</h1>
                            <p className="text-sm text-gray-500 mt-1">Manage your blog posts</p>
                        </div>
                        <button
                            onClick={() => {
                                setEditingArticle(null);
                                setShowFormModal(true);
                            }}
                            className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-md hover:bg-gray-800"
                        >
                            + Write Article
                        </button>
                    </div>

                    {/* Stats Cards - Responsive */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 mb-6">
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Total Articles</p>
                            <p className="text-xl md:text-2xl font-semibold text-gray-900">{stats.total}</p>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Published</p>
                            <p className="text-xl md:text-2xl font-semibold text-green-600">{stats.published}</p>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Drafts</p>
                            <p className="text-xl md:text-2xl font-semibold text-yellow-600">{stats.drafts}</p>
                        </div>
                    </div>

                    {/* Search and Filter */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                        <div className="px-4 md:px-6 py-4 border-b border-gray-200 flex flex-col sm:flex-row gap-4">
                            <input
                                type="text"
                                placeholder="Search articles..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500 text-sm"
                            />
                            <select
                                value={categoryFilter}
                                onChange={(e) => setCategoryFilter(e.target.value)}
                                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500 text-sm"
                            >
                                <option value="">All Categories</option>
                                {categories.map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>

                        {/* Desktop: Table View */}
                        <div className="hidden md:block overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Views</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {filteredArticles.map((article) => (
                                        <ArticleTableRow
                                            key={article._id}
                                            article={article}
                                            onEdit={handleEdit}
                                            onDelete={confirmDelete}
                                        />
                                    ))}
                                </tbody>
                            </table>

                            {filteredArticles.length === 0 && (
                                <div className="text-center py-12 text-gray-500">
                                    No articles found
                                </div>
                            )}
                        </div>

                        {/* Mobile: Card View */}
                        <div className="md:hidden p-4">
                            {filteredArticles.length === 0 ? (
                                <div className="text-center py-12 text-gray-500">
                                    No articles found
                                </div>
                            ) : (
                                filteredArticles.map((article) => (
                                    <ArticleCard
                                        key={article._id}
                                        article={article}
                                        onEdit={handleEdit}
                                        onDelete={confirmDelete}
                                    />
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </main>

            <ArticleFormModal
                key={editingArticle?._id || 'new'} 
                isOpen={showFormModal}
                onClose={() => {
                    setShowFormModal(false);
                    setEditingArticle(null);
                }}
                onSubmit={handleSubmit}
                article={editingArticle}
                categories={categories}
            />

            <ConfirmModal
                isOpen={showConfirmModal}
                onClose={() => {
                    setShowConfirmModal(false);
                    setDeleteId(null);
                    setDeleteName('');
                }}
                onConfirm={handleDelete}
                title="Delete Article"
                itemName={deleteName}
                confirmText="Delete"
            />

            <ActionModal
                isOpen={showActionModal}
                onClose={() => setShowActionModal(false)}
                type={actionType}
                itemName={actionItemName}
                action={actionType}
            />
        </div>
    );
};

export default AdminArticles;