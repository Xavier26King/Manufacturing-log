import mongoose from "mongoose";

export const ManufacturingUnitSchema = mongoose.Schema({
  unitName: {
    type: String,
    required: Boolean
  },
  unitAddress: {
    type: String,
    required: Boolean
  },
  locationID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Location",
    required: true
  }
});

export const ManufacturingUnit = mongoose.model(
  "ManufacturingUnit",
  ManufacturingUnitSchema
);
