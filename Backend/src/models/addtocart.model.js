const mongoose = require("mongoose");

const cartItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    imageUrl: { type: String, required: true },
    size: { type: String, required: true },
    quantity: { type: Number, default: 1 },
  },
  { _id: false }
);

const CartSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true, 
    },

    cart: {
      type: [cartItemSchema], 
      default: [],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Cart", CartSchema);
