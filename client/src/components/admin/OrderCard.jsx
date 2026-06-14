import 'react';

const OrderCard = ({ order, onStatusUpdate }) => {
    const getStatusColor = (status) => {
        switch (status) {
            case 'pending':
                return 'bg-yellow-100 text-yellow-800';
            case 'processing':
                return 'bg-blue-100 text-blue-800';
            case 'shipped':
                return 'bg-purple-100 text-purple-800';
            case 'delivered':
                return 'bg-green-100 text-green-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const statusOptions = ['pending', 'processing', 'shipped', 'delivered'];

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-3">
            {/* Header with Order ID and Status */}
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="text-sm font-semibold text-gray-900">Order #{order._id?.slice(-8)}</h3>
                    <p className="text-xs text-gray-500 mt-0.5">{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <select
                    value={order.status || 'pending'}
                    onChange={(e) => onStatusUpdate(order._id, e.target.value)}
                    className={`px-2 py-1 text-xs font-medium rounded-full border-0 focus:ring-1 focus:ring-gray-500 ${getStatusColor(order.status)}`}
                >
                    {statusOptions.map((status) => (
                        <option key={status} value={status} className="text-gray-900">
                            {status.charAt(0).toUpperCase() + status.slice(1)}
                        </option>
                    ))}
                </select>
            </div>

            {/* Customer Info */}
            <div className="mt-3 pt-3 border-t border-gray-100">
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <p className="text-xs text-gray-500">Customer</p>
                        <p className="text-sm font-medium text-gray-700">{order.user?.name || 'Guest'}</p>
                    </div>
                    <div>
                        <p className="text-xs text-gray-500">Email</p>
                        <p className="text-sm text-gray-600 truncate">{order.user?.email || 'N/A'}</p>
                    </div>
                    <div>
                        <p className="text-xs text-gray-500">Total Amount</p>
                        <p className="text-sm font-semibold text-gray-900">${order.totalPrice ? order.totalPrice.toFixed(2) : '0.00'}</p>
                    </div>
                    <div>
                        <p className="text-xs text-gray-500">Items</p>
                        <p className="text-sm text-gray-600">{order.orderItems?.length || 0} items</p>
                    </div>
                </div>
            </div>

            {/* Shipping Address (if available) */}
            {order.shippingAddress && (
                <div className="mt-3 pt-3 border-t border-gray-100">
                    <p className="text-xs text-gray-500 mb-1">Shipping Address</p>
                    <p className="text-xs text-gray-600">
                        {order.shippingAddress.address}, {order.shippingAddress.city}, {order.shippingAddress.postalCode}
                    </p>
                </div>
            )}
        </div>
    );
};

export default OrderCard;