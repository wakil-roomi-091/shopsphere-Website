import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from '../components/admin/AdminSidebar';
import UserTableRow from '../components/admin/UserTableRow';
import UserCard from '../components/admin/UserCard';
import ConfirmModal from '../components/common/ConfirmModal';
import ActionModal from '../components/common/ActionModal';

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [roleFilter, setRoleFilter] = useState('');
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [showActionModal, setShowActionModal] = useState(false);
    const [deleteId, setDeleteId] = useState(null);
    const [deleteName, setDeleteName] = useState('');
    const [actionType, setActionType] = useState('');
    const [actionItemName, setActionItemName] = useState('');
    const navigate = useNavigate();

    const fetchUsers = useCallback(async () => {
        const token = localStorage.getItem('userToken');

        if (!token) {
            navigate('/login');
            return;
        }

        try {
            const response = await fetch('http://localhost:5000/api/admin/users', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.status === 401 || response.status === 403) {
                navigate('/login');
                return;
            }

            if (!response.ok) {
                throw new Error('Failed to fetch users');
            }

            const data = await response.json();
            setUsers(data);
        } catch (error) {
            console.error('Error fetching users:', error);
        } finally {
            setLoading(false);
        }
    }, [navigate]);

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchUsers();
        }, 0);
        return () => clearTimeout(timer);
    }, [fetchUsers]);

    const handleRoleUpdate = async (userId, newRole) => {
        const token = localStorage.getItem('userToken');

        try {
            const response = await fetch(`http://localhost:5000/api/admin/users/${userId}/role`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ role: newRole })
            });

            if (response.ok) {
                await fetchUsers();
                setActionType('edit');
                setActionItemName(`Role updated to ${newRole}`);
                setShowActionModal(true);
            } else {
                const error = await response.json();
                console.error('Error:', error);
                alert(error.message || 'Failed to update user role');
            }
        } catch (error) {
            console.error('Error updating user role:', error);
            alert('Network error. Please try again.');
        }
    };

    const confirmDelete = (userId, userName) => {
        setDeleteId(userId);
        setDeleteName(userName);
        setShowConfirmModal(true);
    };

    const handleDelete = async () => {
        if (!deleteId) return;

        const token = localStorage.getItem('userToken');

        try {
            const response = await fetch(`http://localhost:5000/api/admin/users/${deleteId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                await fetchUsers();
                setShowConfirmModal(false);

                setActionType('delete');
                setActionItemName(deleteName);
                setShowActionModal(true);

                setDeleteId(null);
                setDeleteName('');
            }
        } catch (error) {
            console.error('Error deleting user:', error);
        }
    };

    const filteredUsers = users.filter(user => {
        const matchesSearch = user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesRole = roleFilter ? user.role === roleFilter : true;
        return matchesSearch && matchesRole;
    });

    const stats = {
        total: users.length,
        users: users.filter(u => u.role === 'user').length,
        admins: users.filter(u => u.role === 'admin').length
    };

    if (loading) {
        return (
            <div className="flex min-h-screen bg-gray-100">
                <AdminSidebar />
                <div className="flex-1 flex items-center justify-center pt-20">
                    <div className="text-gray-500">Loading users...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen bg-gray-100">
            <AdminSidebar />
            <main className="flex-1 overflow-y-auto pt-20">
                <div className="p-4 md:p-8">
                    <div className="mb-6 md:mb-8">
                        <h1 className="text-xl md:text-2xl font-semibold text-gray-900">Users</h1>
                        <p className="text-sm text-gray-500 mt-1">Manage customer accounts</p>
                    </div>

                    {/* Stats Cards - Responsive */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 mb-6">
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Total Users</p>
                            <p className="text-xl md:text-2xl font-semibold text-gray-900">{stats.total}</p>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Regular Users</p>
                            <p className="text-xl md:text-2xl font-semibold text-blue-600">{stats.users}</p>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Administrators</p>
                            <p className="text-xl md:text-2xl font-semibold text-purple-600">{stats.admins}</p>
                        </div>
                    </div>

                    {/* Search and Filter */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                        <div className="px-4 md:px-6 py-4 border-b border-gray-200 flex flex-col sm:flex-row gap-4">
                            <input
                                type="text"
                                placeholder="Search by name or email..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500 text-sm"
                            />
                            <select
                                value={roleFilter}
                                onChange={(e) => setRoleFilter(e.target.value)}
                                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500 text-sm"
                            >
                                <option value="">All Roles</option>
                                <option value="user">User</option>
                                <option value="admin">Admin</option>
                            </select>
                        </div>

                        {/* Desktop: Table View */}
                        <div className="hidden md:block overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Joined</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {filteredUsers.map((user) => (
                                        <UserTableRow
                                            key={user._id}
                                            user={user}
                                            onRoleUpdate={handleRoleUpdate}
                                            onDelete={confirmDelete}
                                        />
                                    ))}
                                </tbody>
                            </table>

                            {filteredUsers.length === 0 && (
                                <div className="text-center py-12 text-gray-500">
                                    No users found
                                </div>
                            )}
                        </div>

                        {/* Mobile: Card View */}
                        <div className="md:hidden p-4">
                            {filteredUsers.length === 0 ? (
                                <div className="text-center py-12 text-gray-500">
                                    No users found
                                </div>
                            ) : (
                                filteredUsers.map((user) => (
                                    <UserCard
                                        key={user._id}
                                        user={user}
                                        onRoleUpdate={handleRoleUpdate}
                                        onDelete={confirmDelete}
                                    />
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </main>

            {/* Delete Confirmation Modal */}
            <ConfirmModal
                isOpen={showConfirmModal}
                onClose={() => {
                    setShowConfirmModal(false);
                    setDeleteId(null);
                    setDeleteName('');
                }}
                onConfirm={handleDelete}
                title="Delete User"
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

export default AdminUsers;