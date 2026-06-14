function OrderHistory({ orders }) {
    const getStatusColor = (status) => {
        switch (status) {
            case 'delivered': return 'text-green-600 bg-green-50'
            case 'processing': return 'text-blue-600 bg-blue-50'
            case 'shipped': return 'text-purple-600 bg-purple-50'
            case 'cancelled': return 'text-red-600 bg-red-50'
            default: return 'text-yellow-600 bg-yellow-50'
        }
    }

    if (orders.length === 0) {
        return (
            <div className="bg-warm-white border border-border rounded-xl p-6 text-center">
                <p className="text-text-light">No orders yet.</p>
                <a href="/shop" className="inline-block mt-3 text-gold hover:underline">
                    Start Shopping →
                </a>
            </div>
        )
    }

    return (
        <div className="bg-warm-white border border-border rounded-xl overflow-hidden">
            <div className="p-6 border-b border-border">
                <h2 className="text-xl font-playfair font-bold text-charcoal">Order History</h2>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-cream">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-text-muted uppercase tracking-wider">
                                Order ID
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-text-muted uppercase tracking-wider">
                                Date
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-text-muted uppercase tracking-wider">
                                Total
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-text-muted uppercase tracking-wider">
                                Status
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {orders.map((order) => (
                            <tr key={order._id} className="hover:bg-cream/50 transition-colors">
                                <td className="px-6 py-4 text-sm text-text">
                                    #{order._id.slice(-8)}
                                </td>
                                <td className="px-6 py-4 text-sm text-text-light">
                                    {new Date(order.createdAt).toLocaleDateString()}
                                </td>
                                <td className="px-6 py-4 text-sm font-semibold text-charcoal">
                                    ${order.totalPrice ? order.totalPrice.toFixed(2) : '0.00'}
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 text-xs font-semibold rounded-full capitalize ${getStatusColor(order.status)}`}>
                                        {order.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default OrderHistory