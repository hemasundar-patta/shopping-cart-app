const router = require("express").Router();
const Order = require("../models/Order");
const Cart = require("../models/Cart");
const auth = require("../middleware/auth");

router.post("/orders", auth, async (req, res) => {
  const cart = await Cart.findOne({ userId: req.user._id });

  if (!cart) return res.send("Cart empty");

  const order = new Order({
    userId: req.user._id,
    cartId: cart._id
  });

  await order.save();

  cart.items = [];
  await cart.save();

  res.send("Order placed");
});

router.get("/orders", auth, async (req, res) => {
  res.send(await Order.find({ userId: req.user._id }));
});

module.exports = router;
