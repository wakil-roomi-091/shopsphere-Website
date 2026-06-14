const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");
const {
  getCollections,
  getCollectionBySlug,
  getAllCollections,
  createCollection,
  updateCollection,
  deleteCollection,
} = require("../controllers/collectionController");

// Public routes
router.get("/", getCollections);
router.get("/:slug", getCollectionBySlug);

// Admin routes
router.get("/admin/all", protect, adminMiddleware, getAllCollections);
router.post("/admin/create", protect, adminMiddleware, createCollection);
router.put("/admin/:id", protect, adminMiddleware, updateCollection);
router.delete("/admin/:id", protect, adminMiddleware, deleteCollection);

module.exports = router;
