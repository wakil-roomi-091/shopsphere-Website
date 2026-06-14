const express = require("express");
const router = express.Router();
const { protect, admin } = require("../middleware/authMiddleware");
const {
  getArticles,
  getArticleBySlug,
  getAllArticlesAdmin,
  createArticle,
  updateArticle,
  deleteArticle,
} = require("../controllers/articleController");

// Public routes
router.get("/", getArticles);
router.get("/:slug", getArticleBySlug);

// Admin routes
router.get("/admin/all", protect, admin, getAllArticlesAdmin);
router.post("/admin", protect, admin, createArticle);
router.put("/admin/:id", protect, admin, updateArticle);
router.delete("/admin/:id", protect, admin, deleteArticle);

module.exports = router;