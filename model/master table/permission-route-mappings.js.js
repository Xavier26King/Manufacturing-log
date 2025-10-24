import mongoose from "mongoose";

const permissionRouteMappingSchema = new mongoose.Schema({
  permissionName: {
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
  },
  routeName: [
    {
      type: String,
      required: true
    }
  ],
  routes: [
    {
      type: String,
      required: true
    }
  ]
});

const PermissionRouteMapping = mongoose.model(
  "PermissionRouteMapping",
  permissionRouteMappingSchema
);
export default PermissionRouteMapping;
