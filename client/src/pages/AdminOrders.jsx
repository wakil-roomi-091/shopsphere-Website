import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from '../components/admin/AdminSidebar';
import OrderTableRow from '../components/admin/OrderTableRow';
import OrderCard from '../components/admin/OrderCard';

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const navigate = useNavigate();

    const fetchOrders = useCallback(async () => {
        const token = localStorage.getItem('userToken');

        if (!token) {
            navigate('/login');
            return;
        }

        try {
            const response = await fetch('http://localhost:5000/api/admin/orders', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.status === 401 || response.status === 403) {
                navigate('/login');
                return;
            }

            if (!response.ok) {
                throw new Error('Failed to fetch orders');
            }

            const data = await response.json();
            setOrders(data);
        } catch (error) {
            console.error('Error fetching orders:', error);
        } finally {
            setLoading(false);
        }
    }, [navigate]);

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchOrders();
        }, 0);
        return () => clearTimeout(timer);
    }, [fetchOrders]);

    const handleStatusUpdate = async (orderId, newStatus) => {
        const token = localStorage.getItem('userToken');

        try {
            const response = await fetch(`http://localhost:5000/api/admin/orders/${orderId}/status`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ status: newStatus })
            });

            if (response.ok) {
                fetchOrders();
            }
        } catch (error) {
            console.error('Error updating order status:', error);
        }
    };

    const filteredOrders = orders.filter(order => {
        const matchesSearch = order.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            order.user?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            order._id?.includes(searchTerm);
        const matchesStatus = statusFilter ? order.status === statusFilter : true;
        return matchesSearch && matchesStatus;
    });

    const stats = {
        total: orders.length,
        pending: orders.filter(o => o.status === 'pending').length,
        processing: orders.filter(o => o.status === 'processing').length,
        shipped: orders.filter(o => o.status === 'shipped').length,
        delivered: orders.filter(o => o.status === 'delivered').length
    };

    if (loading) {
        return (
            <div className="flex min-h-screen bg-gray-100">
                <AdminSidebar />
                <div className="flex-1 flex items-center justify-center pt-20">
                    <div className="text-gray-500">Loading orders...</div>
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
                        <h1 className="text-xl md:text-2xl font-semibold text-gray-900">Orders</h1>
                        <p className="text-sm text-gray-500 mt-1">Manage customer orders</p>
                    </div>

                    {/* Stats Cards - Responsive */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 md:gap-4 mb-6">
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Total</p>
                            <p className="text-xl md:text-2xl font-semibold text-gray-900">{stats.total}</p>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Pending</p>
                            <p className="text-xl md:text-2xl font-semibold text-yellow-600">{stats.pending}</p>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Processing</p>
                            <p className="text-xl md:text-2xl font-semibold text-blue-600">{stats.processing}</p>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Shipped</p>
                            <p className="text-xl md:text-2xl font-semibold text-purple-600">{stats.shipped}</p>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Delivered</p>
                            <p className="text-xl md:text-2xl font-semibold text-green-600">{stats.delivered}</p>
                        </div>
                    </div>

                    {/* Search and Filter */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                        <div className="px-4 md:px-6 py-4 border-b border-gray-200 flex flex-col sm:flex-row gap-4">
                            <input
                                type="text"
                                placeholder="Search by customer name, email or order ID..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500 text-sm"
                            />
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500 text-sm"
                            >
                                <option value="">All Status</option>
                                <option value="pending">Pending</option>
                                <option value="processing">Processing</option>
                                <option value="shipped">Shipped</option>
                                <option value="delivered">Delivered</option>
                            </select>
                        </div>

                        {/* Desktop: Table View */}
                        <div className="hidden md:block overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Items</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {filteredOrders.map((order) => (
                                        <OrderTableRow
                                            key={order._id}
                                            order={order}
                                            onStatusUpdate={handleStatusUpdate}
                                        />
                                    ))}
                                </tbody>
                            </table>

                            {filteredOrders.length === 0 && (
                                <div className="text-center py-12 text-gray-500">
                                    No orders found
                                </div>
                            )}
                        </div>

                        {/* Mobile: Card View */}
                        <div className="md:hidden p-4">
                            {filteredOrders.length === 0 ? (
                                <div className="text-center py-12 text-gray-500">
                                    No orders found
                                </div>
                            ) : (
                                filteredOrders.map((order) => (
                                    <OrderCard
                                        key={order._id}
                                        order={order}
                                        onStatusUpdate={handleStatusUpdate}
                                    />
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AdminOrders;