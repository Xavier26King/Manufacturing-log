import mongoose from "mongoose";

// Raw Materials Schema

const rawMaterialSchema = new mongoose.Schema({
    raw_material_name: { type: String, required: Boolean }, // Raw Material name is a string that describes the raw material
    raw_material_vendor_id: { type:String, required: true}, // Raw Material Vendor ID is a string that describes the raw material vendor
    created_at: { type: Date, default: Date.now },
  });

// Exporting the Raw Material Model
export const RawMaterial = mongoose.model("RawMaterial", rawMaterialSchema);
