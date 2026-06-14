const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const {
  getCart,
  saveCart,
  clearCart,
  addToCart,
  removeFromCart,
  updateQuantity,
} = require("../controllers/cartController");

// All routes require authentication
router.use(protect);

// Cart routes
router.get("/", getCart);
router.post("/", saveCart);
router.delete("/", clearCart);
router.post("/add", addToCart);
router.delete("/item/:productId", removeFromCart);
router.put("/item/:productId", updateQuantity);

module.exports = router;
