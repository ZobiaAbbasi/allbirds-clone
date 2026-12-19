// backend/controllers/cartController.js
const CartItem = require("../models/CartItem");

// GET /api/cart
const getCartItems = async (req, res, next) => {
  try {
    const items = await CartItem.find().sort({ createdAt: -1 });
    res.status(200).json(items);
  } catch (error) {
    next(error);
  }
};

// POST /api/cart
const syncCart = async (req, res, next) => {
  try {
    const { items, checkout = false, productId, name, color, size, price, qty } = req.body;

    // Checkout / bulk bag sync from cart.html
    if (Array.isArray(items)) {
      if (items.length === 0) {
        return res.status(400).json({ message: "Cart items array cannot be empty" });
      }

      const docs = items.map((item) => ({
        productId: item.productId || item.sku || "unknown-product",
        name: item.name || "Allbirds Shoe",
        color: item.color || "Classic",
        size: item.size || "9",
        price: Number(item.price) || 0,
        qty: Math.max(1, Number(item.qty) || 1),
        checkout: Boolean(checkout)
      }));

      const saved = await CartItem.insertMany(docs);
      return res.status(201).json({
        message: checkout ? "Checkout synced with backend" : "Cart synced with backend",
        count: saved.length,
        items: saved
      });
    }

    // Single item add-to-bag from product pages
    if (!productId) {
      return res.status(400).json({ message: "productId is required" });
    }

    const quantity = Math.max(1, Number(qty) || 1);

    const existing = await CartItem.findOne({
      productId,
      color: color || "Classic",
      size: size || "9",
      checkout: false
    });

    if (existing) {
      existing.qty += quantity;
      if (typeof price === "number") existing.price = price;
      if (name) existing.name = name;
      await existing.save();
      return res.status(200).json(existing);
    }

    const created = await CartItem.create({
      productId,
      name: name || "Allbirds Shoe",
      color: color || "Classic",
      size: size || "9",
      price: Number(price) || 0,
      qty: quantity,
      checkout: false
    });

    res.status(201).json(created);
  } catch (error) {
    next(error);
  }
};

// DELETE /api/cart/:id
const removeCartItem = async (req, res, next) => {
  try {
    const deleted = await CartItem.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Cart item not found" });
    }
    res.status(200).json({ message: "Cart item removed" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCartItems,
  syncCart,
  removeCartItem
};