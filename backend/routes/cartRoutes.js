const router = require("express").Router();
const Cart = require("../models/Cart");
const auth = require("../middleware/auth");

router.post("/carts", auth, async (req, res) => {
  let cart = await Cart.findOne({ userId: req.user._id });

  if (!cart) cart = new Cart({ userId: req.user._id, items: [] });

  cart.items.push(req.body.itemId);
  await cart.save();

  res.send(cart);
});

router.get("/carts", auth, async (req, res) => {
  res.send(await Cart.find({ userId: req.user._id }).populate("items"));
});

module.exports = router;
