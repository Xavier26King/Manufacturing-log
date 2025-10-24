import mongoose from "mongoose";

const workerProcessSchema = new mongoose.Schema({
  workerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Manpower",
    required: true, // Worker ID is mandatory
    validate: {
      validator: async function (workerId) {
        // Fetch the manpower document and ensure it is a worker
        const manpowerDoc = await mongoose.model("Manpower").findById(workerId);
        if (!manpowerDoc) return false; // Ensure the worker exists
        const role = await mongoose.model("Roles").findById(manpowerDoc.roleId);
        return role && role.roleName === "worker"; // Validate that the roleName is "worker"
      },
      message: "Only workers can be assigned to processes"
    }
  },
  processId: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Process",
      required: true // Ensure processIds are always provided
    }
  ],
  created_at: {
    type: Date,
    default: Date.now // Automatically set the creation date
  }
});

export const WorkerProcess = mongoose.model(
  "WorkerProcess",
  workerProcessSchema
);
