import mongoose from "mongoose";

const FormSubmissionSchema = new mongoose.Schema({
    form_id: { type: mongoose.Schema.Types.ObjectId, ref: 'FormDesign' },
    submitted_data: { type: mongoose.Schema.Types.Mixed },
    metadata: {
        submitted_by: { type: String },
        submitted_at: { type: Date, default: Date.now },
        ip_address: { type: String },
        device_info: { type: String }
    }
});

export const FormSubmission = mongoose.model('FormSubmission', FormSubmissionSchema);