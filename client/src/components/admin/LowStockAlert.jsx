import { useState } from 'react';
import RestockModal from './RestockModal';
import ActionModal from '../common/ActionModal';

const LowStockAlert = ({ products, onRestock }) => {
    const [showRestockModal, setShowRestockModal] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [showActionModal, setShowActionModal] = useState(false);
    const [actionMessage, setActionMessage] = useState('');

    const handleRestockClick = (product) => {
        setSelectedProduct(product);
        setShowRestockModal(true);
    };

    const handleRestockConfirm = async (quantity) => {
        if (!selectedProduct) return;

        try {
            const token = localStorage.getItem('userToken');

            const response = await fetch(`http://localhost:5000/api/admin/products/${selectedProduct._id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    ...selectedProduct,
                    countInStock: selectedProduct.countInStock + quantity
                })
            });

            if (response.ok) {
                setShowRestockModal(false);
                setActionMessage(`Added ${quantity} units to ${selectedProduct.name}. New stock: ${selectedProduct.countInStock + quantity} units`);
                setShowActionModal(true);

                // Refresh the products list
                if (onRestock) {
                    onRestock();
                }
            } else {
                alert('Failed to restock product');
            }
        } catch (error) {
            console.error('Error restocking product:', error);
            alert('Network error. Please try again.');
        }
    };

    return (
        <>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 bg-red-50">
                    <div className="flex items-center">
                        <svg className="w-5 h-5 text-red-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        <h3 className="text-lg font-medium text-red-900">Low Stock Alert</h3>
                    </div>
                </div>
                <div className="divide-y divide-gray-200">
                    {products.map((product) => (
                        <div key={product._id} className="px-6 py-4 flex justify-between items-center">
                            <div>
                                <p className="text-sm font-medium text-gray-900">{product.name}</p>
                                <p className="text-xs text-gray-500 mt-1">Product ID: {product._id.slice(-8)}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-sm font-semibold text-red-600">{product.countInStock} units left</p>
                                <button
                                    onClick={() => handleRestockClick(product)}
                                    className="text-xs text-blue-600 hover:text-blue-800 mt-1 font-medium"
                                >
                                    Restock
                                </button>
                            </div>
                        </div>
                    ))}
                    {products.length === 0 && (
                        <div className="px-6 py-8 text-center text-gray-500">
                            <svg className="w-12 h-12 mx-auto text-gray-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <p>All products have sufficient stock</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Restock Modal */}
            <RestockModal
                isOpen={showRestockModal}
                onClose={() => {
                    setShowRestockModal(false);
                    setSelectedProduct(null);
                }}
                onConfirm={handleRestockConfirm}
                productName={selectedProduct?.name}
                currentStock={selectedProduct?.countInStock}
            />

            {/* Success Action Modal */}
            <ActionModal
                isOpen={showActionModal}
                onClose={() => setShowActionModal(false)}
                type="edit"
                itemName={actionMessage}
                action="edit"
            />
        </>
    );
};

export default LowStockAlert;