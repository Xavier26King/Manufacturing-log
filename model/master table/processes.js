import mongoose from "mongoose";

// Processes Schema

const processSchema = new mongoose.Schema({
  proc_name: { type: String, required: Boolean }, // Process name is a string that describes the process
  proc_description: { type: String, required: Boolean }, // Description is a string that describes the process
  estimated_time: { type: String, required: Boolean }, // Estimated time is a string that describes the estimated time of the process
  created_at: { type: Date, default: Date.now },
});

// Exporting the Process Model
export const Process = mongoose.model("Process", processSchema);