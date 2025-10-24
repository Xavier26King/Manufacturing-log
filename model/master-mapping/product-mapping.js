import mongoose from "mongoose";

const mappingSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true
  },
  processIds: [{ type: mongoose.Schema.Types.ObjectId, ref: "Process" }], // Array of ObjectIds
  rawMaterialIds: [
    { type: mongoose.Schema.Types.ObjectId, ref: "RawMaterial" }
  ], // Array of ObjectIds
  processParameters: [
    {
      prParId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "PrPar",
        required: true
      } // Reference to PrPar for the process
    }
  ],
  rawMaterialParameters: [
    {
      rmParId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "RwPar",
        required: true
      } // Reference to PrPar for the raw material
    }
  ],
  createdAt: { type: Date, default: Date.now }
});

export const ProductMapping = mongoose.model("Product-Mapping", mappingSchema);
