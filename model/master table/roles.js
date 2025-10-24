import mongoose from "mongoose";

export const rolesSchema = mongoose.Schema({
  roleName: {
    type: String,
    required: true
  },
  authorisedFor: [
    {
      type: String,
      required: true,
      enum: [
        "user-management",
        "basic-master-forms",
        "equipment-management",
        "master-mapping-forms",
        "reset-password",
        "complete-resource-view",
        "production-current-status",
        "planning-scheduling",
        "daily-allocations",
        "submit-data-for-parameters",
        "equipment-monitoring",
        "manpower-utilization",
        "trend-analysis",
        "manage-form-builder",
        "manage-permissions",
        "manage-organisation"
      ]
    }
  ]
});

export const Roles = mongoose.model("Roles", rolesSchema);
