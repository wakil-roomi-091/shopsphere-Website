import { useState } from 'react';

const RestockModal = ({ isOpen, onClose, onConfirm, productName, currentStock }) => {
    const [quantity, setQuantity] = useState(1);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (quantity > 0) {
            onConfirm(quantity);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg w-full max-w-md p-6">
                <div className="flex items-center justify-center mb-4">
                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>
                    </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 text-center mb-2">
                    Restock Product
                </h3>
                <p className="text-gray-600 text-center mb-4">
                    Add more units to <span className="font-semibold">{productName}</span>
                </p>
                <p className="text-sm text-gray-500 text-center mb-4">
                    Current stock: <span className="font-semibold text-red-600">{currentStock} units</span>
                </p>

                <form onSubmit={handleSubmit}>
                    <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Quantity to Add
                        </label>
                        <input
                            type="number"
                            min="1"
                            value={quantity}
                            onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 text-center text-lg"
                        />
                    </div>

                    <div className="flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
                        >
                            Add Stock
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default RestockModal;