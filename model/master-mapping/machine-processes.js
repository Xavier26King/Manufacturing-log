// For many to many relation b/w process and machine
// In this model, for one process, there can be many machines.

import mongoose from "mongoose";

const macPrSchema = new mongoose.Schema({
  machineId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Equipment",
    required: true
  },
  processIds: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Process",
      required: true
    }
  ],
  created_at: { type: Date, default: Date.now }
});

export const macPr = mongoose.model("macPr", macPrSchema);
