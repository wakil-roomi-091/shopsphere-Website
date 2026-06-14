import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from '../components/admin/AdminSidebar';
import ProductFormModal from '../components/admin/ProductFormModal';
import ProductTableRow from '../components/admin/ProductTableRow';
import ProductCard from '../components/admin/ProductCard';
import ConfirmModal from '../components/common/ConfirmModal';
import ActionModal from '../components/common/ActionModal';

const AdminProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('');
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [showActionModal, setShowActionModal] = useState(false);
    const [deleteId, setDeleteId] = useState(null);
    const [deleteName, setDeleteName] = useState('');
    const [actionType, setActionType] = useState('');
    const [actionItemName, setActionItemName] = useState('');
    const navigate = useNavigate();

    const categories = ['Women', 'Men', 'Accessories', 'Outerwear', 'Footwear', 'Bags'];

    const fetchProducts = useCallback(async () => {
        const token = localStorage.getItem('userToken');

        if (!token) {
            navigate('/login');
            return;
        }

        try {
            const response = await fetch('http://localhost:5000/api/admin/products', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.status === 401 || response.status === 403) {
                navigate('/login');
                return;
            }

            if (!response.ok) {
                throw new Error('Failed to fetch products');
            }

            const data = await response.json();
            setProducts(data);
        } catch (error) {
            console.error('Error fetching products:', error);
        } finally {
            setLoading(false);
        }
    }, [navigate]);

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchProducts();
        }, 0);
        return () => clearTimeout(timer);
    }, [fetchProducts]);

    const handleSubmit = async (formData) => {
        const token = localStorage.getItem('userToken');
        const isEditing = !!editingProduct;

        const itemName = formData.name || (editingProduct?.name || 'Product');

        const url = isEditing
            ? `http://localhost:5000/api/admin/products/${editingProduct._id}`
            : 'http://localhost:5000/api/admin/products';

        const method = isEditing ? 'PUT' : 'POST';

        try {
            const response = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    ...formData,
                    price: parseFloat(formData.price),
                    countInStock: parseInt(formData.countInStock)
                })
            });

            if (response.ok) {
                await fetchProducts();
                setShowModal(false);
                setEditingProduct(null);

                setActionType(isEditing ? 'edit' : 'add');
                setActionItemName(itemName);
                setShowActionModal(true);
            }
        } catch (error) {
            console.error('Error saving product:', error);
        }
    };

    const confirmDelete = (productId, productName) => {
        setDeleteId(productId);
        setDeleteName(productName);
        setShowConfirmModal(true);
    };

    const handleDelete = async () => {
        if (!deleteId) return;

        const token = localStorage.getItem('userToken');

        try {
            const response = await fetch(`http://localhost:5000/api/admin/products/${deleteId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                await fetchProducts();
                setShowConfirmModal(false);

                setActionType('delete');
                setActionItemName(deleteName);
                setShowActionModal(true);

                setDeleteId(null);
                setDeleteName('');
            }
        } catch (error) {
            console.error('Error deleting product:', error);
        }
    };

    const handleEdit = (product) => {
        setEditingProduct(product);
        setShowModal(true);
    };

    const filteredProducts = products.filter(product => {
        const matchesSearch = product.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.category?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = categoryFilter ? product.category === categoryFilter : true;
        return matchesSearch && matchesCategory;
    });

    const stats = {
        total: products.length,
        women: products.filter(p => p.category === 'Women').length,
        men: products.filter(p => p.category === 'Men').length,
        accessories: products.filter(p => p.category === 'Accessories').length,
        outerwear: products.filter(p => p.category === 'Outerwear').length,
        footwear: products.filter(p => p.category === 'Footwear').length,
        bags: products.filter(p => p.category === 'Bags').length,
        lowStock: products.filter(p => p.countInStock > 0 && p.countInStock <= 10).length,
        outOfStock: products.filter(p => p.countInStock === 0).length,
        featured: products.filter(p => p.isFeatured).length
    };

    if (loading) {
        return (
            <div className="flex min-h-screen bg-gray-100">
                <AdminSidebar />
                <div className="flex-1 flex items-center justify-center pt-20">
                    <div className="text-gray-500">Loading products...</div>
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
                            <h1 className="text-xl md:text-2xl font-semibold text-gray-900">Products</h1>
                            <p className="text-sm text-gray-500 mt-1">Manage your product inventory</p>
                        </div>
                        <button
                            onClick={() => {
                                setEditingProduct(null);
                                setShowModal(true);
                            }}
                            className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-md hover:bg-gray-800"
                        >
                            Add New Product
                        </button>
                    </div>

                    {/* Stats Cards - Row 1 */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4 mb-4">
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Total Products</p>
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
                            <p className="text-xs text-gray-500 uppercase">Accessories</p>
                            <p className="text-xl md:text-2xl font-semibold text-purple-600">{stats.accessories}</p>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Outerwear</p>
                            <p className="text-xl md:text-2xl font-semibold text-green-600">{stats.outerwear}</p>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Footwear</p>
                            <p className="text-xl md:text-2xl font-semibold text-orange-600">{stats.footwear}</p>
                        </div>
                    </div>

                    {/* Stats Cards - Row 2 */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4 mb-6">
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Bags</p>
                            <p className="text-xl md:text-2xl font-semibold text-indigo-600">{stats.bags}</p>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Low Stock (≤10)</p>
                            <p className="text-xl md:text-2xl font-semibold text-yellow-600">{stats.lowStock}</p>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Out of Stock</p>
                            <p className="text-xl md:text-2xl font-semibold text-red-600">{stats.outOfStock}</p>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Featured</p>
                            <p className="text-xl md:text-2xl font-semibold text-yellow-600">{stats.featured}</p>
                        </div>
                    </div>

                    {/* Search and Filter */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                        <div className="px-4 md:px-6 py-4 border-b border-gray-200 flex flex-col sm:flex-row gap-4">
                            <input
                                type="text"
                                placeholder="Search products by name or category..."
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
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Badge</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Featured</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {filteredProducts.map((product) => (
                                        <ProductTableRow
                                            key={product._id}
                                            product={product}
                                            onEdit={handleEdit}
                                            onDelete={confirmDelete}
                                        />
                                    ))}
                                </tbody>
                            </table>

                            {filteredProducts.length === 0 && (
                                <div className="text-center py-12 text-gray-500">
                                    No products found
                                </div>
                            )}
                        </div>

                        {/* Mobile: Card View */}
                        <div className="md:hidden p-4">
                            {filteredProducts.length === 0 ? (
                                <div className="text-center py-12 text-gray-500">
                                    No products found
                                </div>
                            ) : (
                                filteredProducts.map((product) => (
                                    <ProductCard
                                        key={product._id}
                                        product={product}
                                        onEdit={handleEdit}
                                        onDelete={confirmDelete}
                                    />
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </main>

            {/* Product Form Modal */}
            <ProductFormModal
                key={editingProduct?._id || 'new'}
                isOpen={showModal}
                onClose={() => {
                    setShowModal(false);
                    setEditingProduct(null);
                }}
                onSubmit={handleSubmit}
                product={editingProduct}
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
                title="Delete Product"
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

export default AdminProducts;