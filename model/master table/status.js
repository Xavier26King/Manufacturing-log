import mongoose from 'mongoose';

// Status Schema

const statusSchema = new mongoose.Schema({
    status_name: { type: String, required: Boolean }, // Status name is a string that describes the status
    created_at: { type: Date, default: Date.now },
});

// Exporting the Status Model
export const Status = mongoose.model('Status', statusSchema);