const express = require("express");
const router = express.Router();
const { protect, admin } = require("../middleware/authMiddleware");
const {
  getPress,
  getFeaturedPress,
  getAllPressAdmin,
  createPress,
  updatePress,
  deletePress,
} = require("../controllers/pressController");

// Public routes
router.get("/", getPress);
router.get("/featured", getFeaturedPress);

// Admin routes
router.get("/admin/all", protect, admin, getAllPressAdmin);
router.post("/admin", protect, admin, createPress);
router.put("/admin/:id", protect, admin, updatePress);
router.delete("/admin/:id", protect, admin, deletePress);

module.exports = router;