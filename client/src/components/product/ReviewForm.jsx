import { useState } from "react";
import StarRating from "./StarRating";

const ReviewForm = ({ productId, onReviewSubmitted }) => {
    const [rating, setRating] = useState(0);
    const [title, setTitle] = useState("");  // ← MUST HAVE THIS
    const [comment, setComment] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (rating === 0) {
            setError("Please select a rating");
            return;
        }

        if (!title.trim()) {  // ← MUST HAVE THIS VALIDATION
            setError("Please enter a title for your review");
            return;
        }

        if (!comment.trim()) {
            setError("Please write a review");
            return;
        }

        setSubmitting(true);
        setError("");

        const token = localStorage.getItem("userToken");

        try {
            const response = await fetch(`http://localhost:5000/api/reviews/product/${productId}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    rating,
                    title: title.trim(),  // ← MUST SEND TITLE
                    comment: comment.trim()
                }),
            });

            const data = await response.json();

            if (response.ok) {
                setRating(0);
                setTitle("");
                setComment("");
                setError("");
                if (onReviewSubmitted) onReviewSubmitted();
            } else {
                setError(data.message || "Failed to submit review");
            }
        } catch (err) {
            console.error("Submit error:", err);
            setError("Something went wrong. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="mt-8 p-6 bg-warm-white border border-border rounded-lg">
            <h3 className="font-playfair text-xl font-bold text-charcoal mb-4">
                Write a Review
            </h3>

            {error && (
                <div className="mb-4 p-3 bg-red-100 text-red-600 text-sm rounded">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label className="block text-text text-sm font-semibold mb-2">
                        Rating
                    </label>
                    <StarRating rating={rating} onRatingChange={setRating} />
                </div>

                <div className="mb-4">
                    <label className="block text-text text-sm font-semibold mb-2">
                        Review Title
                    </label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-4 py-3 bg-cream border border-border focus:outline-none focus:border-gold text-text rounded-md"
                        placeholder="Summarize your experience..."
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-text text-sm font-semibold mb-2">
                        Your Review
                    </label>
                    <textarea
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        rows="4"
                        className="w-full px-4 py-3 bg-cream border border-border focus:outline-none focus:border-gold text-text rounded-md"
                        placeholder="Share your experience with this product..."
                    />
                </div>

                <button
                    type="submit"
                    disabled={submitting}
                    className="px-6 py-2 bg-charcoal text-warm-white text-sm font-semibold rounded-md hover:bg-gold transition-all duration-200 disabled:opacity-50"
                >
                    {submitting ? "Submitting..." : "Submit Review"}
                </button>
            </form>
        </div>
    );
};

export default ReviewForm;