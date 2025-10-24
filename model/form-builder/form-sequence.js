import mongoose from "mongoose";

// {
//     "_id": "ObjectId", // Unique ID for the sequence
//     "name": "String", // Sequence name
//     "description": "String", // Description of the sequence
//     "forms": [ // List of forms in the sequence
//     {
//     "form_id": "ObjectId", // Reference to a form in `form_design`
//     "order": "Number", // Sequence position
//     "conditions": [ // Conditional rules for transitioning to the next form
//     {
//     "field_id": "ObjectId", // Field ID from `form_fields`
//     "condition": "String", // Logical condition (e.g., "value == 'yes'")
//     "next_form_id": "ObjectId" // Next form ID if the condition is met
//     }
//     ]
//     }
//     ],
//     "settings": {
//     "is_active": "Boolean", // Whether the sequence is active
//     "allow_partial_completion": "Boolean" // If users can skip forms
//     },
//     "creator": { // Creator details
//     "user_id": "String", // Creator's unique ID
//     "user_name": "String", // Creator's name
//     "email": "String", // Creator's email
//     "organization": "String", // Creator's organization
//     "role": "String" // Creator's role
//     },
//     "metadata": {
//     "created_at": "ISODate", // Sequence creation timestamp
//     "updated_at": "ISODate", // Last update timestamp
//     "last_updated_by": "String" // ID of the last updater
//     }
//     }

const FormSequenceSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String },
    forms: [{
        form_id: { type: mongoose.Schema.Types.ObjectId, ref: 'FormDesign' },
        order: { type: Number },
        conditions: [{
            field_id: { type: mongoose.Schema.Types.ObjectId },
            condition: { type: String },
            next_form_id: { type: mongoose.Schema.Types.ObjectId }
        }]
    }],
    settings: {
        is_active: { type: Boolean },
        allow_partial_completion: { type: Boolean }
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

export const FormSequence = mongoose.model('FormSequence', FormSequenceSchema);