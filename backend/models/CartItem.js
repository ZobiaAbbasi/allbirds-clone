// backend/models/CartItem.js
const mongoose = require("mongoose");

const cartItemSchema = new mongoose.Schema(
  {
    productId: {
      type: String,
      required: [true, "Product ID is required"],
      trim: true
    },
    name: {
      type: String,
      default: "Allbirds Shoe",
      trim: true
    },
    color: {
      type: String,
      default: "Classic",
      trim: true
    },
    size: {
      type: String,
      default: "9",
      trim: true
    },
    price: {
      type: Number,
      default: 0,
      min: [0, "Price cannot be negative"]
    },
    qty: {
      type: Number,
      default: 1,
      min: [1, "Quantity must be at least 1"]
    },
    checkout: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("CartItem", cartItemSchema);