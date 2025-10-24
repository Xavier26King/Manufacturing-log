import mongoose from "mongoose";

// Products Schema

const productSchema = new mongoose.Schema({
  prod_name: { type: String, required: Boolean},  // Product name is a string that describes the product
  prod_desc: { type: String, required: Boolean }, // Product description is a string that describes the product
  prod_image: { type: String, required: Boolean }, // Image URL
  status: { type: mongoose.Schema.Types.ObjectId, ref: 'Status', required: Boolean }, // Status is a reference to the Status master table
  planned_production_time: { type: String, required: Boolean }, // Planned production time is a string that describes the time required to produce
  created_at: { type: Date, default: Date.now },
});

// Exporting the models
export const Product = mongoose.model("Product", productSchema);

