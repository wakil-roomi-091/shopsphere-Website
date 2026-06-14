const Review = require("../models/Review");
const Product = require("../models/Product");

// @desc    Get all reviews for a product
// @route   GET /api/reviews/product/:productId
// @access  Public
const getProductReviews = async (req, res) => {
  try {
    const { productId } = req.params;

    const reviews = await Review.find({
      productId,
      status: "approved",
    }).sort({ createdAt: -1 });

    const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
    const averageRating =
      reviews.length > 0 ? (totalRating / reviews.length).toFixed(1) : 0;

    res.json({
      reviews,
      totalReviews: reviews.length,
      averageRating: parseFloat(averageRating),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a review
// @route   POST /api/reviews/product/:productId
// @access  Private
const createReview = async (req, res) => {
  try {
    const { productId } = req.params;
    const { rating, title, comment } = req.body;

    const userId = req.user._id;
    const userName = req.user.name;

    console.log("Creating review for product:", productId);

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const existingReview = await Review.findOne({ productId, userId });
    if (existingReview) {
      return res
        .status(400)
        .json({ message: "You have already reviewed this product" });
    }

    const review = new Review({
      productId,
      userId,
      userName,
      rating: Number(rating),
      title: title.trim(),
      comment: comment.trim(),
      status: "approved",
    });

    const savedReview = await review.save();

    const allReviews = await Review.find({ productId, status: "approved" });
    const totalRating = allReviews.reduce((sum, r) => sum + r.rating, 0);
    const averageRating =
      allReviews.length > 0 ? totalRating / allReviews.length : 0;

    product.averageRating = averageRating;
    product.numReviews = allReviews.length;
    await product.save();

    res.status(201).json({
      success: true,
      message: "Review submitted successfully",
      review: savedReview,
    });
  } catch (error) {
    console.error("Error creating review:", error);
    if (error.code === 11000) {
      return res
        .status(400)
        .json({ message: "You have already reviewed this product" });
    }
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a review
// @route   PUT /api/reviews/:id
// @access  Private (owner only)
const updateReview = async (req, res) => {
  try {
    const { rating, title, comment } = req.body;

    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    if (
      review.userId.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(401).json({ message: "Not authorized" });
    }

    const updatedReview = await Review.findByIdAndUpdate(
      req.params.id,
      {
        rating: rating || review.rating,
        title: title || review.title,
        comment: comment || review.comment,
      },
      { returnDocument: "after", runValidators: false },
    );

    const product = await Product.findById(review.productId);
    if (product) {
      const allReviews = await Review.find({
        productId: review.productId,
        status: "approved",
      });
      const totalRating = allReviews.reduce((sum, r) => sum + r.rating, 0);
      const averageRating =
        allReviews.length > 0 ? totalRating / allReviews.length : 0;

      product.averageRating = averageRating;
      await product.save();
    }

    res.json(updatedReview);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a review
// @route   DELETE /api/reviews/:id
// @access  Private (owner or admin)
const deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    // Check authorization (allow admin to delete any review)
    if (
      review.userId.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(401).json({ message: "Not authorized" });
    }

    const productId = review.productId;

    // Delete the review
    await review.deleteOne();

    // Update product ratings if product still exists
    if (productId) {
      const product = await Product.findById(productId);
      if (product) {
        const allReviews = await Review.find({
          productId: productId,
          status: "approved",
        });
        const totalRating = allReviews.reduce((sum, r) => sum + r.rating, 0);
        const averageRating =
          allReviews.length > 0 ? totalRating / allReviews.length : 0;

        product.averageRating = averageRating;
        product.numReviews = allReviews.length;
        await product.save();
      }
    }

    res.json({ message: "Review deleted successfully" });
  } catch (error) {
    console.error("Error deleting review:", error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Mark review as helpful
// @route   PUT /api/reviews/:id/helpful
// @access  Public-
const markHelpful = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    review.helpful += 1;
    await review.save();

    res.json({ helpful: review.helpful });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all reviews (Admin)
// @route   GET /api/reviews/admin/all
// @access  Private/Admin
const getAllReviews = async (req, res) => {
  try {
    const { status } = req.query;
    let filter = {};

    if (status) filter.status = status;

    const reviews = await Review.find(filter)
      .populate("userId", "name email")
      .populate("productId", "name images")
      .sort({ createdAt: -1 });

    res.json(reviews);
  } catch (error) {
    console.error("Error fetching all reviews:", error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update review status (Admin)
// @route   PUT /api/reviews/admin/:id/status
// @access  Private/Admin
const updateReviewStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    console.log("Updating review:", id, "to status:", status);

    const review = await Review.findByIdAndUpdate(
      id,
      { status: status },
      { returnDocument: "after", runValidators: false },
    );

    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    if (status === "approved") {
      const product = await Product.findById(review.productId);
      if (product) {
        const allReviews = await Review.find({
          productId: review.productId,
          status: "approved",
        });
        const totalRating = allReviews.reduce((sum, r) => sum + r.rating, 0);
        const averageRating =
          allReviews.length > 0 ? totalRating / allReviews.length : 0;

        product.averageRating = averageRating;
        product.numReviews = allReviews.length;
        await product.save();
      }
    }

    res.json({
      message: `Review ${status} successfully`,
      review,
    });
  } catch (error) {
    console.error("Error updating review status:", error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getProductReviews,
  createReview,
  updateReview,
  deleteReview,
  markHelpful,
  getAllReviews,
  updateReviewStatus,
};
