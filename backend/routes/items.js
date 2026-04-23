const router = require("express").Router();
const Item = require("../models/Item");
const auth = require("../middleware/auth");

// ADD ITEM
router.post("/items", auth, async (req, res) => {
  const item = new Item({ ...req.body, user: req.user.id });
  await item.save();
  res.json(item);
});

// GET ALL + SEARCH
router.get("/items", async (req, res) => {
  const { search } = req.query;
  let query = {};

  if (search) {
    query.itemName = { $regex: search, $options: "i" };
  }

  const items = await Item.find(query);
  res.json(items);
});

// GET BY ID
router.get("/items/:id", async (req, res) => {
  const item = await Item.findById(req.params.id);
  res.json(item);
});

// UPDATE (owner only)
router.put("/items/:id", auth, async (req, res) => {
  const item = await Item.findById(req.params.id);

  if (item.user.toString() !== req.user.id)
    return res.status(403).json({ msg: "Not allowed" });

  const updated = await Item.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(updated);
});

// DELETE
router.delete("/items/:id", auth, async (req, res) => {
  const item = await Item.findById(req.params.id);

  if (item.user.toString() !== req.user.id)
    return res.status(403).json({ msg: "Not allowed" });

  await item.deleteOne();
  res.json({ msg: "Deleted" });
});

module.exports = router;

