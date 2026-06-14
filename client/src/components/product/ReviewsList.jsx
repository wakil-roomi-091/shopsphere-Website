import { useState } from 'react';
import StarRating from './StarRating';

const ReviewsList = ({ reviews, onHelpful }) => {
    const [visibleReviews, setVisibleReviews] = useState(5);

    // Ensure reviews is an array
    const reviewsArray = Array.isArray(reviews) ? reviews : [];

    if (reviewsArray.length === 0) {
        return (
            <div className="text-center py-8">
                <p className="text-text-light">No reviews yet. Be the first to review this product!</p>
            </div>
        );
    }

    const displayedReviews = reviewsArray.slice(0, visibleReviews);
    const hasMore = visibleReviews < reviewsArray.length;

    // Calculate statistics
    const averageRating = reviewsArray.reduce((sum, review) => sum + review.rating, 0) / reviewsArray.length;
    const totalReviews = reviewsArray.length;

    // Count ratings distribution
    const ratingCounts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviewsArray.forEach(review => {
        if (ratingCounts[review.rating] !== undefined) {
            ratingCounts[review.rating]++;
        }
    });

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <div className="mt-8">
            <h3 className="font-playfair text-xl font-bold text-charcoal mb-4">
                Customer Reviews ({totalReviews})
            </h3>

            {/* Rating Summary */}
            <div className="bg-cream p-6 rounded-lg mb-6">
                <div className="flex items-center gap-4">
                    <div className="text-center">
                        <div className="text-4xl font-bold text-charcoal">{averageRating.toFixed(1)}</div>
                        <div className="flex items-center gap-1 mt-1">
                            <StarRating rating={Math.round(averageRating)} />
                        </div>
                        <div className="text-sm text-text-light mt-1">Based on {totalReviews} reviews</div>
                    </div>

                    <div className="flex-1 space-y-1">
                        {[5, 4, 3, 2, 1].map(star => {
                            const count = ratingCounts[star];
                            const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
                            return (
                                <div key={star} className="flex items-center gap-2 text-sm">
                                    <span className="w-8 text-text-light">{star}★</span>
                                    <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-gold rounded-full"
                                            style={{ width: `${percentage}%` }}
                                        />
                                    </div>
                                    <span className="w-12 text-text-light text-xs">{count}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Reviews List */}
            <div className="space-y-6">
                {displayedReviews.map((review, index) => (
                    <div key={review._id || index} className="border-b border-border pb-6 last:border-0">
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <StarRating rating={review.rating} />
                                </div>
                                <h4 className="font-semibold text-charcoal">{review.title}</h4>
                            </div>
                            <span className="text-sm text-text-light">
                                {formatDate(review.createdAt)}
                            </span>
                        </div>
                        <p className="text-text-light text-sm mb-3">{review.comment}</p>
                        <div className="flex items-center justify-between">
                            <div className="text-sm text-text-light">
                                By <span className="font-medium text-charcoal">{review.userName}</span>
                            </div>
                            {onHelpful && (
                                <button
                                    onClick={() => onHelpful(review._id)}
                                    className="text-xs text-text-light hover:text-gold transition-colors flex items-center gap-1"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                                    </svg>
                                    Helpful ({review.helpful || 0})
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Load More Button */}
            {hasMore && (
                <div className="text-center mt-6">
                    <button
                        onClick={() => setVisibleReviews(prev => prev + 5)}
                        className="px-6 py-2 border border-gold text-gold hover:bg-gold hover:text-white transition-colors"
                    >
                        Load More Reviews
                    </button>
                </div>
            )}
        </div>
    );
};

export default ReviewsList;