const express = require("express");
const router = express.Router();
const {
  subscribe,
  unsubscribe,
  getSubscribers,
  deleteSubscriber,
  exportSubscribers,
} = require("../controllers/newsletterController");
const { protect, admin } = require("../middleware/authMiddleware");

// Public routes
router.post("/subscribe", subscribe);
router.put("/unsubscribe", unsubscribe);

// Admin routes
router.get("/admin/subscribers", protect, admin, getSubscribers);
router.delete("/admin/:id", protect, admin, deleteSubscriber);
router.get("/admin/export", protect, admin, exportSubscribers);

module.exports = router;
