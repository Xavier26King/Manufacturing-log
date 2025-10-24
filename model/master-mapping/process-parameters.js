// many to many relation between process and parameter
// In this mdodel, for one process, there can be many parameters.

import mongoose from "mongoose";

const prParSchema = new mongoose.Schema({
  processId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Process",
    required: true
  },
  parameters: [
    { type: mongoose.Schema.Types.ObjectId, ref: "Parameter", required: true }
  ],
  created_at: { type: Date, default: Date.now }
});

export const PrPar = mongoose.model("PrPar", prParSchema);
