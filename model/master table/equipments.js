import mongoose from "mongoose";

// Equipment Schema (Manage Equipments & Their Details)

const equipment = new mongoose.Schema({
  equip_name: { type: String, required: Boolean }, // Equipment name is a string that describes the equipment
  description: { type: String, required: Boolean }, // Description is a string that describes the equipment
  equip_image: { type: String, required: Boolean }, // Equipment image is a string of image URL that describes the equipment
  status: { type: String, required: Boolean }, // Status is a string that describes the status of the equipment
  life_time: { type: String, required: Boolean }, // Life time is a string that describes the life time of the equipment
  created_at: { type: Date, default: Date.now }
});

// Equipment Model
export const Equipment = mongoose.model("Equipment", equipment);
