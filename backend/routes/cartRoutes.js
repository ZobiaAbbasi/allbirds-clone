// backend/routes/cartRoutes.js
const express = require("express");
const router = express.Router();

const {
  getCartItems,
  syncCart,
  removeCartItem
} = require("../controllers/cartController");

router.get("/", getCartItems);
router.post("/", syncCart);
router.delete("/:id", removeCartItem);

module.exports = router;