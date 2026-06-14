import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from '../components/admin/AdminSidebar';
import ConfirmModal from '../components/common/ConfirmModal';
import ActionModal from '../components/common/ActionModal';
import PressFormModal from '../components/admin/PressFormModal';
import PressTableRow from '../components/admin/PressTableRow';
import PressCard from '../components/admin/PressCard';

const AdminPress = () => {
    const [press, setPress] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showFormModal, setShowFormModal] = useState(false);
    const [editingPress, setEditingPress] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [showActionModal, setShowActionModal] = useState(false);
    const [deleteId, setDeleteId] = useState(null);
    const [deleteName, setDeleteName] = useState('');
    const [actionType, setActionType] = useState('');
    const [actionItemName, setActionItemName] = useState('');
    const navigate = useNavigate();
    const token = localStorage.getItem('userToken');

    const fetchPress = useCallback(async () => {
        if (!token) {
            navigate('/login');
            return;
        }

        try {
            const response = await fetch('http://localhost:5000/api/press/admin/all', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.status === 401 || response.status === 403) {
                navigate('/login');
                return;
            }

            const data = await response.json();
            setPress(data);
        } catch (error) {
            console.error('Error fetching press:', error);
        } finally {
            setLoading(false);
        }
    }, [token, navigate]);

    useEffect(() => {
        const loadPress = async () => {
            await fetchPress();
        };
        loadPress();
    }, [fetchPress]);

    const handleSubmit = async (formData) => {
        const isEditing = !!editingPress;
        const url = isEditing
            ? `http://localhost:5000/api/press/admin/${editingPress._id}`
            : 'http://localhost:5000/api/press/admin';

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
                await fetchPress();
                setShowFormModal(false);
                setEditingPress(null);
                setActionType(isEditing ? 'edit' : 'add');
                setActionItemName(formData.title);
                setShowActionModal(true);
            }
        } catch (error) {
            console.error('Error saving press:', error);
        }
    };

    const confirmDelete = (pressId, pressTitle) => {
        setDeleteId(pressId);
        setDeleteName(pressTitle);
        setShowConfirmModal(true);
    };

    const handleDelete = async () => {
        if (!deleteId) return;

        try {
            const response = await fetch(`http://localhost:5000/api/press/admin/${deleteId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                await fetchPress();
                setShowConfirmModal(false);
                setActionType('delete');
                setActionItemName(deleteName);
                setShowActionModal(true);
                setDeleteId(null);
                setDeleteName('');
            }
        } catch (error) {
            console.error('Error deleting press:', error);
        }
    };

    const handleEdit = (item) => {
        setEditingPress(item);
        setShowFormModal(true);
    };

    const filteredPress = press.filter(item =>
        item.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.outlet?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const stats = {
        total: press.length,
        published: press.filter(p => p.isPublished).length,
        featured: press.filter(p => p.isFeatured).length,
    };

    if (loading) {
        return (
            <div className="flex min-h-screen bg-gray-100">
                <AdminSidebar />
                <div className="flex-1 flex items-center justify-center pt-20">
                    <div className="text-gray-500">Loading press mentions...</div>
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
                            <h1 className="text-xl md:text-2xl font-semibold text-gray-900">Press Mentions</h1>
                            <p className="text-sm text-gray-500 mt-1">Manage media coverage and press mentions</p>
                        </div>
                        <button
                            onClick={() => {
                                setEditingPress(null);
                                setShowFormModal(true);
                            }}
                            className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-md hover:bg-gray-800"
                        >
                            + Add Press Mention
                        </button>
                    </div>

                    {/* Stats Cards - Responsive */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 mb-6">
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Total Mentions</p>
                            <p className="text-xl md:text-2xl font-semibold text-gray-900">{stats.total}</p>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Published</p>
                            <p className="text-xl md:text-2xl font-semibold text-green-600">{stats.published}</p>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Featured</p>
                            <p className="text-xl md:text-2xl font-semibold text-yellow-600">{stats.featured}</p>
                        </div>
                    </div>

                    {/* Search */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                        <div className="px-4 md:px-6 py-4 border-b border-gray-200">
                            <input
                                type="text"
                                placeholder="Search by title or publication..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full md:w-96 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500 text-sm"
                            />
                        </div>

                        {/* Desktop: Table View */}
                        <div className="hidden md:block overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Publication</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Featured</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {filteredPress.map((item) => (
                                        <PressTableRow
                                            key={item._id}
                                            press={item}
                                            onEdit={handleEdit}
                                            onDelete={confirmDelete}
                                        />
                                    ))}
                                </tbody>
                            </table>

                            {filteredPress.length === 0 && (
                                <div className="text-center py-12 text-gray-500">
                                    No press mentions found
                                </div>
                            )}
                        </div>

                        {/* Mobile: Card View */}
                        <div className="md:hidden p-4">
                            {filteredPress.length === 0 ? (
                                <div className="text-center py-12 text-gray-500">
                                    No press mentions found
                                </div>
                            ) : (
                                filteredPress.map((item) => (
                                    <PressCard
                                        key={item._id}
                                        press={item}
                                        onEdit={handleEdit}
                                        onDelete={confirmDelete}
                                    />
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </main>

            <PressFormModal
                key={editingPress?._id || 'new'}
                isOpen={showFormModal}
                onClose={() => {
                    setShowFormModal(false);
                    setEditingPress(null);
                }}
                onSubmit={handleSubmit}
                press={editingPress}
            />

            <ConfirmModal
                isOpen={showConfirmModal}
                onClose={() => {
                    setShowConfirmModal(false);
                    setDeleteId(null);
                    setDeleteName('');
                }}
                onConfirm={handleDelete}
                title="Delete Press Mention"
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

export default AdminPress;