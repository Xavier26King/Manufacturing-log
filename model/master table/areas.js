import mongoose from "mongoose";

// Area Schema
const areaSchema = new mongoose.Schema({
  area_code: { type: String, required: Boolean }, // Area code is a unique identifier for each area
  area_name: { type: String, required: Boolean }, // Area name is a string that describes
  lineIds: [{ type: mongoose.Schema.Types.ObjectId, ref: "Line" }], // LineIds is an array of line ids that are associated with the area
  created_at: { type: Date, default: Date.now }
});

// Export the model
export const Area = mongoose.model("Area", areaSchema);
