import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from '../components/admin/AdminSidebar';
import CollectionFormModal from '../components/admin/CollectionFormModal';
import CollectionTableRow from '../components/admin/CollectionTableRow';
import CollectionCard from '../components/admin/CollectionCard';
import ConfirmModal from '../components/common/ConfirmModal';
import ActionModal from '../components/common/ActionModal';

const AdminCollections = () => {
    const [collections, setCollections] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingCollection, setEditingCollection] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('');
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [showActionModal, setShowActionModal] = useState(false);
    const [deleteId, setDeleteId] = useState(null);
    const [deleteName, setDeleteName] = useState('');
    const [actionType, setActionType] = useState('');
    const [actionItemName, setActionItemName] = useState('');
    const navigate = useNavigate();

    const categories = ['Women', 'Men', 'Outerwear', 'Accessories'];

    const fetchCollections = useCallback(async () => {
        const token = localStorage.getItem('userToken');

        if (!token) {
            navigate('/login');
            return;
        }

        try {
            const response = await fetch('http://localhost:5000/api/collections/admin/all', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.status === 401 || response.status === 403) {
                navigate('/login');
                return;
            }

            if (!response.ok) {
                throw new Error('Failed to fetch collections');
            }

            const data = await response.json();
            setCollections(data);
        } catch (error) {
            console.error('Error fetching collections:', error);
        } finally {
            setLoading(false);
        }
    }, [navigate]);

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchCollections();
        }, 0);
        return () => clearTimeout(timer);
    }, [fetchCollections]);

    const handleSubmit = async (formData) => {
        const token = localStorage.getItem('userToken');
        const isEditing = !!editingCollection;

        const itemName = formData.title || (editingCollection?.title || 'Collection');

        const url = isEditing
            ? `http://localhost:5000/api/collections/admin/${editingCollection._id}`
            : 'http://localhost:5000/api/collections/admin/create';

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
                await fetchCollections();
                setShowModal(false);
                setEditingCollection(null);

                setActionType(isEditing ? 'edit' : 'add');
                setActionItemName(itemName);
                setShowActionModal(true);
            }
        } catch (error) {
            console.error('Error saving collection:', error);
        }
    };

    const confirmDelete = (collectionId, collectionTitle) => {
        setDeleteId(collectionId);
        setDeleteName(collectionTitle);
        setShowConfirmModal(true);
    };

    const handleDelete = async () => {
        if (!deleteId) return;

        const token = localStorage.getItem('userToken');

        try {
            const response = await fetch(`http://localhost:5000/api/collections/admin/${deleteId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                await fetchCollections();
                setShowConfirmModal(false);

                setActionType('delete');
                setActionItemName(deleteName);
                setShowActionModal(true);

                setDeleteId(null);
                setDeleteName('');
            }
        } catch (error) {
            console.error('Error deleting collection:', error);
        }
    };

    const handleEdit = (collection) => {
        setEditingCollection(collection);
        setShowModal(true);
    };

    const filteredCollections = collections.filter(collection => {
        const matchesSearch = collection.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            collection.category?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = categoryFilter ? collection.category === categoryFilter : true;
        return matchesSearch && matchesCategory;
    });

    const stats = {
        total: collections.length,
        women: collections.filter(c => c.category === 'Women').length,
        men: collections.filter(c => c.category === 'Men').length,
        outerwear: collections.filter(c => c.category === 'Outerwear').length,
        accessories: collections.filter(c => c.category === 'Accessories').length,
        active: collections.filter(c => c.isActive !== false).length
    };

    if (loading) {
        return (
            <div className="flex min-h-screen bg-gray-100">
                <AdminSidebar />
                <div className="flex-1 flex items-center justify-center pt-20">
                    <div className="text-gray-500">Loading collections...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen bg-gray-100">
            <AdminSidebar />
            <main className="flex-1 overflow-y-auto pt-20">
                <div className="p-4 md:p-8">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                        <div>
                            <h1 className="text-xl md:text-2xl font-semibold text-gray-900">Collections</h1>
                            <p className="text-sm text-gray-500 mt-1">Manage your featured collections</p>
                        </div>
                        <button
                            onClick={() => {
                                setEditingCollection(null);
                                setShowModal(true);
                            }}
                            className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-md hover:bg-gray-800"
                        >
                            Add New Collection
                        </button>
                    </div>

                    {/* Stats Cards - Responsive */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 md:gap-4 mb-6">
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Total</p>
                            <p className="text-xl md:text-2xl font-semibold text-gray-900">{stats.total}</p>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Women</p>
                            <p className="text-xl md:text-2xl font-semibold text-pink-600">{stats.women}</p>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Men</p>
                            <p className="text-xl md:text-2xl font-semibold text-blue-600">{stats.men}</p>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Outerwear</p>
                            <p className="text-xl md:text-2xl font-semibold text-green-600">{stats.outerwear}</p>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Accessories</p>
                            <p className="text-xl md:text-2xl font-semibold text-purple-600">{stats.accessories}</p>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Active</p>
                            <p className="text-xl md:text-2xl font-semibold text-green-600">{stats.active}</p>
                        </div>
                    </div>

                    {/* Search and Filter */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                        <div className="px-4 md:px-6 py-4 border-b border-gray-200 flex flex-col sm:flex-row gap-4">
                            <input
                                type="text"
                                placeholder="Search collections by title or category..."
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
                                <option value="Women">Women</option>
                                <option value="Men">Men</option>
                                <option value="Outerwear">Outerwear</option>
                                <option value="Accessories">Accessories</option>
                            </select>
                        </div>

                        {/* Desktop: Table View */}
                        <div className="hidden md:block overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Collection</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Products</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {filteredCollections.map((collection) => (
                                        <CollectionTableRow
                                            key={collection._id}
                                            collection={collection}
                                            onEdit={handleEdit}
                                            onDelete={confirmDelete}
                                        />
                                    ))}
                                </tbody>
                            </table>

                            {filteredCollections.length === 0 && (
                                <div className="text-center py-12 text-gray-500">
                                    No collections found
                                </div>
                            )}
                        </div>

                        {/* Mobile: Card View */}
                        <div className="md:hidden p-4">
                            {filteredCollections.length === 0 ? (
                                <div className="text-center py-12 text-gray-500">
                                    No collections found
                                </div>
                            ) : (
                                filteredCollections.map((collection) => (
                                    <CollectionCard
                                        key={collection._id}
                                        collection={collection}
                                        onEdit={handleEdit}
                                        onDelete={confirmDelete}
                                    />
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </main>

            {/* Collection Form Modal */}
            <CollectionFormModal
                isOpen={showModal}
                onClose={() => {
                    setShowModal(false);
                    setEditingCollection(null);
                }}
                onSubmit={handleSubmit}
                collection={editingCollection}
                categories={categories}
            />

            {/* Delete Confirmation Modal */}
            <ConfirmModal
                isOpen={showConfirmModal}
                onClose={() => {
                    setShowConfirmModal(false);
                    setDeleteId(null);
                    setDeleteName('');
                }}
                onConfirm={handleDelete}
                title="Delete Collection"
                itemName={deleteName}
                confirmText="Delete"
            />

            {/* Success Action Modal */}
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

export default AdminCollections;