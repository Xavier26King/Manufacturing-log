// For many to many relation b/w process and machine
// In this model, for one process, there can be many machines.

import mongoose from "mongoose";

const prMacSchema = new mongoose.Schema({
    processId: { type: mongoose.Schema.Types.ObjectId, ref: 'Process', required: true },
    machineIds:  [{ type: mongoose.Schema.Types.ObjectId, ref: 'Equipment', required: true }],
    created_at: { type: Date, default: Date.now }
});

export const PrMac = mongoose.model('PrMac', prMacSchema);