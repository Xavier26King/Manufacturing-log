// batchProcessWorkerController.js
import { BatchProcessWorker } from "../../model/transaction table/batch-process-worker.js";
import ErrorController from "../errors/errorController.js";
import mongoose from "mongoose";

/**
 * Get all batch-process-worker mappings
 */
export const getAllMappings = async (req, res, next) => {
  try {
    const mappings = await BatchProcessWorker.find()
      .populate("batchId", "name")
      .populate("processId", "name")
      .populate("workers.processWorkerId", "name")
      .populate("machines.processMachineId", "name")
      .exec();

    if (!mappings) {
      return next(ErrorController.createNotFoundError("Batch Process Worker Mappings"));
    }

    return res.status(200).json({
      status: "success",
      results: mappings.length,
      data: mappings,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create a new batch-process-worker mapping
 */
export const createMapping = async (req, res, next) => {
  try {
    const { batchId, workers, machines } = req.body;

    if (!batchId || !workers || !machines) {
      throw new Error("Missing required fields in the request body.");
    }

    const newMapping = new BatchProcessWorker({
      batchId,
      workers,
      machines,
    });

    const savedMapping = await newMapping.save();
    return res.status(201).json({
      status: "success",
      data: savedMapping,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get a batch-process-worker mapping by ID
 */
export const getMappingById = async (req, res, next) => {
  try {
    const mappingId = req.params.id;
    const mapping = await BatchProcessWorker.findById(mappingId);

    if (!mapping) {
      return next(ErrorController.createNotFoundError(`Mapping with id ${mappingId}`));
    }

    return res.status(200).json({
      status: "success",
      data: mapping,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update a batch-process-worker mapping by ID
 */

export const updateMapping = async (req, res, next) => {
  try {
    const { id } = req.params;
    const {
      batchId,
      workersToAdd,
      workersToRemove,
      machinesToAdd,
      machinesToRemove
    } = req.body;

    // Find existing BatchProcessWorker mapping
    const mapping = await BatchProcessWorker.findById(id);
    if (!mapping) {
      return next(ErrorController.createNotFoundError(`Mapping with id ${id}`));
    }

    // Update batchId if provided
    if (batchId) {
      const batch = await mongoose.model('Batch').findById(batchId);
      if (!batch) {
        return next(ErrorController.createNotFoundError(`Batch with id ${batchId}`));
      }
      mapping.batchId = batchId;
    }

    // Handle workers updates
    if (workersToAdd && Array.isArray(workersToAdd)) {
      for (const worker of workersToAdd) {
        const { processWorkerId, selectedWorkers } = worker;

        // Validate ProcessWorker exists
        const processWorker = await mongoose.model('ProcessWorker').findById(processWorkerId);
        if (!processWorker) {
          return next(ErrorController.createNotFoundError(`ProcessWorker with id ${processWorkerId}`));
        }

        // Validate all selectedWorkers exist in the ProcessWorker's workerIds
        const validWorkerIds = processWorker.workerIds.map(id => id.toString());
        const invalidWorkers = selectedWorkers.filter(
          workerId => !validWorkerIds.includes(workerId.toString())
        );

        if (invalidWorkers.length > 0) {
          return next(
            ErrorController.createBadRequestError(
              `Workers ${invalidWorkers.join(', ')} are not in the ProcessWorker pool`
            )
          );
        }

        // Add new worker group if it doesn't exist
        const existingWorkerGroup = mapping.workers.find(
          w => w.processWorkerId.toString() === processWorkerId
        );

        if (!existingWorkerGroup) {
          mapping.workers.push({ processWorkerId, selectedWorkers });
        } else {
          // Add only new workers that aren't already in selectedWorkers
          const existingWorkerIds = existingWorkerGroup.selectedWorkers.map(id => id.toString());
          const newWorkers = selectedWorkers.filter(
            id => !existingWorkerIds.includes(id.toString())
          );
          existingWorkerGroup.selectedWorkers.push(...newWorkers);
        }
      }
    }

    // Handle machines updates
    if (machinesToAdd && Array.isArray(machinesToAdd)) {
      for (const machine of machinesToAdd) {
        const { processMachineId, selectedMachines } = machine;

        // Validate ProcessMachine exists
        const processMachine = await mongoose.model('PrMac').findById(processMachineId);
        if (!processMachine) {
          return next(ErrorController.createNotFoundError(`ProcessMachine with id ${processMachineId}`));
        }

        // Validate all selectedMachines exist in the ProcessMachine's machineIds
        const validMachineIds = processMachine.machineIds.map(id => id.toString());
        const invalidMachines = selectedMachines.filter(
          machineId => !validMachineIds.includes(machineId.toString())
        );

        if (invalidMachines.length > 0) {
          return next(
            ErrorController.createBadRequestError(
              `Machines ${invalidMachines.join(', ')} are not in the ProcessMachine pool`
            )
          );
        }

        // Add new machine group if it doesn't exist
        const existingMachineGroup = mapping.machines.find(
          m => m.processMachineId.toString() === processMachineId
        );

        if (!existingMachineGroup) {
          mapping.machines.push({ processMachineId, selectedMachines });
        } else {
          // Add only new machines that aren't already in selectedMachines
          const existingMachineIds = existingMachineGroup.selectedMachines.map(id => id.toString());
          const newMachines = selectedMachines.filter(
            id => !existingMachineIds.includes(id.toString())
          );
          existingMachineGroup.selectedMachines.push(...newMachines);
        }
      }
    }

    // Remove workers if specified
    if (workersToRemove && Array.isArray(workersToRemove)) {
      for (const worker of workersToRemove) {
        const { processWorkerId, selectedWorkers } = worker;
        const workerGroup = mapping.workers.find(
          w => w.processWorkerId.toString() === processWorkerId
        );

        if (workerGroup) {
          if (selectedWorkers && selectedWorkers.length > 0) {
            // Remove specific workers from the group
            workerGroup.selectedWorkers = workerGroup.selectedWorkers.filter(
              workerId => !selectedWorkers.includes(workerId.toString())
            );
          } else {
            // Remove entire worker group if no specific workers specified
            mapping.workers = mapping.workers.filter(
              w => w.processWorkerId.toString() !== processWorkerId
            );
          }
        }
      }
    }

    // Remove machines if specified
    if (machinesToRemove && Array.isArray(machinesToRemove)) {
      for (const machine of machinesToRemove) {
        const { processMachineId, selectedMachines } = machine;
        const machineGroup = mapping.machines.find(
          m => m.processMachineId.toString() === processMachineId
        );

        if (machineGroup) {
          if (selectedMachines && selectedMachines.length > 0) {
            // Remove specific machines from the group
            machineGroup.selectedMachines = machineGroup.selectedMachines.filter(
              machineId => !selectedMachines.includes(machineId.toString())
            );
          } else {
            // Remove entire machine group if no specific machines specified
            mapping.machines = mapping.machines.filter(
              m => m.processMachineId.toString() !== processMachineId
            );
          }
        }
      }
    }

    // Ensure at least one worker and machine group remains
    if (mapping.workers.length === 0) {
      return next(ErrorController.createBadRequestError('At least one worker group is required'));
    }

    if (mapping.machines.length === 0) {
      return next(ErrorController.createBadRequestError('At least one machine group is required'));
    }

    // Save the updated mapping
    await mapping.save();

    // Fetch and return the populated mapping
    const updatedMapping = await BatchProcessWorker.findById(id)
      .populate('batchId')
      .populate('processId')
      .populate({
        path: 'workers.processWorkerId',
        populate: { path: 'workerIds' }
      })
      .populate({
        path: 'machines.processMachineId',
        populate: { path: 'machineIds' }
      });

    return res.status(200).json({
      status: 'success',
      data: updatedMapping
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete a batch-process-worker mapping by ID
 */
export const deleteMapping = async (req, res, next) => {
  try {
    const mappingId = req.params.id;
    const deletedMapping = await BatchProcessWorker.findByIdAndDelete(mappingId);

    if (!deletedMapping) {
      return next(ErrorController.createNotFoundError(`Mapping with id ${mappingId}`));
    }

    return res.status(204).json({
      status: "success",
      data: `Mapping with id ${mappingId} deleted successfully`,
    });
  } catch (error) {
    next(error);
  }
};


