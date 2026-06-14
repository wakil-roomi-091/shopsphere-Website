const express = require("express");
const router = express.Router();
const {
  getProductReviews,
  createReview,
  updateReview,
  deleteReview,
  markHelpful,
  getAllReviews,
  updateReviewStatus,
} = require("../controllers/reviewController");
const { protect, admin } = require("../middleware/authMiddleware");

// Public routes
router.get("/product/:productId", getProductReviews);
router.put("/:id/helpful", markHelpful);

// Protected routes (user must be logged in)
router.post("/product/:productId", protect, createReview);
router.put("/:id", protect, updateReview);
router.delete("/:id", protect, deleteReview);

// Admin routes
router.get("/admin/all", protect, admin, getAllReviews);
router.put("/admin/:id/status", protect, admin, updateReviewStatus);

module.exports = router;
