import mongoose from "mongoose";

// Line Schema (Manage Lines & Their Details)
const lineSchema = new mongoose.Schema({
    line_code: { type: String, required: Boolean }, // Line code is a string that describes the line
    equip_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Equipment', required: true }, // Reference to Equipment
    created_at: { type: Date, default: Date.now },
});

// Export Line Model
export const Line = mongoose.model('Line', lineSchema);
