import mongoose from "mongoose";

const batchSchema = new mongoose.Schema({
  prodId: {
    type: String,
    required: true
  },
  qty: {
    type: Number,
    required: true
  },
  productMapId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product-Mapping",
    required: true
  },
  processParameterValues: [
    {
      processId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Process",
        required: true
      },
      parameters: [
        {
          parameterId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Parameter",
            required: true
          },
          value: {
            type: mongoose.Schema.Types.Mixed, // Can store any type of value (string, number, boolean)
            required: true
          }
        }
      ]
    }
  ],
  rawMaterialParameterValues: [
    {
      rawMaterialId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "RawMaterial",
        required: true
      },
      parameters: [
        {
          parameterId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Parameter",
            required: true
          },
          value: {
            type: mongoose.Schema.Types.Mixed, // Can store any type of value (string, number, boolean)
            required: true
          }
        }
      ]
    }
  ],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export const Batch = mongoose.model("Batch", batchSchema);

//processParameterValues
// [
//   {
//     processId: "653b2e8f1a2b3c4d5e6f7a8c",
//     parameters: [
//       {
//         parameterId: "653b2e8f1a2b3c4d5e6f7a8d",
//         value: 120
//       },
//       {
//         parameterId: "653b2e8f1a2b3c4d5e6f7a8e",
//         value: "High"
//       }
//     ]
//   }
// ];

// rawMaterialParameterValues
// [
//   {
//     rawMaterialId: "653b2e8f1a2b3c4d5e6f7a8f",
//     parameters: [
//       {
//         parameterId: "653b2e8f1a2b3c4d5e6f7a90",
//         value: "Steel Grade A"
//       },
//       {
//         parameterId: "653b2e8f1a2b3c4d5e6f7a91",
//         value: 50
//       }
//     ]
//   }
// ];
