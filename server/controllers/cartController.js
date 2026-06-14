const Cart = require("../models/Cart");

// Get cart by user ID
const getCart = async (req, res) => {
  try {
    const userId = req.user.id;

    let cart = await Cart.findOne({ userId }).populate("items.productId");

    if (!cart) {
      cart = await Cart.create({ userId, items: [] });
    }

    res.json(cart.items || []);
  } catch (error) {
    console.error("Get cart error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Save/Update cart
const saveCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { items } = req.body;

    const cart = await Cart.findOneAndUpdate(
      { userId },
      { items, updatedAt: Date.now() },
      { upsert: true, returnDocument: "after", runValidators: false },
    );

    res.json({ message: "Cart saved successfully", cart: cart.items });
  } catch (error) {
    console.error("Save cart error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Clear cart
const clearCart = async (req, res) => {
  try {
    const userId = req.user.id;

    await Cart.findOneAndUpdate(
      { userId },
      { items: [], updatedAt: Date.now() },
      { upsert: true, returnDocument: "after" },
    );

    res.json({ message: "Cart cleared successfully" });
  } catch (error) {
    console.error("Clear cart error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Add item to cart
const addToCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId, name, price, image, quantity } = req.body;

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = await Cart.create({
        userId,
        items: [{ productId, name, price, image, quantity }],
      });
      return res.json({ message: "Item added to cart", cart: cart.items });
    }

    const existingItemIndex = cart.items.findIndex(
      (item) => item.productId.toString() === productId,
    );

    if (existingItemIndex > -1) {
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      cart.items.push({ productId, name, price, image, quantity });
    }

    const updatedCart = await Cart.findOneAndUpdate(
      { userId },
      { items: cart.items, updatedAt: Date.now() },
      { returnDocument: "after", runValidators: false },
    );

    res.json({ message: "Item added to cart", cart: updatedCart.items });
  } catch (error) {
    console.error("Add to cart error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Remove item from cart
const removeFromCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId } = req.params;

    const cart = await Cart.findOne({ userId });

    if (cart) {
      cart.items = cart.items.filter(
        (item) => item.productId.toString() !== productId,
      );

      await Cart.findOneAndUpdate(
        { userId },
        { items: cart.items, updatedAt: Date.now() },
        { returnDocument: "after", runValidators: false },
      );
    }

    res.json({ message: "Item removed from cart", cart: cart?.items || [] });
  } catch (error) {
    console.error("Remove from cart error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Update item quantity
const updateQuantity = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId } = req.params;
    const { quantity } = req.body;

    const cart = await Cart.findOne({ userId });

    if (cart) {
      const itemIndex = cart.items.findIndex(
        (item) => item.productId.toString() === productId,
      );

      if (itemIndex > -1) {
        if (quantity <= 0) {
          cart.items.splice(itemIndex, 1);
        } else {
          cart.items[itemIndex].quantity = quantity;
        }

        await Cart.findOneAndUpdate(
          { userId },
          { items: cart.items, updatedAt: Date.now() },
          { returnDocument: "after", runValidators: false },
        );
      }
    }

    res.json({ message: "Quantity updated", cart: cart?.items || [] });
  } catch (error) {
    console.error("Update quantity error:", error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getCart,
  saveCart,
  clearCart,
  addToCart,
  removeFromCart,
  updateQuantity,
};
