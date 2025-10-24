import mongoose from "mongoose";

const batchProcessWorkerSchema = new mongoose.Schema({
  batchId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Batch",
    required: true
  },
  processId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Process"
  },
  workers: [
    {
      processWorkerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "ProcessWorker",
        required: true
      },
      selectedWorkers: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Manpower",
          required: true
        }
      ]
    }
  ],
  machines: [
    {
      processMachineId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "PrMac",
        required: true
      },
      selectedMachines: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Machine",
          required: true
        }
      ]
    }
  ],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Add indexes for better query performance
batchProcessWorkerSchema.index({ batchId: 1 });
batchProcessWorkerSchema.index({ processId: 1 });
batchProcessWorkerSchema.index({ createdAt: 1 });

// Pre-save middleware to populate processId and validate workers and machines
batchProcessWorkerSchema.pre("save", async function (next) {
  try {
    // Fetch the Batch document using batchId
    const batchDoc = await mongoose
      .model("Batch")
      .findById(this.batchId);

    if (!batchDoc) {
      throw new Error("Batch not found");
    }

    // Access processId from the processParameterValues array
    if (!batchDoc.processParameterValues || batchDoc.processParameterValues.length === 0) {
      throw new Error("No process parameters found in Batch");
    }

    // Get the first processId from processParameterValues
    const processId = batchDoc.processParameterValues[0].processId;
    
    if (!processId) {
      throw new Error("No processId found in Batch");
    }

    // Assign the processId to this Batch-Process-Worker document
    this.processId = processId;

    // Validate workers
    for (const workerGroup of this.workers) {
      const processWorkerDoc = await mongoose
        .model("ProcessWorker")
        .findById(workerGroup.processWorkerId);
      
      if (!processWorkerDoc) {
        throw new Error("ProcessWorker not found");
      }

      const validWorkerIds = processWorkerDoc.workerIds.map(id => id.toString());
      const selectedWorkerIds = workerGroup.selectedWorkers.map(id => id.toString());
      
      const invalidWorkers = selectedWorkerIds.filter(
        id => !validWorkerIds.includes(id)
      );
      
      if (invalidWorkers.length > 0) {
        throw new Error("Some selected workers are not in the ProcessWorker pool");
      }
    }

    // Validate machines
    for (const machineGroup of this.machines) {
      const processMachineDoc = await mongoose
        .model("PrMac")
        .findById(machineGroup.processMachineId);
      
      if (!processMachineDoc) {
        throw new Error("ProcessMachine not found");
      }

      const validMachineIds = processMachineDoc.machineIds.map(id => id.toString());
      const selectedMachineIds = machineGroup.selectedMachines.map(id => id.toString());
      
      const invalidMachines = selectedMachineIds.filter(
        id => !validMachineIds.includes(id)
      );
      
      if (invalidMachines.length > 0) {
        throw new Error("Some selected machines are not in the ProcessMachine pool");
      }
    }

    next();
  } catch (error) {
    next(error);
  }
});

export const BatchProcessWorker = mongoose.model(
  "Batch-Process-Worker",
  batchProcessWorkerSchema
);