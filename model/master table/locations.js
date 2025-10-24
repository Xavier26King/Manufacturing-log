import mongoose from "mongoose";

// Location Schema (Manage Locations
export const locationSchema = mongoose.Schema({
  locationName: {
    type: String,
    required: Boolean
  } /* Location name is a string that describes the location */
});

// Export Location Model
export const Location = mongoose.model("Location", locationSchema);
