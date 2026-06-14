import { useState } from "react";

const StarRating = ({ rating, onRatingChange, readonly = false, size = "md" }) => {
    const [hoverRating, setHoverRating] = useState(0);

    const sizes = {
        sm: "w-4 h-4",
        md: "w-5 h-5",
        lg: "w-6 h-6",
    };

    const starSize = sizes[size] || sizes.md;

    const handleClick = (value) => {
        if (!readonly && onRatingChange) {
            onRatingChange(value);
        }
    };

    return (
        <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
                <button
                    key={star}
                    type="button"
                    onClick={() => handleClick(star)}
                    onMouseEnter={() => !readonly && setHoverRating(star)}
                    onMouseLeave={() => !readonly && setHoverRating(0)}
                    className={`${!readonly && "cursor-pointer"} focus:outline-none`}
                    disabled={readonly}
                >
                    <svg
                        className={`${starSize} ${(hoverRating || rating) >= star
                                ? "text-yellow-400 fill-current"
                                : "text-gray-300 fill-current"
                            } transition-colors duration-150`}
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="none"
                    >
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.49 6.91l6.564-.955L10 0l2.946 5.955 6.564.955-4.755 4.635 1.123 6.545z" />
                    </svg>
                </button>
            ))}
        </div>
    );
};

export default StarRating;