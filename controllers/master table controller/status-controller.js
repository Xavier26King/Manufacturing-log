import { Status } from "../../model/master table/status.js";
import ErrorController from "../errors/errorController.js";

// Get all Status
export const getAllStatus = async (req, res, next) => {
  try {
    const allStatus = await Status.find();
    if (!allStatus) {
      ErrorController.throwNotFoundError("Status");
    }
    return res.status(200).json({
      status: "success",
      results: allStatus.length,
      data: allStatus,
    });
  } catch (error) {
    next(error);
  }
};

// Get a Status by id
export const getStatus = async (req, res, next) => {
  try {
    const status = await Status.findById(req.params.id);
    if (!status) {
      ErrorController.throwNotFoundError(`Status with id ${req.params.id}`);
    }
    return res.status(200).json({
      status: "success",
      data: status,
    });
  } catch (error) {
    next(error);
  }
};

// Add a new Status
export const addStatus = async (req, res, next) => {
  try {
    const newStatus = await Status.create(req.body);
    return res.status(201).json({
      status: "success",
      data: newStatus,
    });
  } catch (error) {
    next(error);
  }
};

// Update a Status by id
export const updateStatus = async (req, res, next) => {
  try {
    const status = await Status.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!status) {
      ErrorController.throwNotFoundError(`Status with id ${req.params.id}`);
    }
    return res.status(200).json({
      status: "success",
      data: status,
    });
  } catch (error) {
    next(error);
  }
};

// Delete a Status by id
export const deleteStatus = async (req, res, next) => {
  try {
    const status = await Status.findByIdAndDelete(req.params.id);
    if (!status) {
      ErrorController.throwNotFoundError(`Status with id ${req.params.id}`);
    }
    return res.status(204).json({
      status: "success",
      data: `Status with id ${req.params.id} deleted`,
    });
  } catch (error) {
    next(error);
  }
};
