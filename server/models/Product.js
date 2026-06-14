const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please add a product name"],
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    description: {
      type: String,
      required: [true, "Please add a description"],
    },
    price: {
      type: Number,
      required: [true, "Please add a price"],
      min: 0,
    },
    category: {
      type: String,
      required: [true, "Please add a category"],
      enum: ["Women", "Men", "Accessories", "Outerwear", "Footwear", "Bags"],
    },
    images: [
      {
        type: String,
        required: true,
      },
    ],
    // Keep existing rating field for backward compatibility
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    numReviews: {
      type: Number,
      default: 0,
    },
    // NEW: Average rating for better accuracy
    averageRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    // NEW: Array to store review IDs
    reviews: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Review",
      },
    ],
    countInStock: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    badge: {
      type: String,
      enum: ["New", "Sale", "Best Seller", null],
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Product", productSchema);
