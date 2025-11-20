import mongoose from "mongoose";

const pantrySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  name: String,
  quantity: Number,
  unit: String,
  category: String,
  expiry: Date
});

export default mongoose.model("PantryItem", pantrySchema);