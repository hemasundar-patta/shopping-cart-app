const router = require("express").Router();
const Item = require("../models/Item");

router.post("/items", async (req, res) => {
  const item = new Item(req.body);
  await item.save();
  res.send(item);
});

router.get("/items", async (req, res) => {
  res.send(await Item.find());
});

module.exports = router;
