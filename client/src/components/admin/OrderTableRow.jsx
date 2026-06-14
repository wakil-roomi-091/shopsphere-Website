const OrderTableRow = ({ order, onStatusUpdate }) => {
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
        <tr className="hover:bg-gray-50">
            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                #{order._id?.slice(-8)}
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                {order.user?.name || 'Guest'}
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                {order.user?.email || 'N/A'}
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                ${order.totalPrice ? order.totalPrice.toFixed(2) : '0.00'}
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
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
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {new Date(order.createdAt).toLocaleDateString()}
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {order.orderItems?.length || 0} items
            </td>
        </tr>
    );
};

export default OrderTableRow;