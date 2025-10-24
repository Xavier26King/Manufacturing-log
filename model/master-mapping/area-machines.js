// one to many relation between area and machines

import mongoose from "mongoose";

const areaMachineSchema = new mongoose.Schema({
  areaId: { type: mongoose.Schema.Types.ObjectId, ref: "Area", required: true },
  machineIds: [
    { type: mongoose.Schema.Types.ObjectId, ref: "Equipment", required: true }
  ],
  created_at: { type: Date, default: Date.now }
});

export const AreaMachine = mongoose.model("AreaMachine", areaMachineSchema);
