import express from "express";
import jwt from "jsonwebtoken";
import PantryItem from "../models/PantryItem.js";

const router = express.Router();

const auth = (req, res, next) => {
  try {
    const token = req.headers.authorization.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch {
    res.status(401).json({ message: "Unauthorized" });
  }
};

router.get("/", auth, async (req, res) => {
  const items = await PantryItem.find({ userId: req.userId });
  res.json(items);
});

router.post("/", auth, async (req, res) => {
  const item = await PantryItem.create({ ...req.body, userId: req.userId });
  res.json(item);
});

router.delete("/:id", auth, async (req, res) => {
  await PantryItem.findByIdAndDelete(req.params.id);
  res.json({ message: "Item deleted" });
});

export default router;