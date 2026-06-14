import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from '../components/admin/AdminSidebar';
import ReviewTableRow from '../components/admin/ReviewTableRow';
import ReviewCard from '../components/admin/ReviewCard';
import ConfirmModal from '../components/common/ConfirmModal';
import ActionModal from '../components/common/ActionModal';

const AdminReviews = () => {
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [selectedReview, setSelectedReview] = useState(null);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [showActionModal, setShowActionModal] = useState(false);
    const [deleteId, setDeleteId] = useState(null);
    const [deleteName, setDeleteName] = useState('');
    const [actionType, setActionType] = useState('');
    const [actionItemName, setActionItemName] = useState('');
    const navigate = useNavigate();
    const token = localStorage.getItem('userToken');

    const fetchReviews = useCallback(async () => {
        if (!token) {
            navigate('/login');
            return;
        }

        try {
            const response = await fetch('http://localhost:5000/api/reviews/admin/all', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.status === 401 || response.status === 403) {
                navigate('/login');
                return;
            }

            if (!response.ok) {
                throw new Error('Failed to fetch reviews');
            }

            const data = await response.json();
            setReviews(data);
        } catch (error) {
            console.error('Error fetching reviews:', error);
        } finally {
            setLoading(false);
        }
    }, [token, navigate]);

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchReviews();
        }, 0);
        return () => clearTimeout(timer);
    }, [fetchReviews]);

    const updateReviewStatus = async (reviewId, newStatus) => {
        try {
            const response = await fetch(`http://localhost:5000/api/reviews/admin/${reviewId}/status`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ status: newStatus })
            });

            if (response.ok) {
                await fetchReviews();
                setActionType('edit');
                setActionItemName(`Review status changed to ${newStatus}`);
                setShowActionModal(true);
            } else {
                alert('Failed to update review status');
            }
        } catch (error) {
            console.error('Error updating review status:', error);
            alert('Network error. Please try again.');
        }
    };

    const confirmDelete = (reviewId, reviewTitle) => {
        setDeleteId(reviewId);
        setDeleteName(reviewTitle);
        setShowConfirmModal(true);
    };

    const handleDelete = async () => {
        if (!deleteId) return;

        const token = localStorage.getItem('userToken');

        try {
            const response = await fetch(`http://localhost:5000/api/reviews/${deleteId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                await fetchReviews();
                setShowConfirmModal(false);

                setActionType('delete');
                setActionItemName(deleteName);
                setShowActionModal(true);

                setDeleteId(null);
                setDeleteName('');
            } else {
                const errorData = await response.json();
                console.error('Delete failed:', errorData);
                alert(errorData.message || 'Failed to delete review');
            }
        } catch (error) {
            console.error('Error deleting review:', error);
            alert('Network error. Please try again.');
        }
    };

    const handleView = (review) => {
        setSelectedReview(review);
    };

    const filteredReviews = reviews.filter(review => {
        const matchesSearch = review.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            review.comment?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            review.userName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            review.productId?.name?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter ? review.status === statusFilter : true;
        return matchesSearch && matchesStatus;
    });

    const stats = {
        total: reviews.length,
        approved: reviews.filter(r => r.status === 'approved').length,
        pending: reviews.filter(r => r.status === 'pending').length,
        rejected: reviews.filter(r => r.status === 'rejected').length,
        averageRating: reviews.length > 0
            ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
            : 0,
        fiveStar: reviews.filter(r => r.rating === 5).length,
        fourStar: reviews.filter(r => r.rating === 4).length,
        threeStar: reviews.filter(r => r.rating === 3).length,
        twoStar: reviews.filter(r => r.rating === 2).length,
        oneStar: reviews.filter(r => r.rating === 1).length
    };

    const getStatusBadge = (status) => {
        const styles = {
            approved: 'bg-green-100 text-green-800',
            pending: 'bg-yellow-100 text-yellow-800',
            rejected: 'bg-red-100 text-red-800'
        };
        return styles[status] || 'bg-gray-100 text-gray-800';
    };

    const renderStars = (rating) => {
        return '★'.repeat(rating) + '☆'.repeat(5 - rating);
    };

    if (loading) {
        return (
            <div className="flex min-h-screen bg-gray-100">
                <AdminSidebar />
                <div className="flex-1 flex items-center justify-center pt-20">
                    <div className="text-gray-500">Loading reviews...</div>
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
                        <h1 className="text-xl md:text-2xl font-semibold text-gray-900">Product Reviews</h1>
                        <p className="text-sm text-gray-500 mt-1">Manage and moderate customer reviews</p>
                    </div>

                    {/* Stats Cards - Responsive */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3 md:gap-4 mb-6">
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Total</p>
                            <p className="text-xl md:text-2xl font-semibold text-gray-900">{stats.total}</p>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Approved</p>
                            <p className="text-xl md:text-2xl font-semibold text-green-600">{stats.approved}</p>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Pending</p>
                            <p className="text-xl md:text-2xl font-semibold text-yellow-600">{stats.pending}</p>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Rejected</p>
                            <p className="text-xl md:text-2xl font-semibold text-red-600">{stats.rejected}</p>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Avg Rating</p>
                            <p className="text-xl md:text-2xl font-semibold text-yellow-600">{stats.averageRating}</p>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">5★ Reviews</p>
                            <p className="text-xl md:text-2xl font-semibold text-green-600">{stats.fiveStar}</p>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">4★ & Below</p>
                            <p className="text-xl md:text-2xl font-semibold text-gray-600">{stats.fourStar + stats.threeStar + stats.twoStar + stats.oneStar}</p>
                        </div>
                    </div>

                    {/* Search and Filter */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                        <div className="px-4 md:px-6 py-4 border-b border-gray-200 flex flex-col sm:flex-row gap-4">
                            <input
                                type="text"
                                placeholder="Search by product, customer, or review content..."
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
                                <option value="approved">Approved</option>
                                <option value="pending">Pending</option>
                                <option value="rejected">Rejected</option>
                            </select>
                        </div>

                        {/* Desktop: Table View */}
                        <div className="hidden md:block overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Review</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rating</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {filteredReviews.map((review) => (
                                        <ReviewTableRow
                                            key={review._id}
                                            review={review}
                                            onStatusChange={updateReviewStatus}
                                            onDelete={confirmDelete}
                                            onView={handleView}
                                        />
                                    ))}
                                </tbody>
                            </table>

                            {filteredReviews.length === 0 && (
                                <div className="text-center py-12 text-gray-500">
                                    No reviews found
                                </div>
                            )}
                        </div>

                        {/* Mobile: Card View */}
                        <div className="md:hidden p-4">
                            {filteredReviews.length === 0 ? (
                                <div className="text-center py-12 text-gray-500">
                                    No reviews found
                                </div>
                            ) : (
                                filteredReviews.map((review) => (
                                    <ReviewCard
                                        key={review._id}
                                        review={review}
                                        onStatusChange={updateReviewStatus}
                                        onDelete={confirmDelete}
                                        onView={handleView}
                                    />
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </main>

            {/* Review Detail Modal */}
            {selectedReview && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg w-full max-w-2xl max-h-[80vh] overflow-y-auto">
                        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center sticky top-0 bg-white">
                            <h3 className="text-lg font-medium text-gray-900">Review Details</h3>
                            <button onClick={() => setSelectedReview(null)} className="text-gray-400 hover:text-gray-600">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <div className="p-6 space-y-4">
                            <div>
                                <label className="text-xs font-medium text-gray-500 uppercase">Product</label>
                                <p className="text-gray-900 mt-1">{selectedReview.productId?.name || 'Deleted Product'}</p>
                            </div>
                            <div>
                                <label className="text-xs font-medium text-gray-500 uppercase">Customer</label>
                                <p className="text-gray-900 mt-1">{selectedReview.userName}</p>
                                <p className="text-sm text-gray-500">{selectedReview.userId?.email}</p>
                            </div>
                            <div>
                                <label className="text-xs font-medium text-gray-500 uppercase">Rating</label>
                                <div className="flex items-center gap-2 mt-1">
                                    <span className="text-lg font-semibold text-gray-900">{selectedReview.rating}</span>
                                    <span className="text-lg text-yellow-500">{renderStars(selectedReview.rating)}</span>
                                </div>
                            </div>
                            <div>
                                <label className="text-xs font-medium text-gray-500 uppercase">Title</label>
                                <p className="text-gray-900 mt-1">{selectedReview.title}</p>
                            </div>
                            <div>
                                <label className="text-xs font-medium text-gray-500 uppercase">Comment</label>
                                <p className="text-gray-700 mt-1 text-sm whitespace-pre-wrap">{selectedReview.comment}</p>
                            </div>
                            <div>
                                <label className="text-xs font-medium text-gray-500 uppercase">Status</label>
                                <p className={`inline-flex px-2 py-1 text-xs rounded-md mt-1 ${getStatusBadge(selectedReview.status)}`}>
                                    {selectedReview.status}
                                </p>
                            </div>
                            <div>
                                <label className="text-xs font-medium text-gray-500 uppercase">Submitted Date</label>
                                <p className="text-gray-900 mt-1">{new Date(selectedReview.createdAt).toLocaleString()}</p>
                            </div>
                            {selectedReview.helpful > 0 && (
                                <div>
                                    <label className="text-xs font-medium text-gray-500 uppercase">Helpful Votes</label>
                                    <p className="text-gray-900 mt-1">{selectedReview.helpful} people found this helpful</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            <ConfirmModal
                isOpen={showConfirmModal}
                onClose={() => {
                    setShowConfirmModal(false);
                    setDeleteId(null);
                    setDeleteName('');
                }}
                onConfirm={handleDelete}
                title="Delete Review"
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

export default AdminReviews;