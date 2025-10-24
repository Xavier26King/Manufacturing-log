import mongoose from "mongoose";

const ProcessWorkerSchema = new mongoose.Schema({
  processId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Process",
    required: true // Ensure processId is always provided
  },
  workerIds: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Manpower",
      required: true, // Worker IDs are mandatory
      validate: {
        validator: async function (workerId) {
          // Fetch the manpower document and ensure it is a worker
          const manpowerDoc = await mongoose
            .model("Manpower")
            .findById(workerId);
          if (!manpowerDoc) return false; // Ensure worker exists
          const role = await mongoose
            .model("Roles")
            .findById(manpowerDoc.roleId);
          return role && role.roleName === "worker"; // Validate roleName is "worker"
        },
        message: "Only workers can be assigned to processes"
      }
    }
  ],
  created_at: {
    type: Date,
    default: Date.now
  }
});

export const ProcessWorker = mongoose.model(
  "ProcessWorker",
  ProcessWorkerSchema
);
