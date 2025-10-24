import { PrMac } from "../../model/master-mapping/process-machines.js";
import { Equipment } from "../../model/master table/equipments.js";
import { Process } from "../../model/master table/processes.js";
import ErrorController from "../errors/errorController.js";

// Get all Process Machines
export const getAllProcessMachines = async (req, res, next) => {
  try {
    const processMachines = await PrMac.find().populate("machineIds");
    if (!processMachines) {
      ErrorController.throwNotFoundError("Process Machines");
    }
    return res.status(200).json({
      status: "success",
      results: processMachines.length,
      data: processMachines
    });
  } catch (err) {
    next(err);
  }
};

export const addProcessMachine = async (req, res, next) => {
  try {
    // ensure that the machines field is an array
    if (!Array.isArray(req.body.machineIds)) {
      ErrorController.throwBadRequestError("machineIds field must be an array");
    }
    const process = await Process.findById(req.body.processId);
    if (!process) {
      ErrorController.throwNotFoundError(
        `Process with ID ${req.body.processId}`
      );
    }
    for (let machineId of req.body.machineIds) {
      const machine = await Equipment.findById(machineId);
      if (!machine) {
        ErrorController.throwNotFoundError(`Machine with ID ${machineId}`);
      }
    }
    const processMachine = await PrMac.create(req.body);
    return res.status(201).json({
      status: "success",
      data: processMachine
    });
  } catch (err) {
    next(err);
  }
};

// Get a Process Machine by id
export const getProcessMachine = async (req, res, next) => {
  try {
    const processMachineId = req.params.id;
    const processMachine = await PrMac.findById(processMachineId);
    if (!processMachine) {
      ErrorController.throwNotFoundError(
        `Process Machine with id ${processMachineId}`
      );
    }
    return res.status(200).json({
      status: "success",
      data: processMachine
    });
  } catch (err) {
    next(err);
  }
};

// Update a Process Machine
export const updateProcessMachine = async (req, res, next) => {
  try {
    const processMachineId = req.params.id;
    const processMachine = await PrMac.findByIdAndUpdate(
      processMachineId,
      req.body,
      {
        new: true
      }
    );
    if (!processMachine) {
      ErrorController.throwNotFoundError(
        `Process Machine with id ${processMachineId}`
      );
    }
    if (req.body.processId) {
      const process = await Process.findById(req.body.processId);
      if (!process) {
        ErrorController.throwNotFoundError(
          `Process with ID ${req.body.processId}`
        );
      }
    }
    if (req.body.machineIds) {
      for (let machineId of req.body.machineIds) {
        const machine = await Equipment.findById(machineId);
        if (!machine) {
          ErrorController.throwNotFoundError(`Machine with ID ${machineId}`);
        }
      }
    }
    return res.status(200).json({
      status: "success",
      data: processMachine
    });
  } catch (err) {
    next(err);
  }
};

// Delete a Process Machine by id
export const deleteProcessMachine = async (req, res, next) => {
  try {
    const processMachineId = req.params.id;
    const processMachine = await PrMac.findByIdAndDelete(processMachineId);
    if (!processMachine) {
      ErrorController.throwNotFoundError(
        `Process Machine with id ${processMachineId}`
      );
    }
    return res.status(204).json({
      status: "success",
      data: `Process Machine with id ${processMachineId} deleted successfully`
    });
  } catch (err) {
    next(err);
  }
};
