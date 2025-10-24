import { Process } from "../../model/master table/processes.js";
import ErrorController from "../errors/errorController.js";

// Get all processes
export const getAllProcesses = async (req, res, next) => {
  try {
    const processes = await Process.find();
    if (!processes) {
      ErrorController.throwNotFoundError("Processes");
    }
    res.status(200).json({
      status: "success",
      results: processes.length,
      data: processes,
    });
  } catch (error) {
    next(error);
  }
};

// Add a new process
export const addProcess = async (req, res, next) => {
  try {
    const process = req.body;
    const newProcess = await Process.create(process);
    return res.status(201).json({
      status: "success",
      data: newProcess,
    });
  } catch (error) {
    next(error);
  }
};

// Get a process by id
export const getProcess = async (req, res, next) => {
  try {
    const processID = await req.params.id;
    const process = await Process.findById(processID);
    if (!process) {
      ErrorController.throwNotFoundError(`Process with id ${processID}`);
    }
    return res.status(200).json({
      status: "success",
      data: process,
    });
  } catch (error) {
    next(error);
  }
};

// Update a process by id
export const updateProcess = async (req, res, next) => {
  try {
    const processID = await req.params.id;
    const process = await Process.findByIdAndUpdate(processID, req.body, {
      new: true,
    });
    if (!process) {
      ErrorController.throwNotFoundError(`Process with id ${processID}`);
    }
    return res.status(200).json({
      status: "success",
      data: process,
    });
  } catch (error) {
    next(error);
  }
};

// Delete a process by id
export const deleteProcess = async (req, res, next) => {
  try {
    const processID = await req.params.id;
    const process = await Process.findByIdAndDelete(processID);
    if (!process) {
      ErrorController.throwNotFoundError(`Process with id ${processID}`);
    }
    return res.status(204).json({
      status: "success",
      data: `Process with id ${processID} deleted successfully`,
    });
  } catch (error) {
    next(error);
  }
};
