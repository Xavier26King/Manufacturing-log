import { WorkerProcess } from "../../model/master-mapping/worker-processes.js";
import { Manpower } from "../../model/master table/manpowers.js";
import { Process } from "../../model/master table/processes.js";
import ErrorController from "../errors/errorController.js";

// Create WorkerProcess
export const addWorkerProcess = async (req, res, next) => {
  try {
    const { workerId, processId } = req.body;

    if (!workerId || !processId) {
      ErrorController.throwBadRequestError(
        "Worker ID and Process ID are required"
      );
    }

    const manpower = await Manpower.findById(workerId);
    if (!manpower) {
      ErrorController.throwNotFoundError(`Worker with ID ${workerId}`);
    }

    const role = await manpower.populate("roleId");
    if (role.roleId.roleName !== "worker") {
      ErrorController.throwCustomError("This is not a worker", 400);
    }

    const validProcesses = [];
    for (const pid of processId) {
      const process = await Process.findById(pid);
      if (!process) {
        ErrorController.throwNotFoundError(`Process with ID ${pid}`);
      }
      validProcesses.push(pid);
    }

    const newWorkerProcess = new WorkerProcess({
      workerId,
      processId: validProcesses
    });
    await newWorkerProcess.save();

    res.status(201).json({ status: "success", data: newWorkerProcess });
  } catch (error) {
    next(error);
  }
};

// Update WorkerProcess
export const updateWorkerProcess = async (req, res, next) => {
  try {
    const { workerId, processIdsToAdd, processIdsToRemove } = req.body;
    const { id } = req.params;

    const workerProcess = await WorkerProcess.findById(id);
    if (!workerProcess) {
      ErrorController.throwNotFoundError(
        `Worker Process Mapping with ID ${id}`
      );
    }

    if (workerId) {
      const manpower = await Manpower.findById(workerId);
      if (!manpower) {
        ErrorController.throwNotFoundError(`Worker with ID ${workerId}`);
      }
      const role = await manpower.populate("roleId");
      if (role.roleId.roleName !== "worker") {
        ErrorController.throwCustomError("This is not a worker", 400);
      }
      workerProcess.workerId = workerId;
    }

    if (processIdsToAdd) {
      if (!Array.isArray(processIdsToAdd) || processIdsToAdd.length === 0) {
        ErrorController.throwBadRequestError("processIdsToAdd cannot be empty");
      }
      for (const pid of processIdsToAdd) {
        const process = await Process.findById(pid);
        if (!process) {
          ErrorController.throwNotFoundError(`Process with ID ${pid}`);
        }
        workerProcess.processId.push(pid);
      }
    }

    if (processIdsToRemove) {
      if (
        !Array.isArray(processIdsToRemove) ||
        processIdsToRemove.length === 0
      ) {
        ErrorController.throwBadRequestError(
          "processIdsToRemove cannot be empty"
        );
      }
      for (const pid of processIdsToRemove) {
        workerProcess.processId.pull(pid);
      }
      if (workerProcess.processId.length === 0) {
        ErrorController.throwBadRequestError(
          "At least one processId must remain."
        );
      }
    }

    await workerProcess.save();
    res.status(200).json(workerProcess);
  } catch (error) {
    next(error);
  }
};

// Get WorkerProcess by ID
export const getWorkerProcess = async (req, res, next) => {
  try {
    const { id } = req.params;
    const workerProcess = await WorkerProcess.findById(id)
      .populate("workerId")
      .populate("processId");

    if (!workerProcess) {
      ErrorController.throwNotFoundError(`WorkerProcess mapping with ID ${id}`);
    }

    res.status(200).json(workerProcess);
  } catch (error) {
    next(error);
  }
};

// Delete WorkerProcess
export const deleteWorkerProcess = async (req, res, next) => {
  try {
    const { id } = req.params;
    const workerProcess = await WorkerProcess.findByIdAndDelete(id);

    if (!workerProcess) {
      ErrorController.throwNotFoundError(`WorkerProcess mapping with ID ${id}`);
    }

    res
      .status(200)
      .json({ message: "WorkerProcess mapping deleted successfully" });
  } catch (error) {
    next(error);
  }
};

// Get All WorkerProcesses
export const getAllWorkerProcesses = async (req, res, next) => {
  try {
    const workerProcesses = await WorkerProcess.find()
      .populate("workerId")
      .populate("processId");

    if (workerProcesses.length === 0) {
      ErrorController.throwNotFoundError("No WorkerProcess mappings found");
    }

    res.status(200).json(workerProcesses);
  } catch (error) {
    next(error);
  }
};
