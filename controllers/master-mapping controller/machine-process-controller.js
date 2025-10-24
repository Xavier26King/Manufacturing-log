import { macPr } from "../../model/master-mapping/machine-processes.js";
import { Equipment } from "../../model/master table/equipments.js";
import { Process } from "../../model/master table/processes.js";

import ErrorController from "../errors/errorController.js";

// Get all Machine Processes
export const getAllMachineProcesses = async (req, res, next) => {
  try {
    const machineProcesses = await macPr.find().populate("processIds");
    if (!machineProcesses) {
      ErrorController.throwNotFoundError("Machine Processes");
    }
    return res.status(200).json({
      status: "success",
      results: machineProcesses.length,
      data: machineProcesses
    });
  } catch (err) {
    next(err);
  }
};

export const addMachineProcess = async (req, res, next) => {
  try {
    // ensure that the processes field is an array
    if (!Array.isArray(req.body.processIds)) {
      ErrorController.throwBadRequestError("processIds field must be an array");
    }
    const machine = await Equipment.findById(req.body.machineId);
    if (!machine) {
      ErrorController.throwNotFoundError(
        `Machine with ID ${req.body.machineId}`
      );
    }
    for (let processId of req.body.processIds) {
      const process = await Process.findById(processId);
      if (!process) {
        ErrorController.throwNotFoundError(`Process with ID ${processId}`);
      }
    }
    const machineProcess = await macPr.create(req.body);
    return res.status(201).json({
      status: "success",
      data: machineProcess
    });
  } catch (err) {
    next(err);
  }
};

// Get a Machine Process by id
export const getMachineProcess = async (req, res, next) => {
  try {
    const machineProcessId = req.params.id;
    const machineProcess = await macPr.findById(machineProcessId);
    if (!machineProcess) {
      ErrorController.throwNotFoundError(
        `Machine Process with id ${machineProcessId}`
      );
    }
    return res.status(200).json({
      status: "success",
      data: machineProcess
    });
  } catch (err) {
    next(err);
  }
};

// Update a Machine Process
export const updateMachineProcess = async (req, res, next) => {
  try {
    const machineProcessId = req.params.id;
    const machineProcess = await macPr.findByIdAndUpdate(
      machineProcessId,
      req.body,
      {
        new: true
      }
    );
    if (!machineProcess) {
      ErrorController.throwNotFoundError(
        `Machine Process with id ${machineProcessId}`
      );
    }
    if (req.body.machineId) {
      const machine = await Equipment.findById(req.body.machineId);
      if (!machine) {
        ErrorController.throwNotFoundError(
          `Machine with ID ${req.body.machineId}`
        );
      }
    }
    if (req.body.processIds) {
      for (let processId of req.body.processIds) {
        const process = await Process.findById(processId);
        if (!process) {
          ErrorController.throwNotFoundError(`Process with ID ${processId}`);
        }
      }
    }
    return res.status(200).json({
      status: "success",
      data: machineProcess
    });
  } catch (err) {
    next(err);
  }
};

// Delete a Machine Process
export const deleteMachineProcess = async (req, res, next) => {
  try {
    const machineProcessId = req.params.id;
    const machineProcess = await macPr.findByIdAndDelete(machineProcessId);
    if (!machineProcess) {
      ErrorController.throwNotFoundError(
        `Machine Process with id ${machineProcessId}`
      );
    }
    return res.status(204).json({
      status: "success",
      data: `Machine Process with id ${machineProcessId} has been deleted`
    });
  } catch (err) {
    next(err);
  }
};
