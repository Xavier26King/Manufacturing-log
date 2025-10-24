import mongoose from 'mongoose';

const FormFieldSchema = new mongoose.Schema({
    field_name: { type: String, required: true }, 
    label: { type: String, required: true },  
    type: { type: String, required: true },
    placeholder: { type: String }, 
    default_value: { type: mongoose.Schema.Types.Mixed },
    required: { type: Boolean, required: true },
    validation: {
        pattern: { type: String },
        message: { type: String }
    },
    metadata: {
        created_at: { type: Date, default: Date.now },
        updated_at: { type: Date, default: Date.now },
        created_by: { type: String },
        updated_by: { type: String }
    }
});

export const FormField = mongoose.model('FormField', FormFieldSchema);