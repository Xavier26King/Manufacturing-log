import mongoose from "mongoose";

const FormDesignSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String },
    api:{
        type:String,
        required:true
    },
    fields: [{
        _id: { type: mongoose.Schema.Types.ObjectId, ref: 'FormField' },
        type:{
            type:String,
            required:true,
        },
        attribute_name:{
            type:String,
            required:true,
        },
        options: [{
            key: { type: String, required: true },
            value: { type: String, required: true }
        }],
        order: { type: Number },
        settings: {
        is_required: { type: Boolean },
        custom_label: { type: String },
        custom_placeholder: { type: String },
        custom_default_value: { type: mongoose.Schema.Types.Mixed }
        }
    }],
    settings: {
        submission_limit: { type: Number },
        is_active: { type: Boolean },
        allow_edit: { type: Boolean }
    },
    creator: {
        user_id: { type: String },
        user_name: { type: String },
        email: { type: String },
        organization: { type: String },
        role: { type: String }
    },
    metadata: {
        created_at: { type: Date, default: Date.now },
        updated_at: { type: Date, default: Date.now },
        last_updated_by: { type: String }
    }
});

export const FormDesign = mongoose.model('FormDesign', FormDesignSchema);