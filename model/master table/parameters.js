import mongoose from "mongoose";

// Parameter Schema (Manage Parameters & Their Details)
const parameterSchema = new mongoose.Schema({
    name: { type: String, required: Boolean }, // Name is a string that describes the parameter
    category: { type: String, required: Boolean, enum: ["RawMaterial", "Process"] }, // Category is a string that describes weather the parameter is for Raw Material or Process
    input_type: { type: String, required: Boolean, enum: ["String", "Number", "Boolean"] }, // Input type is a string that describes the input type of the parameter
    created_at: { type: Date, default: Date.now },
});

export const Parameter = mongoose.model('Parameter', parameterSchema);