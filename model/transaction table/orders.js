import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  products: [
    {
      productId: {
        type: String,
        required: true
      }, // Reference to Product
      qty: {
        type: Number,
        required: true
      } // Reference to quantity
    }
  ],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export const Order = mongoose.model("Order", orderSchema);
