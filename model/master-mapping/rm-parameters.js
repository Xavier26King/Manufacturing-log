import mongoose from "mongoose";

const rwParSchema = new mongoose.Schema({
  rawMaterialId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "RawMaterial",
    required: true
  },
  parameters: [
    { type: mongoose.Schema.Types.ObjectId, ref: "Parameter", required: true }
  ],
  created_at: { type: Date, default: Date.now }
});

export const RwPar = mongoose.model("RwPar", rwParSchema);
