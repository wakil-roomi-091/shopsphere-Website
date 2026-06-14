const express = require("express");
const router = express.Router();
const {
  submitApplication,
  getApplications,
  getApplicationById,
  updateApplicationStatus,
  deleteApplication,
} = require("../controllers/jobApplicationController");
const { protect, admin } = require("../middleware/authMiddleware");

// Public route
router.post("/", submitApplication);

// Admin routes
router.get("/admin", protect, admin, getApplications);
router.get("/admin/:id", protect, admin, getApplicationById);
router.put("/admin/:id", protect, admin, updateApplicationStatus);
router.delete("/admin/:id", protect, admin, deleteApplication);

module.exports = router;
