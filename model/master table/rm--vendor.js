import mongoose from "mongoose";

const rmVendorSchema = new mongoose.Schema({
    vendor_name: { type: String, required: true },
    vendor_address: { type: String, required: true },
    vendor_contact: { type: String, required: true },
    created_at: { type: Date, default: Date.now },
});

export const RmVendor = mongoose.model('RmVendor', rmVendorSchema);