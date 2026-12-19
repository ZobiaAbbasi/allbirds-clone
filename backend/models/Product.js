// backend/models/Product.js
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true
    },
    color: {
      type: String,
      default: "Classic",
      trim: true
    },
    price: {
      type: Number,
      required: [true, "Product price is required"],
      min: [0, "Price cannot be negative"]
    },
    category: {
      type: String,
      default: "Runners",
      trim: true
    },
    badge: {
      type: String,
      default: "",
      trim: true
    },
    url: {
      type: String,
      default: "product-runner-white.html",
      trim: true
    },
    image: {
      type: String,
      required: [true, "Product image URL is required"],
      trim: true
    },
    swatches: {
      type: [String],
      default: ["#1c1917", "#a8a29e"]
    },
    sizes: {
      type: [String],
      default: ["6", "7", "8", "9", "10"]
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Product", productSchema);